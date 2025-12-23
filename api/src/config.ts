import { z } from "zod";

const EnvSchema = z.object({
  HOST: z.string().default("127.0.0.1"),
  PORT: z.coerce.number().int().positive().default(3101),
  DB_PATH: z.string().min(1),

  JWT_SECRET: z.string().min(16),
  COOKIE_NAME: z.string().min(1).default("sb_token"),
  COOKIE_SECURE: z.coerce.boolean().default(true),

  ADMIN_USERNAME: z.string().min(1).default("admin"),
  ADMIN_PASSWORD: z.string().min(8),
  ADMIN_PASSWORD_ROTATE: z.coerce.boolean().default(false)
});

export type Config = z.infer<typeof EnvSchema>;

export function loadConfig(env: NodeJS.ProcessEnv): Config {
  const parsed = EnvSchema.safeParse(env);
  if (!parsed.success) {
    // eslint-disable-next-line no-console
    console.error(parsed.error.flatten().fieldErrors);
    throw new Error("Invalid environment variables");
  }
  return parsed.data;
}

