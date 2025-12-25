import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { SessionEntity } from './entities/session.entity';

@Injectable()
export class SessionsRepository {
  constructor(private readonly dbs: DatabaseService) {}

  getActive(): SessionEntity | undefined {
    return this.dbs.connection
      .prepare(`SELECT * FROM sessions WHERE is_active = 1 ORDER BY id DESC LIMIT 1`)
      .get() as SessionEntity | undefined;
  }

  getById(id: number): SessionEntity | undefined {
    return this.dbs.connection.prepare(`SELECT * FROM sessions WHERE id = ?`).get(id) as SessionEntity | undefined;
  }

  list(): SessionEntity[] {
    return this.dbs.connection.prepare(`SELECT * FROM sessions ORDER BY id DESC`).all() as SessionEntity[];
  }

  create(name?: string): SessionEntity {
    const startedAt = new Date().toISOString();
    const info = this.dbs.connection
      .prepare(`INSERT INTO sessions (name, started_at, ended_at, is_active) VALUES (?, ?, NULL, 1)`)
      .run(name ?? null, startedAt);
    return this.getById(Number(info.lastInsertRowid))!;
  }

  update(id: number, patch: { name?: string; endedAt?: string; isActive?: boolean }): SessionEntity {
    const cur = this.getById(id)!;

    const name = patch.name !== undefined ? patch.name : cur.name;
    const endedAt = patch.endedAt !== undefined ? patch.endedAt : cur.ended_at;
    const isActive = patch.isActive !== undefined ? (patch.isActive ? 1 : 0) : cur.is_active;

    this.dbs.connection
      .prepare(`UPDATE sessions SET name = ?, ended_at = ?, is_active = ? WHERE id = ?`)
      .run(name ?? null, endedAt ?? null, isActive, id);

    return this.getById(id)!;
  }
}

