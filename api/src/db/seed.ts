import { db } from "./db.js";
import { loadConfig } from "../config.js";
import { hashPassword } from "../auth/password.js";

function nowIsoUtc(): string {
  return new Date().toISOString();
}

export function ensurePlayers(): void {
  const count = db.prepare("SELECT COUNT(*) AS c FROM players").get() as { c: number };
  if (count.c > 0) return;

  const ins = db.prepare("INSERT INTO players(name, created_at_utc, updated_at_utc) VALUES (?, ?, ?)");
  const now = nowIsoUtc();
  db.transaction(() => {
    ins.run("Player 1", now, now);
    ins.run("Player 2", now, now);
    ins.run("Player 3", now, now);
    ins.run("Player 4", now, now);
  })();
}

export function ensureAdminUser(): void {
  const cfg = loadConfig(process.env);
  const now = nowIsoUtc();

  const existing = db.prepare("SELECT id, password_hash FROM users WHERE username = ?")
    .get(cfg.ADMIN_USERNAME) as { id: number; password_hash: string } | undefined;

  const passwordHash = hashPassword(cfg.ADMIN_PASSWORD);

  if (!existing) {
    db.prepare(
      "INSERT INTO users(username, password_hash, created_at_utc, updated_at_utc) VALUES (?, ?, ?, ?)"
    ).run(cfg.ADMIN_USERNAME, passwordHash, now, now);
    return;
  }

  if (cfg.ADMIN_PASSWORD_ROTATE) {
    db.prepare("UPDATE users SET password_hash = ?, updated_at_utc = ? WHERE id = ?")
      .run(passwordHash, now, existing.id);
  }
}

