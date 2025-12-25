"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseService = void 0;
const common_1 = require("@nestjs/common");
const DatabaseCtor = require("better-sqlite3");
const fs = require("node:fs");
const path = require("node:path");
let DatabaseService = class DatabaseService {
    db;
    get connection() {
        return this.db;
    }
    onModuleInit() {
        const dbPath = process.env.DATABASE_PATH ?? './data/bridge-score.db';
        const abs = path.isAbsolute(dbPath) ? dbPath : path.join(process.cwd(), dbPath);
        fs.mkdirSync(path.dirname(abs), { recursive: true });
        this.db = new DatabaseCtor(abs);
        this.db.pragma('journal_mode = WAL');
        this.db.pragma('foreign_keys = ON');
        this.runMigrations();
    }
    resolveMigrationPath() {
        const projectRoot = process.cwd();
        const candidates = [
            path.join(projectRoot, 'src', 'database', 'migrations', '001_init_schema.sql'),
            path.join(projectRoot, 'dist', 'database', 'migrations', '001_init_schema.sql'),
            path.join(__dirname, 'migrations', '001_init_schema.sql')
        ];
        for (const p of candidates) {
            if (fs.existsSync(p))
                return p;
        }
        throw new Error(`Migration file not found. Tried:\n- ${candidates.join('\n- ')}`);
    }
    runMigrations() {
        const migrationPath = this.resolveMigrationPath();
        const sql = fs.readFileSync(migrationPath, 'utf-8');
        this.db.exec(sql);
    }
};
exports.DatabaseService = DatabaseService;
exports.DatabaseService = DatabaseService = __decorate([
    (0, common_1.Injectable)()
], DatabaseService);
//# sourceMappingURL=database.service.js.map