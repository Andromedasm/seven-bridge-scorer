import path from "node:path";
import { fileURLToPath } from "node:url";
import { migrate } from "../db/migrate.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const migrationsDir = path.resolve(__dirname, "../../migrations");
migrate(migrationsDir);
console.log("migrations applied");
//# sourceMappingURL=migrate.js.map