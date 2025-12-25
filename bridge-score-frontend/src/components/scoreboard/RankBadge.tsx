export default function RankBadge({ rank }: { rank: number }) {
  const emoji = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '🤡';

  return (
    <span
      className="inline-flex items-center justify-center leading-none select-none
                 text-5xl sm:text-6xl lg:text-7xl"
      aria-label={`rank-${rank}`}
      title={`Rank ${rank}`}
    >
      {emoji}
    </span>
  );
}

