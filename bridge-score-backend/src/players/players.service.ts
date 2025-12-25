import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PlayersRepository } from './players.repository';
import { PlayerDto, PlayerEntity } from './entities/player.entity';

function toDto(e: PlayerEntity): PlayerDto {
  return {
    id: e.id,
    name: e.name,
    isActive: e.is_active === 1,
    createdAt: e.created_at
  };
}

@Injectable()
export class PlayersService {
  constructor(private readonly repo: PlayersRepository) {}

  list(includeInactive = false): PlayerDto[] {
    return this.repo.list(includeInactive).map(toDto);
  }

  create(name: string): PlayerDto {
    const trimmed = name.trim();
    if (!trimmed) throw new BadRequestException('name is required');
    return toDto(this.repo.create(trimmed));
  }

  update(id: number, patch: { name?: string }): PlayerDto {
    const existing = this.repo.getById(id);
    if (!existing) throw new NotFoundException('player not found');

    if (patch.name !== undefined) {
      const trimmed = patch.name.trim();
      if (!trimmed) throw new BadRequestException('name is required');
      return toDto(this.repo.updateName(id, trimmed));
    }
    return toDto(existing);
  }

  remove(id: number): PlayerDto {
    const existing = this.repo.getById(id);
    if (!existing) throw new NotFoundException('player not found');
    return toDto(this.repo.softDelete(id));
  }
}

