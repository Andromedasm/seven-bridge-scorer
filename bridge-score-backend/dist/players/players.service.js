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
exports.PlayersService = void 0;
const common_1 = require("@nestjs/common");
const players_repository_1 = require("./players.repository");
function toDto(e) {
    return {
        id: e.id,
        name: e.name,
        isActive: e.is_active === 1,
        createdAt: e.created_at
    };
}
let PlayersService = class PlayersService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    list(includeInactive = false) {
        return this.repo.list(includeInactive).map(toDto);
    }
    create(name) {
        const trimmed = name.trim();
        if (!trimmed)
            throw new common_1.BadRequestException('name is required');
        return toDto(this.repo.create(trimmed));
    }
    update(id, patch) {
        const existing = this.repo.getById(id);
        if (!existing)
            throw new common_1.NotFoundException('player not found');
        if (patch.name !== undefined) {
            const trimmed = patch.name.trim();
            if (!trimmed)
                throw new common_1.BadRequestException('name is required');
            return toDto(this.repo.updateName(id, trimmed));
        }
        return toDto(existing);
    }
    remove(id) {
        const existing = this.repo.getById(id);
        if (!existing)
            throw new common_1.NotFoundException('player not found');
        return toDto(this.repo.softDelete(id));
    }
};
exports.PlayersService = PlayersService;
exports.PlayersService = PlayersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [players_repository_1.PlayersRepository])
], PlayersService);
//# sourceMappingURL=players.service.js.map