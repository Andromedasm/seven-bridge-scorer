export function formatTokyoDateTime(utcIso: string): string {
  const d = new Date(utcIso);
  const fmt = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
  return fmt.format(d);
}

