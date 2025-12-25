import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchAllLeaderboard, fetchTodayLeaderboard } from '../api/leaderboard';
import LeaderboardTable from '../components/scoreboard/LeaderboardTable';

type Mode = 'today' | 'all';

export default function ScoreboardPage() {
  const [mode, setMode] = useState<Mode>('today');

  const qToday = useQuery({ queryKey: ['leaderboard', 'today'], queryFn: fetchTodayLeaderboard, refetchInterval: 5000 });
  const qAll = useQuery({ queryKey: ['leaderboard', 'all'], queryFn: fetchAllLeaderboard, refetchInterval: 10000 });

  const entries = useMemo(() => {
    return mode === 'today' ? (qToday.data ?? []) : (qAll.data ?? []);
  }, [mode, qToday.data, qAll.data]);

  const loading = mode === 'today' ? qToday.isLoading : qAll.isLoading;
  const err = (mode === 'today' ? qToday.error : qAll.error) as any;

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">Scoreboard</h1>
          <p className="text-slate-300 mt-1">Optimized for a large display. Auto-refresh enabled.</p>
        </div>

        <div className="flex gap-2">
          <button
            className={`px-4 py-2 rounded-lg border ${mode === 'today' ? 'bg-slate-900/80 border-slate-700' : 'border-slate-800 hover:bg-slate-900/40'}`}
            onClick={() => setMode('today')}
          >
            Today (Tokyo)
          </button>
          <button
            className={`px-4 py-2 rounded-lg border ${mode === 'all' ? 'bg-slate-900/80 border-slate-700' : 'border-slate-800 hover:bg-slate-900/40'}`}
            onClick={() => setMode('all')}
          >
            All-time
          </button>
        </div>
      </div>

      {loading && <div className="text-slate-300">Loading...</div>}
      {err && <div className="text-rose-300">Failed to load: {String(err?.message ?? err)}</div>}

      {!loading && !err && <LeaderboardTable entries={entries} />}
    </div>
  );
}

