import { describe, it, expect } from "vitest";
import { validateFourResults } from "../domain/validateRanks.js";
describe("validateFourResults", () => {
    it("rejects not 4 items", () => {
        expect(() => validateFourResults([{ player_id: 1, rank: 1 }])).toThrow();
    });
    it("rejects duplicate rank", () => {
        expect(() => validateFourResults([
            { player_id: 1, rank: 1 },
            { player_id: 2, rank: 1 },
            { player_id: 3, rank: 3 },
            { player_id: 4, rank: 4 }
        ])).toThrow();
    });
    it("rejects duplicate player", () => {
        expect(() => validateFourResults([
            { player_id: 1, rank: 1 },
            { player_id: 1, rank: 2 },
            { player_id: 3, rank: 3 },
            { player_id: 4, rank: 4 }
        ])).toThrow();
    });
});
//# sourceMappingURL=validateRanks.test.js.map