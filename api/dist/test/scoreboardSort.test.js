import { describe, it, expect } from "vitest";
function sortItems(items) {
    return items
        .slice()
        .sort((a, b) => (b.points - a.points) || (a.id - b.id))
        .map((x, idx) => ({ ...x, rank: idx + 1 }));
}
describe("scoreboard sort", () => {
    it("stable tie-break by player id asc", () => {
        const out = sortItems([
            { id: 2, points: 0 },
            { id: 1, points: 0 },
            { id: 4, points: -1 },
            { id: 3, points: 5 }
        ]);
        expect(out[0].id).toBe(3);
        expect(out[1].id).toBe(1);
        expect(out[2].id).toBe(2);
        expect(out[3].id).toBe(4);
    });
});
//# sourceMappingURL=scoreboardSort.test.js.map