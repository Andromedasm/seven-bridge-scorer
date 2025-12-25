import { Injectable, OnModuleInit } from '@nestjs/common';
import DatabaseCtor = require('better-sqlite3');
import * as fs from 'node:fs';
import * as path from 'node:path';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private db!: DatabaseCtor.Database;

  get connection(): DatabaseCtor.Database {
    return this.db;
  }

  onModuleInit() {
    const dbPath = process.env.DATABASE_PATH ?? './data/bridge-score.db';
    const abs = path.isAbsolute(dbPath) ? dbPath : path.join(process.cwd(), dbPath);

    fs.mkdirSync(path.dirname(abs), { recursive: true });

    this.db = new DatabaseCtor(abs);

    this.db.pragma('journal_mode = WAL');
    this.db.pragma('foreign_keys = ON');

    this.runMigrations();
  }

  private resolveMigrationPath(): string {
    // When running via nest start --watch, __dirname can point to dist/** and SQL is not copied.
    // So we try source path first (project-root/src/...), then fallback to dist.
    const projectRoot = process.cwd();

    const candidates = [
      path.join(projectRoot, 'src', 'database', 'migrations', '001_init_schema.sql'),
      path.join(projectRoot, 'dist', 'database', 'migrations', '001_init_schema.sql'),
      // last fallback: relative to this file location
      path.join(__dirname, 'migrations', '001_init_schema.sql')
    ];

    for (const p of candidates) {
      if (fs.existsSync(p)) return p;
    }

    throw new Error(`Migration file not found. Tried:\n- ${candidates.join('\n- ')}`);
  }

  private runMigrations() {
    const migrationPath = this.resolveMigrationPath();
    const sql = fs.readFileSync(migrationPath, 'utf-8');
    this.db.exec(sql);
  }
}

