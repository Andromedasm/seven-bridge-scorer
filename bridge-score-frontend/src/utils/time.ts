export function formatTokyo(isoUtc: string): string {
  const d = new Date(isoUtc);
  return new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(d);
}

export function multiplierLabel(m: 1 | 2 | 3): string {
  if (m === 1) return '普通 ×1';
  if (m === 2) return '地和 ×2';
  return '天和 ×3';
}

