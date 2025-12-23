export function toTokyoDate(playedAtUtcIso) {
    const d = new Date(playedAtUtcIso);
    if (Number.isNaN(d.getTime()))
        throw new Error("Invalid ISO date");
    const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Tokyo",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
    return fmt.format(d); // YYYY-MM-DD
}
export function todayTokyoDate(nowUtc = new Date()) {
    const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Tokyo",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
    return fmt.format(nowUtc);
}
//# sourceMappingURL=tokyoDate.js.map