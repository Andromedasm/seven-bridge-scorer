import "fastify";

declare module "fastify" {
  interface FastifyContextConfig {
    rateLimitKey?: "login";
  }
}

