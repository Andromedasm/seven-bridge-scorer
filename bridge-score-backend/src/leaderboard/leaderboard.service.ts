import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { getTokyoTodayRangeInUtc } from '../common/utils/time.util';
import { LeaderboardEntryDto } from './entities/leaderboard-entry.entity';
import { SessionsService } from '../sessions/sessions.service';

@Injectable()
export class LeaderboardService {
  constructor(
    private readonly dbs: DatabaseService,
    private readonly sessions: SessionsService
  ) {}

  private buildRanked(entries: Array<{ playerId: number; playerName: string; totalScore: number }>): LeaderboardEntryDto[] {
    const sorted = [...entries].sort((a, b) => b.totalScore - a.totalScore || a.playerId - b.playerId);
    return sorted.map((e, idx) => ({ ...e, rank: idx + 1 }));
  }

  getAllTimeLeaderboard(): LeaderboardEntryDto[] {
    const session = this.sessions.getActiveOrThrow();

    const rows = this.dbs.connection
      .prepare(
        `
        SELECT
          p.id as playerId,
          p.name as playerName,
          COALESCE(SUM(rr.score), 0) as totalScore
        FROM players p
        LEFT JOIN round_results rr ON rr.player_id = p.id
        LEFT JOIN rounds r ON r.id = rr.round_id
        WHERE p.is_active = 1
          AND (r.session_id = ? OR r.session_id IS NULL)
          AND (r.is_void = 0 OR r.id IS NULL)
        GROUP BY p.id
        `
      )
      .all(session.id) as Array<{ playerId: number; playerName: string; totalScore: number }>;

    return this.buildRanked(rows.map(r => ({ ...r, totalScore: Number(r.totalScore) })));
  }

  getTodayLeaderboard(): LeaderboardEntryDto[] {
    const session = this.sessions.getActiveOrThrow();
    const { startUtc, endUtc } = getTokyoTodayRangeInUtc();

    const rows = this.dbs.connection
      .prepare(
        `
        SELECT
          p.id as playerId,
          p.name as playerName,
          COALESCE(SUM(rr.score), 0) as totalScore
        FROM players p
        LEFT JOIN round_results rr ON rr.player_id = p.id
        LEFT JOIN rounds r ON r.id = rr.round_id
        WHERE p.is_active = 1
          AND r.session_id = ?
          AND r.is_void = 0
          AND r.played_at >= ?
          AND r.played_at < ?
        GROUP BY p.id
        `
      )
      .all(session.id, startUtc, endUtc) as Array<{ playerId: number; playerName: string; totalScore: number }>;

    return this.buildRanked(rows.map(r => ({ ...r, totalScore: Number(r.totalScore) })));
  }
}

