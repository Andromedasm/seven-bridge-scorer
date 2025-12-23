import type { FastifyRequest } from "fastify";
import { verifyJwt } from "./jwt.js";
import { err } from "../domain/errors.js";
import { loadConfig } from "../config.js";

declare module "fastify" {
  interface FastifyRequest {
    user?: { id: number; username: string };
  }
}

export function getUserFromRequest(req: FastifyRequest): { id: number; username: string } | null {
  const cfg = loadConfig(process.env);
  const token = req.cookies?.[cfg.COOKIE_NAME];
  if (!token) return null;
  try {
    const p = verifyJwt(token);
    return { id: Number(p.sub), username: p.username };
  } catch {
    return null;
  }
}

export function requireAuth(req: FastifyRequest): void {
  const u = getUserFromRequest(req);
  if (!u) throw err.unauthorized();
  req.user = u;
}

