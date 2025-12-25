export interface LeaderboardEntryDto {
  playerId: number;
  playerName: string;
  totalScore: number;
  rank: number; // 1..4
}

