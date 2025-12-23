export type Player = { id: number; name: string };

export type MultiplierType = "normal" | "chiho" | "tenho";

export type GameResult = {
  player_id: number;
  rank: 1 | 2 | 3 | 4;
  base_points?: number;
  multiplier_value?: number;
  points?: number;
};

export type Game = {
  id: number;
  played_at_utc: string;
  tokyo_date: string;
  multiplier_type: MultiplierType;
  multiplier_value: 1 | 2 | 3;
  results: GameResult[];
};

export type GamesListResponse = {
  items: Game[];
  pagination: { limit: number; offset: number; total: number };
};

export type ScoreboardItem = {
  player: Player;
  total_points: number;
  rank: 1 | 2 | 3 | 4;
};

export type ScoreboardResponse = {
  scope: "today" | "all";
  tokyo_date: string | null;
  items: ScoreboardItem[];
};

