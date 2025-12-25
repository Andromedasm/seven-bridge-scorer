import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RoundEntity } from './entities/round.entity';
import { RoundResultEntity } from './entities/round-result.entity';

@Injectable()
export class RoundsRepository {
  constructor(private readonly dbs: DatabaseService) {}

  createRound(sessionId: number, playedAt: string, multiplier: 1 | 2 | 3): RoundEntity {
    const createdAt = new Date().toISOString();
    const info = this.dbs.connection
      .prepare(`INSERT INTO rounds (session_id, played_at, multiplier, created_at) VALUES (?, ?, ?, ?)`)
      .run(sessionId, playedAt, multiplier, createdAt);
    return this.getRoundById(Number(info.lastInsertRowid))!;
  }

  getRoundById(id: number): RoundEntity | undefined {
    return this.dbs.connection.prepare(`SELECT * FROM rounds WHERE id = ?`).get(id) as RoundEntity | undefined;
  }

  listRounds(opts: { sessionId?: number; limit: number; offset: number }): RoundEntity[] {
    const db = this.dbs.connection;
    if (opts.sessionId) {
      return db
        .prepare(`SELECT * FROM rounds WHERE session_id = ? ORDER BY played_at DESC, id DESC LIMIT ? OFFSET ?`)
        .all(opts.sessionId, opts.limit, opts.offset) as RoundEntity[];
    }
    return db
      .prepare(`SELECT * FROM rounds ORDER BY played_at DESC, id DESC LIMIT ? OFFSET ?`)
      .all(opts.limit, opts.offset) as RoundEntity[];
  }

  countRounds(opts: { sessionId?: number }): number {
    const db = this.dbs.connection;
    if (opts.sessionId) {
      return (db.prepare(`SELECT COUNT(1) as c FROM rounds WHERE session_id = ?`).get(opts.sessionId) as any).c as number;
    }
    return (db.prepare(`SELECT COUNT(1) as c FROM rounds`).get() as any).c as number;
  }

  listResultsByRoundId(roundId: number): RoundResultEntity[] {
    return this.dbs.connection
      .prepare(`SELECT * FROM round_results WHERE round_id = ? ORDER BY rank ASC`)
      .all(roundId) as RoundResultEntity[];
  }

  listResultsWithPlayerByRoundId(roundId: number): Array<RoundResultEntity & { player_name: string }> {
    return this.dbs.connection
      .prepare(
        `SELECT rr.*, p.name as player_name
         FROM round_results rr
         JOIN players p ON p.id = rr.player_id
         WHERE rr.round_id = ?
         ORDER BY rr.rank ASC`
      )
      .all(roundId) as Array<RoundResultEntity & { player_name: string }>;
  }

  insertResults(roundId: number, rows: Array<{ playerId: number; rank: 1 | 2 | 3 | 4; score: number }>) {
    const db = this.dbs.connection;
    const stmt = db.prepare(
      `INSERT INTO round_results (round_id, player_id, rank, score) VALUES (?, ?, ?, ?)`
    );
    const tx = db.transaction(() => {
      for (const r of rows) stmt.run(roundId, r.playerId, r.rank, r.score);
    });
    tx();
  }

  updateRoundMultiplier(roundId: number, multiplier: 1 | 2 | 3) {
    this.dbs.connection.prepare(`UPDATE rounds SET multiplier = ? WHERE id = ?`).run(multiplier, roundId);
  }

    updateRoundVoid(roundId: number, isVoid: 0 | 1) {
    this.dbs.connection.prepare(`UPDATE rounds SET is_void = ? WHERE id = ?`).run(isVoid, roundId);
  }


  replaceResults(roundId: number, rows: Array<{ playerId: number; rank: 1 | 2 | 3 | 4; score: number }>) {
    const db = this.dbs.connection;
    const del = db.prepare(`DELETE FROM round_results WHERE round_id = ?`);
    const ins = db.prepare(`INSERT INTO round_results (round_id, player_id, rank, score) VALUES (?, ?, ?, ?)`);
    const tx = db.transaction(() => {
      del.run(roundId);
      for (const r of rows) ins.run(roundId, r.playerId, r.rank, r.score);
    });
    tx();
  }
}

