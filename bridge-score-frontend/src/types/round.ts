export type Round = {
  id: number;
  sessionId: number;
  playedAt: string;
  multiplier: 1 | 2 | 3;
  isVoid: boolean;
  createdAt: string;
};

export type RoundResult = {
  id: number;
  playerId: number;
  playerName?: string;
  rank: 1 | 2 | 3 | 4;
  score: number;
};

