export type MultiplierType = "normal" | "chiho" | "tenho";

export function multiplierValueForType(t: MultiplierType): 1 | 2 | 3 {
  if (t === "normal") return 1;
  if (t === "chiho") return 2;
  return 3;
}

export function basePointsForRank(rank: 1 | 2 | 3 | 4): 3 | 1 | -1 | -3 {
  switch (rank) {
    case 1: return 3;
    case 2: return 1;
    case 3: return -1;
    case 4: return -3;
  }
}

export function computePoints(base: number, multiplier: number): number {
  return base * multiplier;
}

export type InputResult = { player_id: number; rank: 1 | 2 | 3 | 4 };

export type ComputedResult = InputResult & {
  base_points: 3 | 1 | -1 | -3;
  multiplier_value: 1 | 2 | 3;
  points: number;
};

export function computeGameResults(results: InputResult[], multiplierType: MultiplierType): ComputedResult[] {
  const mv = multiplierValueForType(multiplierType);
  return results.map(r => {
    const bp = basePointsForRank(r.rank);
    return { ...r, base_points: bp, multiplier_value: mv, points: computePoints(bp, mv) };
  });
}

