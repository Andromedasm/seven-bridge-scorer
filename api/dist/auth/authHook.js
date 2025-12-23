import { verifyJwt } from "./jwt.js";
import { err } from "../domain/errors.js";
import { loadConfig } from "../config.js";
export function getUserFromRequest(req) {
    const cfg = loadConfig(process.env);
    const token = req.cookies?.[cfg.COOKIE_NAME];
    if (!token)
        return null;
    try {
        const p = verifyJwt(token);
        return { id: Number(p.sub), username: p.username };
    }
    catch {
        return null;
    }
}
export function requireAuth(req) {
    const u = getUserFromRequest(req);
    if (!u)
        throw err.unauthorized();
    req.user = u;
}
//# sourceMappingURL=authHook.js.map