export interface SessionEntity {
  id: number;
  name: string | null;
  started_at: string;
  ended_at: string | null;
  is_active: 0 | 1;
}

export interface SessionDto {
  id: number;
  name?: string;
  startedAt: string;
  endedAt?: string;
  isActive: boolean;
}

