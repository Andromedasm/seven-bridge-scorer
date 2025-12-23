import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig } from "./config.js";
import { migrate } from "./db/migrate.js";
import { ensureAdminUser, ensurePlayers } from "./db/seed.js";
import { buildApp } from "./app.js";
const cfg = loadConfig(process.env);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const migrationsDir = path.resolve(__dirname, "../migrations");
migrate(migrationsDir);
ensureAdminUser();
ensurePlayers();
const app = buildApp();
app.listen({ host: cfg.HOST, port: cfg.PORT }).catch((e) => {
    app.log.error(e);
    process.exit(1);
});
//# sourceMappingURL=server.js.map