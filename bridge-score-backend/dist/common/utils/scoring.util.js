"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateScore = calculateScore;
const baseByRank = {
    1: 3,
    2: 1,
    3: -1,
    4: -3
};
function calculateScore(rank, multiplier) {
    return baseByRank[rank] * multiplier;
}
//# sourceMappingURL=scoring.util.js.map