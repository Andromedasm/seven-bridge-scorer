import { err } from "./errors.js";
export function validateFourResults(results) {
    if (results.length !== 4)
        throw err.validation("results must have exactly 4 items");
    const playerIds = results.map(r => r.player_id);
    const ranks = results.map(r => r.rank);
    const playerIdSet = new Set(playerIds);
    if (playerIdSet.size !== 4)
        throw err.validation("player_id must be unique across 4 results");
    const rankSet = new Set(ranks);
    if (rankSet.size !== 4)
        throw err.validation("rank must be unique across 4 results");
    for (const r of results) {
        if (![1, 2, 3, 4].includes(r.rank))
            throw err.validation("rank must be 1..4");
        if (!Number.isInteger(r.player_id) || r.player_id <= 0)
            throw err.validation("player_id must be a positive integer");
    }
}
//# sourceMappingURL=validateRanks.js.map