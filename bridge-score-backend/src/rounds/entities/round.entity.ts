export interface RoundEntity {
  id: number;
  session_id: number;
  played_at: string;
  multiplier: 1 | 2 | 3;
  is_void: 0 | 1;
  created_at: string;
}

export interface RoundDto {
  id: number;
  sessionId: number;
  playedAt: string;
  multiplier: 1 | 2 | 3;
  isVoid: boolean;
  createdAt: string;
}

