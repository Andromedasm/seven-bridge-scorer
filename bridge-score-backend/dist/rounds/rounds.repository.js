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
exports.RoundsRepository = void 0;
const common_1 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
let RoundsRepository = class RoundsRepository {
    dbs;
    constructor(dbs) {
        this.dbs = dbs;
    }
    createRound(sessionId, playedAt, multiplier) {
        const createdAt = new Date().toISOString();
        const info = this.dbs.connection
            .prepare(`INSERT INTO rounds (session_id, played_at, multiplier, created_at) VALUES (?, ?, ?, ?)`)
            .run(sessionId, playedAt, multiplier, createdAt);
        return this.getRoundById(Number(info.lastInsertRowid));
    }
    getRoundById(id) {
        return this.dbs.connection.prepare(`SELECT * FROM rounds WHERE id = ?`).get(id);
    }
    listRounds(opts) {
        const db = this.dbs.connection;
        if (opts.sessionId) {
            return db
                .prepare(`SELECT * FROM rounds WHERE session_id = ? ORDER BY played_at DESC, id DESC LIMIT ? OFFSET ?`)
                .all(opts.sessionId, opts.limit, opts.offset);
        }
        return db
            .prepare(`SELECT * FROM rounds ORDER BY played_at DESC, id DESC LIMIT ? OFFSET ?`)
            .all(opts.limit, opts.offset);
    }
    countRounds(opts) {
        const db = this.dbs.connection;
        if (opts.sessionId) {
            return db.prepare(`SELECT COUNT(1) as c FROM rounds WHERE session_id = ?`).get(opts.sessionId).c;
        }
        return db.prepare(`SELECT COUNT(1) as c FROM rounds`).get().c;
    }
    listResultsByRoundId(roundId) {
        return this.dbs.connection
            .prepare(`SELECT * FROM round_results WHERE round_id = ? ORDER BY rank ASC`)
            .all(roundId);
    }
    listResultsWithPlayerByRoundId(roundId) {
        return this.dbs.connection
            .prepare(`SELECT rr.*, p.name as player_name
         FROM round_results rr
         JOIN players p ON p.id = rr.player_id
         WHERE rr.round_id = ?
         ORDER BY rr.rank ASC`)
            .all(roundId);
    }
    insertResults(roundId, rows) {
        const db = this.dbs.connection;
        const stmt = db.prepare(`INSERT INTO round_results (round_id, player_id, rank, score) VALUES (?, ?, ?, ?)`);
        const tx = db.transaction(() => {
            for (const r of rows)
                stmt.run(roundId, r.playerId, r.rank, r.score);
        });
        tx();
    }
    updateRoundMultiplier(roundId, multiplier) {
        this.dbs.connection.prepare(`UPDATE rounds SET multiplier = ? WHERE id = ?`).run(multiplier, roundId);
    }
    updateRoundVoid(roundId, isVoid) {
        this.dbs.connection.prepare(`UPDATE rounds SET is_void = ? WHERE id = ?`).run(isVoid, roundId);
    }
    replaceResults(roundId, rows) {
        const db = this.dbs.connection;
        const del = db.prepare(`DELETE FROM round_results WHERE round_id = ?`);
        const ins = db.prepare(`INSERT INTO round_results (round_id, player_id, rank, score) VALUES (?, ?, ?, ?)`);
        const tx = db.transaction(() => {
            del.run(roundId);
            for (const r of rows)
                ins.run(roundId, r.playerId, r.rank, r.score);
        });
        tx();
    }
};
exports.RoundsRepository = RoundsRepository;
exports.RoundsRepository = RoundsRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], RoundsRepository);
//# sourceMappingURL=rounds.repository.js.map