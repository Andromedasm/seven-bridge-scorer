import { describe, it, expect } from "vitest";
import { basePointsForRank, multiplierValueForType, computeGameResults } from "../domain/scoring.js";
describe("scoring", () => {
    it("base points mapping", () => {
        expect(basePointsForRank(1)).toBe(3);
        expect(basePointsForRank(2)).toBe(1);
        expect(basePointsForRank(3)).toBe(-1);
        expect(basePointsForRank(4)).toBe(-3);
    });
    it("multiplier mapping", () => {
        expect(multiplierValueForType("normal")).toBe(1);
        expect(multiplierValueForType("chiho")).toBe(2);
        expect(multiplierValueForType("tenho")).toBe(3);
    });
    it("computeGameResults multiplies points", () => {
        const out = computeGameResults([
            { player_id: 1, rank: 1 },
            { player_id: 2, rank: 2 },
            { player_id: 3, rank: 3 },
            { player_id: 4, rank: 4 }
        ], "chiho");
        expect(out.find(x => x.player_id === 1)?.points).toBe(6);
        expect(out.find(x => x.player_id === 4)?.points).toBe(-6);
    });
});
//# sourceMappingURL=scoring.test.js.map