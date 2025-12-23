import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { db } from "../db/db.js";
import { requireAuth } from "../auth/authHook.js";

const UpdatePlayerSchema = z.object({ name: z.string().trim().min(1).max(30) });

function nowIsoUtc(): string {
  return new Date().toISOString();
}

export async function playersRoutes(app: FastifyInstance): Promise<void> {
  app.get("/api/players", async () => {
    const players = db.prepare("SELECT id, name FROM players ORDER BY id ASC").all() as { id: number; name: string }[];
    return { players };
  });

  app.put("/api/players/:id", { preHandler: (req) => requireAuth(req) }, async (req) => {
    const id = z.coerce.number().int().positive().parse((req.params as any).id);
    const body = UpdatePlayerSchema.parse(req.body);
    const now = nowIsoUtc();

    const res = db.prepare("UPDATE players SET name = ?, updated_at_utc = ? WHERE id = ?")
      .run(body.name, now, id);

    if (res.changes === 0) return { error: { code: "NOT_FOUND", message: "Player not found" } };

    const player = db.prepare("SELECT id, name FROM players WHERE id = ?").get(id) as { id: number; name: string };
    return { player };
  });

  app.post("/api/players/reset", { preHandler: (req) => requireAuth(req) }, async () => {
    const now = nowIsoUtc();
    const players = db.prepare("SELECT id FROM players ORDER BY id ASC").all() as { id: number }[];
    if (players.length !== 4) {
      // keep simple: if DB not in expected state, do nothing loudly
      return { error: { code: "CONFLICT", message: "Expected exactly 4 players to reset" } };
    }
    const names = ["Player 1", "Player 2", "Player 3", "Player 4"];
    const upd = db.prepare("UPDATE players SET name = ?, updated_at_utc = ? WHERE id = ?");
    db.transaction(() => {
      for (let i = 0; i < 4; i++) upd.run(names[i]!, now, players[i]!.id);
    })();
    return { ok: true };
  });
}

