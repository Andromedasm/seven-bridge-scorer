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
exports.SessionsService = void 0;
const common_1 = require("@nestjs/common");
const sessions_repository_1 = require("./sessions.repository");
function toDto(e) {
    return {
        id: e.id,
        name: e.name ?? undefined,
        startedAt: e.started_at,
        endedAt: e.ended_at ?? undefined,
        isActive: e.is_active === 1
    };
}
let SessionsService = class SessionsService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    list() {
        return this.repo.list().map(toDto);
    }
    getActiveOrThrow() {
        const s = this.repo.getActive();
        if (!s)
            throw new common_1.NotFoundException('no active session');
        return toDto(s);
    }
    create(name) {
        return toDto(this.repo.create(name?.trim() || undefined));
    }
    update(id, patch) {
        const existing = this.repo.getById(id);
        if (!existing)
            throw new common_1.NotFoundException('session not found');
        return toDto(this.repo.update(id, patch));
    }
};
exports.SessionsService = SessionsService;
exports.SessionsService = SessionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [sessions_repository_1.SessionsRepository])
], SessionsService);
//# sourceMappingURL=sessions.service.js.map