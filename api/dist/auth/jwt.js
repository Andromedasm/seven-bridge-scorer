import jwt from "jsonwebtoken";
import { loadConfig } from "../config.js";
const cfg = loadConfig(process.env);
export function signJwt(payload) {
    return jwt.sign(payload, cfg.JWT_SECRET, {
        algorithm: "HS256",
        expiresIn: "30d",
        issuer: "sevenbridge"
    });
}
export function verifyJwt(token) {
    const decoded = jwt.verify(token, cfg.JWT_SECRET, { algorithms: ["HS256"], issuer: "sevenbridge" });
    const p = decoded;
    return { sub: String(p.sub), username: String(p.username) };
}
//# sourceMappingURL=jwt.js.map