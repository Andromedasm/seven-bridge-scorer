import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { PlayerEntity } from './entities/player.entity';

@Injectable()
export class PlayersRepository {
  constructor(private readonly dbs: DatabaseService) {}

  list(includeInactive: boolean): PlayerEntity[] {
    const db = this.dbs.connection;
    if (includeInactive) {
      return db.prepare(`SELECT * FROM players ORDER BY id ASC`).all() as PlayerEntity[];
    }
    return db.prepare(`SELECT * FROM players WHERE is_active = 1 ORDER BY id ASC`).all() as PlayerEntity[];
  }

  getById(id: number): PlayerEntity | undefined {
    const db = this.dbs.connection;
    return db.prepare(`SELECT * FROM players WHERE id = ?`).get(id) as PlayerEntity | undefined;
  }

  create(name: string): PlayerEntity {
    const db = this.dbs.connection;
    const createdAt = new Date().toISOString();
    const info = db
      .prepare(`INSERT INTO players (name, is_active, created_at) VALUES (?, 1, ?)`)
      .run(name, createdAt);

    return this.getById(Number(info.lastInsertRowid))!;
  }

  updateName(id: number, name: string): PlayerEntity {
    const db = this.dbs.connection;
    db.prepare(`UPDATE players SET name = ? WHERE id = ?`).run(name, id);
    return this.getById(id)!;
  }

  softDelete(id: number): PlayerEntity {
    const db = this.dbs.connection;
    db.prepare(`UPDATE players SET is_active = 0 WHERE id = ?`).run(id);
    return this.getById(id)!;
  }
}

