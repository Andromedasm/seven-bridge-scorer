"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTokyoTodayRangeInUtc = getTokyoTodayRangeInUtc;
exports.toTokyoDisplay = toTokyoDisplay;
const TOKYO_TZ = 'Asia/Tokyo';
function formatPartsToYmd(parts) {
    const y = parts.find(p => p.type === 'year')?.value;
    const m = parts.find(p => p.type === 'month')?.value;
    const d = parts.find(p => p.type === 'day')?.value;
    if (!y || !m || !d)
        throw new Error('Failed to compute Tokyo date parts');
    return { y: Number(y), m: Number(m), d: Number(d) };
}
function getTokyoTodayRangeInUtc(now = new Date()) {
    const dtf = new Intl.DateTimeFormat('en-CA', {
        timeZone: TOKYO_TZ,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
    const { y, m, d } = formatPartsToYmd(dtf.formatToParts(now));
    const start = new Date(Date.UTC(y, m - 1, d, 0, 0, 0, 0) - 9 * 60 * 60 * 1000);
    const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
    return { startUtc: start.toISOString(), endUtc: end.toISOString() };
}
function toTokyoDisplay(isoUtc) {
    const d = new Date(isoUtc);
    return new Intl.DateTimeFormat('ja-JP', {
        timeZone: TOKYO_TZ,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    }).format(d);
}
//# sourceMappingURL=time.util.js.map