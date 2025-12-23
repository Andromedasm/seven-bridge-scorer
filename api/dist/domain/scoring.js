export function multiplierValueForType(t) {
    if (t === "normal")
        return 1;
    if (t === "chiho")
        return 2;
    return 3;
}
export function basePointsForRank(rank) {
    switch (rank) {
        case 1: return 3;
        case 2: return 1;
        case 3: return -1;
        case 4: return -3;
    }
}
export function computePoints(base, multiplier) {
    return base * multiplier;
}
export function computeGameResults(results, multiplierType) {
    const mv = multiplierValueForType(multiplierType);
    return results.map(r => {
        const bp = basePointsForRank(r.rank);
        return { ...r, base_points: bp, multiplier_value: mv, points: computePoints(bp, mv) };
    });
}
//# sourceMappingURL=scoring.js.map