"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoundsService = void 0;
const common_1 = require("@nestjs/common");
const scoring_util_1 = require("../common/utils/scoring.util");
const players_service_1 = require("../players/players.service");
const sessions_service_1 = require("../sessions/sessions.service");
const rounds_repository_1 = require("./rounds.repository");
function toRoundDto(e) {
    return {
        id: e.id,
        sessionId: e.session_id,
        playedAt: e.played_at,
        multiplier: e.multiplier,
        isVoid: e.is_void === 1,
        createdAt: e.created_at
    };
}
let RoundsService = class RoundsService {
    repo;
    sessions;
    players;
    constructor(repo, sessions, players) {
        this.repo = repo;
        this.sessions = sessions;
        this.players = players;
    }
    validateResults(results) {
        if (results.length !== 4)
            throw new common_1.BadRequestException('results must have exactly 4 entries');
        const playerIds = results.map(r => r.playerId);
        const ranks = results.map(r => r.rank);
        if (new Set(playerIds).size !== 4)
            throw new common_1.BadRequestException('playerId must be unique (4 different players)');
        if (new Set(ranks).size !== 4)
            throw new common_1.BadRequestException('rank must be unique (1..4)');
        const expected = new Set([1, 2, 3, 4]);
        for (const r of ranks)
            if (!expected.has(r))
                throw new common_1.BadRequestException('rank must be 1..4');
    }
    list(query) {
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
    getById(id) {
        const round = this.repo.getRoundById(id);
        if (!round)
            throw new common_1.NotFoundException('round not found');
        const results = this.repo.listResultsWithPlayerByRoundId(id).map(r => ({
            id: r.id,
            playerId: r.player_id,
            rank: r.rank,
            score: r.score,
            playerName: r.player_name
        }));
        return { round: toRoundDto(round), results };
    }
    create(input) {
        this.validateResults(input.results);
        const activePlayers = this.players.list(false);
        const activeIds = new Set(activePlayers.map(p => p.id));
        for (const r of input.results) {
            if (!activeIds.has(r.playerId))
                throw new common_1.BadRequestException(`player ${r.playerId} is not active`);
        }
        const session = this.sessions.getActiveOrThrow();
        const playedAt = new Date().toISOString();
        const round = this.repo.createRound(session.id, playedAt, input.multiplier);
        const rows = input.results.map(r => ({
            playerId: r.playerId,
            rank: r.rank,
            score: (0, scoring_util_1.calculateScore)(r.rank, input.multiplier)
        }));
        this.repo.insertResults(round.id, rows);
        return this.getById(round.id);
    }
    update(id, patch) {
        const round = this.repo.getRoundById(id);
        if (!round)
            throw new common_1.NotFoundException('round not found');
        if (patch.isVoid !== undefined) {
            this.repo.updateRoundVoid(id, patch.isVoid ? 1 : 0);
        }
        const latestRound = this.repo.getRoundById(id);
        const nextMultiplier = (patch.multiplier ?? latestRound.multiplier);
        let nextResults;
        if (patch.results) {
            this.validateResults(patch.results);
            nextResults = patch.results;
        }
        else {
            const existing = this.repo.listResultsByRoundId(id);
            if (existing.length !== 4)
                throw new common_1.BadRequestException('corrupted round: must have 4 results');
            nextResults = existing.map(r => ({ playerId: r.player_id, rank: r.rank }));
        }
        const rows = nextResults.map(r => ({
            playerId: r.playerId,
            rank: r.rank,
            score: (0, scoring_util_1.calculateScore)(r.rank, nextMultiplier)
        }));
        if (patch.multiplier !== undefined || patch.results !== undefined) {
            this.repo.updateRoundMultiplier(id, nextMultiplier);
            this.repo.replaceResults(id, rows);
        }
        return this.getById(id);
    }
};
exports.RoundsService = RoundsService;
exports.RoundsService = RoundsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [rounds_repository_1.RoundsRepository,
        sessions_service_1.SessionsService,
        players_service_1.PlayersService])
], RoundsService);
//# sourceMappingURL=rounds.service.js.map