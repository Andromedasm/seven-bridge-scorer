import { describe, it, expect } from "vitest";
import { toTokyoDate } from "../domain/tokyoDate.js";
describe("tokyoDate", () => {
    it("converts UTC to Tokyo date correctly across boundary", () => {
        // 2025-01-01 23:30Z => 2025-01-02 in Tokyo (+9)
        expect(toTokyoDate("2025-01-01T23:30:00.000Z")).toBe("2025-01-02");
    });
});
//# sourceMappingURL=tokyoDate.test.js.map