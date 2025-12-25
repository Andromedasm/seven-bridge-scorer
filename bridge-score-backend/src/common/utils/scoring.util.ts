export type Rank = 1 | 2 | 3 | 4;
export type Multiplier = 1 | 2 | 3;

const baseByRank: Record<Rank, number> = {
  1: 3,
  2: 1,
  3: -1,
  4: -3
};

export function calculateScore(rank: Rank, multiplier: Multiplier): number {
  return baseByRank[rank] * multiplier;
}

