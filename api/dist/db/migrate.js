import fs from "node:fs";
import path from "node:path";
import { db } from "./db.js";
function nowIsoUtc() {
    return new Date().toISOString();
}
export function migrate(migrationsDir) {
    db.exec(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version TEXT PRIMARY KEY,
      applied_at_utc TEXT NOT NULL
    );
  `);
    const files = fs.readdirSync(migrationsDir)
        .filter(f => f.endsWith(".sql"))
        .sort();
    const appliedRows = db.prepare("SELECT version FROM schema_migrations").all();
    const applied = new Set(appliedRows.map(r => r.version));
    const insertMigration = db.prepare("INSERT INTO schema_migrations(version, applied_at_utc) VALUES (?, ?)");
    for (const file of files) {
        const version = file;
        if (applied.has(version))
            continue;
        const full = path.join(migrationsDir, file);
        const sql = fs.readFileSync(full, "utf-8");
        db.transaction(() => {
            db.exec(sql);
            insertMigration.run(version, nowIsoUtc());
        })();
    }
}
//# sourceMappingURL=migrate.js.map