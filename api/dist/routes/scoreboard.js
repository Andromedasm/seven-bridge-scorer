import { z } from "zod";
import { db } from "../db/db.js";
import { todayTokyoDate } from "../domain/tokyoDate.js";
const ScopeSchema = z.enum(["today", "all"]);
export async function scoreboardRoutes(app) {
    app.get("/api/scoreboard", async (req) => {
        const scope = ScopeSchema.parse(req.query.scope);
        const tokyoDate = todayTokyoDate();
        const players = db.prepare("SELECT id, name FROM players ORDER BY id ASC").all();
        let rows = [];
        if (scope === "all") {
            rows = db.prepare(`
        SELECT player_id, COALESCE(SUM(points), 0) AS total_points
        FROM game_results
        GROUP BY player_id
      `).all();
        }
        else {
            rows = db.prepare(`
        SELECT gr.player_id, COALESCE(SUM(gr.points), 0) AS total_points
        FROM game_results gr
        JOIN games g ON g.id = gr.game_id
        WHERE g.tokyo_date = ?
        GROUP BY gr.player_id
      `).all(tokyoDate);
        }
        const map = new Map(rows.map(r => [r.player_id, Number(r.total_points)]));
        const items = players.map(p => ({
            player: p,
            total_points: map.get(p.id) ?? 0
        }))
            .sort((a, b) => (b.total_points - a.total_points) || (a.player.id - b.player.id))
            .map((x, idx) => ({ ...x, rank: (idx + 1) }));
        return { scope, tokyo_date: scope === "today" ? tokyoDate : null, items };
    });
}
//# sourceMappingURL=scoreboard.js.map