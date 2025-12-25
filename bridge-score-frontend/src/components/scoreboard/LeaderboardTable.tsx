import { LeaderboardEntry } from '../../types/leaderboard';
import RankBadge from './RankBadge';

function rowAccent(rank: number) {
  if (rank === 1) return 'from-amber-500/20 to-slate-900/20 border-amber-500/30';
  if (rank === 2) return 'from-slate-300/15 to-slate-900/20 border-slate-300/25';
  if (rank === 3) return 'from-orange-400/15 to-slate-900/20 border-orange-400/25';
  return 'from-fuchsia-500/10 to-slate-900/20 border-fuchsia-500/20';
}

export default function LeaderboardTable({ entries }: { entries: LeaderboardEntry[] }) {
  return (
    <div className="grid grid-cols-1 gap-4">
      {entries.map((e) => {
        const positive = e.totalScore >= 0;
        return (
          <div
            key={e.playerId}
            className={[
              'rounded-2xl border bg-gradient-to-r',
              'px-5 sm:px-6 py-5 sm:py-6',
              'flex items-center justify-between gap-4',
              rowAccent(e.rank)
            ].join(' ')}
          >
            {/* Left: medal + rank number */}
            <div className="flex items-center gap-4 sm:gap-6 min-w-0">
              <RankBadge rank={e.rank} />
              <div className="flex flex-col">
                <div className="font-display tracking-wide text-slate-200/90 text-xl sm:text-2xl lg:text-3xl">
                  RANK
                </div>
                <div className="font-display tracking-widest text-white text-5xl sm:text-6xl lg:text-7xl leading-none">
                  {e.rank}
                </div>
              </div>

              {/* Name */}
              <div className="min-w-0 ml-2 sm:ml-4">
                <div className="text-slate-300 text-base sm:text-lg lg:text-xl">Player</div>
                <div className="truncate font-sans font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl">
                  {e.playerName}
                </div>
              </div>
            </div>

            {/* Right: score */}
            <div className="text-right shrink-0">
              <div className="text-slate-300 text-base sm:text-lg lg:text-xl">Score</div>
              <div
                className={[
                  'font-display leading-none',
                  'text-6xl sm:text-7xl lg:text-8xl',
                  positive ? 'text-emerald-300' : 'text-rose-300'
                ].join(' ')}
              >
                {e.totalScore}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

