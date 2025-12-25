export interface PlayerEntity {
  id: number;
  name: string;
  is_active: 0 | 1;
  created_at: string; // ISO UTC
}

export interface PlayerDto {
  id: number;
  name: string;
  isActive: boolean;
  createdAt: string;
}

