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
exports.SessionsRepository = void 0;
const common_1 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
let SessionsRepository = class SessionsRepository {
    dbs;
    constructor(dbs) {
        this.dbs = dbs;
    }
    getActive() {
        return this.dbs.connection
            .prepare(`SELECT * FROM sessions WHERE is_active = 1 ORDER BY id DESC LIMIT 1`)
            .get();
    }
    getById(id) {
        return this.dbs.connection.prepare(`SELECT * FROM sessions WHERE id = ?`).get(id);
    }
    list() {
        return this.dbs.connection.prepare(`SELECT * FROM sessions ORDER BY id DESC`).all();
    }
    create(name) {
        const startedAt = new Date().toISOString();
        const info = this.dbs.connection
            .prepare(`INSERT INTO sessions (name, started_at, ended_at, is_active) VALUES (?, ?, NULL, 1)`)
            .run(name ?? null, startedAt);
        return this.getById(Number(info.lastInsertRowid));
    }
    update(id, patch) {
        const cur = this.getById(id);
        const name = patch.name !== undefined ? patch.name : cur.name;
        const endedAt = patch.endedAt !== undefined ? patch.endedAt : cur.ended_at;
        const isActive = patch.isActive !== undefined ? (patch.isActive ? 1 : 0) : cur.is_active;
        this.dbs.connection
            .prepare(`UPDATE sessions SET name = ?, ended_at = ?, is_active = ? WHERE id = ?`)
            .run(name ?? null, endedAt ?? null, isActive, id);
        return this.getById(id);
    }
};
exports.SessionsRepository = SessionsRepository;
exports.SessionsRepository = SessionsRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], SessionsRepository);
//# sourceMappingURL=sessions.repository.js.map