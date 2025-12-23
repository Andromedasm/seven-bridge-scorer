import Database from "better-sqlite3";
import { loadConfig } from "../config.js";
const config = loadConfig(process.env);
export const db = new Database(config.DB_PATH);
db.pragma("foreign_keys = ON");
db.pragma("journal_mode = WAL");
//# sourceMappingURL=db.js.map