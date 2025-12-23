PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS schema_migrations (
  version TEXT PRIMARY KEY,
  applied_at_utc TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at_utc TEXT NOT NULL,
  updated_at_utc TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS players (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  created_at_utc TEXT NOT NULL,
  updated_at_utc TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS games (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  played_at_utc TEXT NOT NULL,
  tokyo_date TEXT NOT NULL,
  multiplier_type TEXT NOT NULL CHECK (multiplier_type IN ('normal', 'chiho', 'tenho')),
  multiplier_value INTEGER NOT NULL CHECK (multiplier_value IN (1, 2, 3)),
  created_at_utc TEXT NOT NULL,
  updated_at_utc TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_games_tokyo_date ON games(tokyo_date);
CREATE INDEX IF NOT EXISTS idx_games_played_at_utc ON games(played_at_utc);

CREATE TABLE IF NOT EXISTS game_results (
  game_id INTEGER NOT NULL,
  player_id INTEGER NOT NULL,
  rank INTEGER NOT NULL CHECK (rank IN (1,2,3,4)),
  base_points INTEGER NOT NULL CHECK (base_points IN (3,1,-1,-3)),
  multiplier_value INTEGER NOT NULL CHECK (multiplier_value IN (1,2,3)),
  points INTEGER NOT NULL,

  created_at_utc TEXT NOT NULL,
  updated_at_utc TEXT NOT NULL,

  PRIMARY KEY (game_id, player_id),
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
  FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE RESTRICT,
  UNIQUE (game_id, rank)
);

CREATE INDEX IF NOT EXISTS idx_game_results_game_id ON game_results(game_id);
CREATE INDEX IF NOT EXISTS idx_game_results_player_id ON game_results(player_id);

