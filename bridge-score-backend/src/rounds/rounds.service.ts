import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { calculateScore, Multiplier, Rank } from '../common/utils/scoring.util';
import { PlayersService } from '../players/players.service';
import { SessionsService } from '../sessions/sessions.service';
import { RoundsRepository } from './rounds.repository';
import { RoundDto } from './entities/round.entity';
import { RoundResultDto } from './entities/round-result.entity';

function toRoundDto(e: any) {
  return {
    id: e.id,
    sessionId: e.session_id,
    playedAt: e.played_at,
    multiplier: e.multiplier,
    isVoid: e.is_void === 1,
    createdAt: e.created_at
  };
}

@Injectable()
export class RoundsService {
  constructor(
    private readonly repo: RoundsRepository,
    private readonly sessions: SessionsService,
    private readonly players: PlayersService
  ) {}

  private validateResults(results: Array<{ playerId: number; rank: Rank }>) {
    if (results.length !== 4) throw new BadRequestException('results must have exactly 4 entries');

    const playerIds = results.map(r => r.playerId);
    const ranks = results.map(r => r.rank);

    if (new Set(playerIds).size !== 4) throw new BadRequestException('playerId must be unique (4 different players)');
    if (new Set(ranks).size !== 4) throw new BadRequestException('rank must be unique (1..4)');

    const expected = new Set([1, 2, 3, 4]);
    for (const r of ranks) if (!expected.has(r)) throw new BadRequestException('rank must be 1..4');
  }

  list(query: { page: number; pageSize: number; sessionId?: number }) {
    const limit = query.pageSize;
    const offset = (query.page - 1) * query.pageSize;

    const total = this.repo.countRounds({ sessionId: query.sessionId });
    const rounds = this.repo.listRounds({ sessionId: query.sessionId, limit, offset });

    return {
      page: query.page,
      pageSize: query.pageSize,
      total,
      rounds: rounds.map(toRoundDto)
    };
  }

  getById(id: number) {
    const round = this.repo.getRoundById(id);
    if (!round) throw new NotFoundException('round not found');

    const results = this.repo.listResultsWithPlayerByRoundId(id).map(r => ({
      id: r.id,
      playerId: r.player_id,
      rank: r.rank,
      score: r.score,
      playerName: r.player_name
    } as RoundResultDto));

    return { round: toRoundDto(round), results };
  }

  create(input: { multiplier: Multiplier; results: Array<{ playerId: number; rank: Rank }> }) {
    this.validateResults(input.results);

    // Ensure players are active (business rule can be loosened if needed)
    const activePlayers = this.players.list(false);
    const activeIds = new Set(activePlayers.map(p => p.id));
    for (const r of input.results) {
      if (!activeIds.has(r.playerId)) throw new BadRequestException(`player ${r.playerId} is not active`);
    }

    const session = this.sessions.getActiveOrThrow();
    const playedAt = new Date().toISOString();

    const round = this.repo.createRound(session.id, playedAt, input.multiplier);

    const rows = input.results.map(r => ({
      playerId: r.playerId,
      rank: r.rank,
      score: calculateScore(r.rank, input.multiplier)
    }));

    this.repo.insertResults(round.id, rows);

    return this.getById(round.id);
  }

    update(
    id: number,
    patch: { multiplier?: Multiplier; isVoid?: boolean; results?: Array<{ playerId: number; rank: Rank }> }
  ) {
    const round = this.repo.getRoundById(id);
    if (!round) throw new NotFoundException('round not found');

    // update void flag if provided
    if (patch.isVoid !== undefined) {
      this.repo.updateRoundVoid(id, patch.isVoid ? 1 : 0);
    }

    const latestRound = this.repo.getRoundById(id)!;
    const nextMultiplier = (patch.multiplier ?? latestRound.multiplier) as Multiplier;

    let nextResults: Array<{ playerId: number; rank: Rank }>;
    if (patch.results) {
      this.validateResults(patch.results);
      nextResults = patch.results;
    } else {
      const existing = this.repo.listResultsByRoundId(id);
      if (existing.length !== 4) throw new BadRequestException('corrupted round: must have 4 results');
      nextResults = existing.map(r => ({ playerId: r.player_id, rank: r.rank }));
    }

    const rows = nextResults.map(r => ({
      playerId: r.playerId,
      rank: r.rank,
      score: calculateScore(r.rank, nextMultiplier)
    }));

    // multiplier and results update
    if (patch.multiplier !== undefined || patch.results !== undefined) {
      this.repo.updateRoundMultiplier(id, nextMultiplier);
      this.repo.replaceResults(id, rows);
    }

    return this.getById(id);
  }


}

