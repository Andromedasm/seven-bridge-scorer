import Fastify from "fastify";
import cookie from "@fastify/cookie";
import helmet from "@fastify/helmet";
import { z } from "zod";
import { AppError, err } from "./domain/errors.js";
import { authRoutes } from "./routes/auth.js";
import { playersRoutes } from "./routes/players.js";
import { gamesRoutes } from "./routes/games.js";
import { scoreboardRoutes } from "./routes/scoreboard.js";
const rateMap = new Map();
function rateLimitLogin(ip) {
    const now = Date.now();
    const windowMs = 60_000;
    const limit = 10;
    const key = `login:${ip}`;
    const s = rateMap.get(key);
    if (!s || now > s.resetAt) {
        rateMap.set(key, { count: 1, resetAt: now + windowMs });
        return;
    }
    s.count += 1;
    if (s.count > limit)
        throw err.rateLimited();
}
export function buildApp() {
    const app = Fastify({ logger: true });
    app.register(cookie);
    app.register(helmet, { global: true });
    // login rate-limit (extra safety; Nginx also limits)
    app.addHook("preHandler", async (req) => {
        if (req.routeOptions?.config?.rateLimitKey === "login") {
            const ip = req.ip ?? "unknown";
            rateLimitLogin(ip);
        }
    });
    //统一错误
    app.setErrorHandler((error, _req, reply) => {
        if (error instanceof z.ZodError) {
            reply.code(400).send({
                error: { code: "VALIDATION_ERROR", message: "Invalid request", details: error.flatten() }
            });
            return;
        }
        if (error instanceof AppError) {
            reply.code(error.status).send({
                error: { code: error.code, message: error.message, details: error.details ?? null }
            });
            return;
        }
        app.log.error(error);
        reply.code(500).send({ error: { code: "INTERNAL_ERROR", message: "Internal error" } });
    });
    app.register(authRoutes);
    app.register(playersRoutes);
    app.register(gamesRoutes);
    app.register(scoreboardRoutes);
    return app;
}
//# sourceMappingURL=app.js.map