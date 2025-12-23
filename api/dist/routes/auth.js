import { z } from "zod";
import { db } from "../db/db.js";
import { verifyPassword } from "../auth/password.js";
import { signJwt } from "../auth/jwt.js";
import { err } from "../domain/errors.js";
import { loadConfig } from "../config.js";
import { getUserFromRequest } from "../auth/authHook.js";
const LoginSchema = z.object({
    username: z.string().min(1),
    password: z.string().min(1)
});
export async function authRoutes(app) {
    const cfg = loadConfig(process.env);
    app.post("/api/auth/login", { config: { rateLimitKey: "login" } }, async (req, reply) => {
        const body = LoginSchema.parse(req.body);
        const user = db.prepare("SELECT id, username, password_hash FROM users WHERE username = ?")
            .get(body.username);
        if (!user)
            throw err.unauthorized("Invalid username or password");
        if (!verifyPassword(body.password, user.password_hash))
            throw err.unauthorized("Invalid username or password");
        const token = signJwt({ sub: String(user.id), username: user.username });
        reply.setCookie(cfg.COOKIE_NAME, token, {
            httpOnly: true,
            secure: cfg.COOKIE_SECURE,
            sameSite: "strict",
            path: "/"
        });
        return { ok: true };
    });
    app.post("/api/auth/logout", async (_req, reply) => {
        reply.clearCookie(cfg.COOKIE_NAME, { path: "/" });
        return { ok: true };
    });
    app.get("/api/auth/me", async (req) => {
        const u = getUserFromRequest(req);
        if (!u)
            return { authenticated: false };
        return { authenticated: true, user: { id: u.id, username: u.username } };
    });
}
//# sourceMappingURL=auth.js.map