import { z } from "zod";
import { db } from "../db/db.js";
import { requireAuth } from "../auth/authHook.js";
import { computeGameResults } from "../domain/scoring.js";
import { validateFourResults } from "../domain/validateRanks.js";
import { toTokyoDate } from "../domain/tokyoDate.js";
import { err } from "../domain/errors.js";
const MultiplierSchema = z.enum(["normal", "chiho", "tenho"]);
const ResultSchema = z.object({
    player_id: z.number().int().positive(),
    rank: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
});
const CreateGameSchema = z.object({
    multiplier_type: MultiplierSchema,
    results: z.array(ResultSchema),
    played_at_utc: z.string().datetime().optional()
});
const UpdateGameSchema = z.object({
    multiplier_type: MultiplierSchema,
    results: z.array(ResultSchema)
});
function nowIsoUtc() {
    return new Date().toISOString();
}
export async function gamesRoutes(app) {
    app.post("/api/games", { preHandler: (req) => requireAuth(req) }, async (req, reply) => {
        const body = CreateGameSchema.parse(req.body);
        validateFourResults(body.results);
        const playedAtUtc = body.played_at_utc ?? nowIsoUtc();
        const tokyoDate = toTokyoDate(playedAtUtc);
        const computed = computeGameResults(body.results, body.multiplier_type);
        const mv = computed[0].multiplier_value;
        const now = nowIsoUtc();
        const insertGame = db.prepare(`
      INSERT INTO games(played_at_utc, tokyo_date, multiplier_type, multiplier_value, created_at_utc, updated_at_utc)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
        const insertRes = db.prepare(`
      INSERT INTO game_results(game_id, player_id, rank, base_points, multiplier_value, points, created_at_utc, updated_at_utc)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
        const gameId = db.transaction(() => {
            const g = insertGame.run(playedAtUtc, tokyoDate, body.multiplier_type, mv, now, now);
            const id = Number(g.lastInsertRowid);
            for (const r of computed) {
                insertRes.run(id, r.player_id, r.rank, r.base_points, r.multiplier_value, r.points, now, now);
            }
            return id;
        })();
        reply.code(201);
        return { game_id: gameId };
    });
    app.get("/api/games", { preHandler: (req) => requireAuth(req) }, async (req) => {
        const q = req.query;
        const limit = z.coerce.number().int().min(1).max(100).default(20).parse(q.limit);
        const offset = z.coerce.number().int().min(0).default(0).parse(q.offset);
        const total = db.prepare("SELECT COUNT(*) AS c FROM games").get().c;
        const games = db.prepare(`
      SELECT id, played_at_utc, tokyo_date, multiplier_type, multiplier_value
      FROM games
      ORDER BY played_at_utc DESC, id DESC
      LIMIT ? OFFSET ?
    `).all(limit, offset);
        const resStmt = db.prepare(`
      SELECT player_id, rank, base_points, multiplier_value, points
      FROM game_results
      WHERE game_id = ?
      ORDER BY rank ASC
    `);
        const items = games.map(g => ({
            ...g,
            results: resStmt.all(g.id)
        }));
        return { items, pagination: { limit, offset, total } };
    });
    app.get("/api/games/:id", { preHandler: (req) => requireAuth(req) }, async (req) => {
        const id = z.coerce.number().int().positive().parse(req.params.id);
        const game = db.prepare(`
      SELECT id, played_at_utc, tokyo_date, multiplier_type, multiplier_value
      FROM games WHERE id = ?
    `).get(id);
        if (!game)
            throw err.notFound("Game not found");
        const results = db.prepare(`
      SELECT player_id, rank, base_points, multiplier_value, points
      FROM game_results WHERE game_id = ?
      ORDER BY rank ASC
    `).all(id);
        return { game: { ...game, results } };
    });
    app.put("/api/games/:id", { preHandler: (req) => requireAuth(req) }, async (req) => {
        const id = z.coerce.number().int().positive().parse(req.params.id);
        const body = UpdateGameSchema.parse(req.body);
        validateFourResults(body.results);
        const existing = db.prepare("SELECT id, played_at_utc FROM games WHERE id = ?").get(id);
        if (!existing)
            throw err.notFound("Game not found");
        const computed = computeGameResults(body.results, body.multiplier_type);
        const mv = computed[0].multiplier_value;
        const now = nowIsoUtc();
        const tokyoDate = toTokyoDate(existing.played_at_utc);
        db.transaction(() => {
            db.prepare(`
        UPDATE games
        SET tokyo_date = ?, multiplier_type = ?, multiplier_value = ?, updated_at_utc = ?
        WHERE id = ?
      `).run(tokyoDate, body.multiplier_type, mv, now, id);
            db.prepare("DELETE FROM game_results WHERE game_id = ?").run(id);
            const ins = db.prepare(`
        INSERT INTO game_results(game_id, player_id, rank, base_points, multiplier_value, points, created_at_utc, updated_at_utc)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `);
            for (const r of computed) {
                ins.run(id, r.player_id, r.rank, r.base_points, r.multiplier_value, r.points, now, now);
            }
        })();
        return { ok: true };
    });
    app.delete("/api/games/:id", { preHandler: (req) => requireAuth(req) }, async (req) => {
        const id = z.coerce.number().int().positive().parse(req.params.id);
        const res = db.prepare("DELETE FROM games WHERE id = ?").run(id);
        if (res.changes === 0)
            throw err.notFound("Game not found");
        return { ok: true };
    });
}
//# sourceMappingURL=games.js.map