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
exports.LeaderboardService = void 0;
const common_1 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
const time_util_1 = require("../common/utils/time.util");
const sessions_service_1 = require("../sessions/sessions.service");
let LeaderboardService = class LeaderboardService {
    dbs;
    sessions;
    constructor(dbs, sessions) {
        this.dbs = dbs;
        this.sessions = sessions;
    }
    buildRanked(entries) {
        const sorted = [...entries].sort((a, b) => b.totalScore - a.totalScore || a.playerId - b.playerId);
        return sorted.map((e, idx) => ({ ...e, rank: idx + 1 }));
    }
    getAllTimeLeaderboard() {
        const session = this.sessions.getActiveOrThrow();
        const rows = this.dbs.connection
            .prepare(`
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
        `)
            .all(session.id);
        return this.buildRanked(rows.map(r => ({ ...r, totalScore: Number(r.totalScore) })));
    }
    getTodayLeaderboard() {
        const session = this.sessions.getActiveOrThrow();
        const { startUtc, endUtc } = (0, time_util_1.getTokyoTodayRangeInUtc)();
        const rows = this.dbs.connection
            .prepare(`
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
        `)
            .all(session.id, startUtc, endUtc);
        return this.buildRanked(rows.map(r => ({ ...r, totalScore: Number(r.totalScore) })));
    }
};
exports.LeaderboardService = LeaderboardService;
exports.LeaderboardService = LeaderboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService,
        sessions_service_1.SessionsService])
], LeaderboardService);
//# sourceMappingURL=leaderboard.service.js.map