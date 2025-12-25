export interface RoundResultEntity {
  id: number;
  round_id: number;
  player_id: number;
  rank: 1 | 2 | 3 | 4;
  score: number;
}

export interface RoundResultDto {
  id: number;
  playerId: number;
  rank: 1 | 2 | 3 | 4;
  score: number;
  playerName?: string;
}

