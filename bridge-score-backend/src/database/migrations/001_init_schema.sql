PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS players (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  started_at TEXT NOT NULL,
  ended_at TEXT,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS rounds (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id INTEGER NOT NULL,
  played_at TEXT NOT NULL,
  multiplier INTEGER NOT NULL CHECK (multiplier IN (1,2,3)),
  is_void INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  FOREIGN KEY (session_id) REFERENCES sessions(id)
);

CREATE TABLE IF NOT EXISTS round_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  round_id INTEGER NOT NULL,
  player_id INTEGER NOT NULL,
  rank INTEGER NOT NULL CHECK (rank IN (1,2,3,4)),
  score INTEGER NOT NULL,
  FOREIGN KEY (round_id) REFERENCES rounds(id) ON DELETE CASCADE,
  FOREIGN KEY (player_id) REFERENCES players(id)
);

CREATE INDEX IF NOT EXISTS idx_players_active ON players(is_active);
CREATE INDEX IF NOT EXISTS idx_sessions_active ON sessions(is_active);
CREATE INDEX IF NOT EXISTS idx_rounds_session_played_at ON rounds(session_id, played_at);
CREATE INDEX IF NOT EXISTS idx_round_results_round ON round_results(round_id);
CREATE INDEX IF NOT EXISTS idx_round_results_player ON round_results(player_id);
CREATE INDEX IF NOT EXISTS idx_rounds_is_void ON rounds(is_void);


/* Ensure one player appears once per round */
CREATE UNIQUE INDEX IF NOT EXISTS uq_round_player ON round_results(round_id, player_id);
/* Ensure each rank appears once per round */
CREATE UNIQUE INDEX IF NOT EXISTS uq_round_rank ON round_results(round_id, rank);

/* Seed default session (id will be 1 typically) */
INSERT INTO sessions (name, started_at, is_active)
SELECT 'Default Session', strftime('%Y-%m-%dT%H:%M:%fZ','now'), 1
WHERE NOT EXISTS (SELECT 1 FROM sessions);

