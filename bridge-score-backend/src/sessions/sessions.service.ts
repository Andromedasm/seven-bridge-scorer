import { Injectable, NotFoundException } from '@nestjs/common';
import { SessionsRepository } from './sessions.repository';
import { SessionDto, SessionEntity } from './entities/session.entity';

function toDto(e: SessionEntity): SessionDto {
  return {
    id: e.id,
    name: e.name ?? undefined,
    startedAt: e.started_at,
    endedAt: e.ended_at ?? undefined,
    isActive: e.is_active === 1
  };
}

@Injectable()
export class SessionsService {
  constructor(private readonly repo: SessionsRepository) {}

  list(): SessionDto[] {
    return this.repo.list().map(toDto);
  }

  getActiveOrThrow(): SessionDto {
    const s = this.repo.getActive();
    if (!s) throw new NotFoundException('no active session');
    return toDto(s);
  }

  create(name?: string): SessionDto {
    return toDto(this.repo.create(name?.trim() || undefined));
  }

  update(id: number, patch: { name?: string; endedAt?: string; isActive?: boolean }): SessionDto {
    const existing = this.repo.getById(id);
    if (!existing) throw new NotFoundException('session not found');
    return toDto(this.repo.update(id, patch));
  }
}

