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
exports.PlayersRepository = void 0;
const common_1 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
let PlayersRepository = class PlayersRepository {
    dbs;
    constructor(dbs) {
        this.dbs = dbs;
    }
    list(includeInactive) {
        const db = this.dbs.connection;
        if (includeInactive) {
            return db.prepare(`SELECT * FROM players ORDER BY id ASC`).all();
        }
        return db.prepare(`SELECT * FROM players WHERE is_active = 1 ORDER BY id ASC`).all();
    }
    getById(id) {
        const db = this.dbs.connection;
        return db.prepare(`SELECT * FROM players WHERE id = ?`).get(id);
    }
    create(name) {
        const db = this.dbs.connection;
        const createdAt = new Date().toISOString();
        const info = db
            .prepare(`INSERT INTO players (name, is_active, created_at) VALUES (?, 1, ?)`)
            .run(name, createdAt);
        return this.getById(Number(info.lastInsertRowid));
    }
    updateName(id, name) {
        const db = this.dbs.connection;
        db.prepare(`UPDATE players SET name = ? WHERE id = ?`).run(name, id);
        return this.getById(id);
    }
    softDelete(id) {
        const db = this.dbs.connection;
        db.prepare(`UPDATE players SET is_active = 0 WHERE id = ?`).run(id);
        return this.getById(id);
    }
};
exports.PlayersRepository = PlayersRepository;
exports.PlayersRepository = PlayersRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], PlayersRepository);
//# sourceMappingURL=players.repository.js.map