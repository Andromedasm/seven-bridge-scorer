import jwt from "jsonwebtoken";
import { loadConfig } from "../config.js";

const cfg = loadConfig(process.env);

export type JwtPayload = { sub: string; username: string };

export function signJwt(payload: JwtPayload): string {
  return jwt.sign(payload, cfg.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: "30d",
    issuer: "sevenbridge"
  });
}

export function verifyJwt(token: string): JwtPayload {
  const decoded = jwt.verify(token, cfg.JWT_SECRET, { algorithms: ["HS256"], issuer: "sevenbridge" });
  const p = decoded as jwt.JwtPayload;
  return { sub: String(p.sub), username: String((p as any).username) };
}

