import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchPlayers } from '../api/players';
import { createRound } from '../api/rounds';
import MultiplierSelector from '../components/scoring/MultiplierSelector';
import RankingSelector from '../components/scoring/RankingSelector';

export default function NewRoundPage() {
  const qc = useQueryClient();
  const qPlayers = useQuery({ queryKey: ['players'], queryFn: () => fetchPlayers(false) });

  const [multiplier, setMultiplier] = useState<1 | 2 | 3>(1);
  const [rankings, setRankings] = useState<Array<{ playerId: number; rank: 1 | 2 | 3 | 4 }>>([]);

  const players = useMemo(() => (qPlayers.data ?? []).slice(0, 4), [qPlayers.data]);

  const m = useMutation({
    mutationFn: () => createRound({ multiplier, results: rankings }),
    onSuccess: async () => {
      setRankings([]);
      await qc.invalidateQueries({ queryKey: ['leaderboard'] });
      await qc.invalidateQueries({ queryKey: ['rounds'] });
      alert('Round saved');
    }
  });

  const canSubmit = players.length === 4 && rankings.length === 4 && new Set(rankings.map(r => r.rank)).size === 4;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">New Round</h1>
        <p className="text-slate-300 mt-1">Select ranks for 4 active players.</p>
      </div>

      {qPlayers.isLoading && <div className="text-slate-300">Loading players...</div>}
      {qPlayers.error && <div className="text-rose-300">Failed: {String((qPlayers.error as any)?.message ?? qPlayers.error)}</div>}

      {!qPlayers.isLoading && !qPlayers.error && (
        <>
          {players.length !== 4 && (
            <div className="rounded-xl border border-rose-900/50 bg-rose-900/10 p-4 text-rose-200">
              Need exactly 4 active players. Please add/activate players first.
            </div>
          )}

          <MultiplierSelector value={multiplier} onChange={setMultiplier} />

          <div className="flex items-center justify-between gap-3">
            <div className="text-slate-200 font-semibold">Rankings</div>
            <button
              className="px-3 py-2 rounded-lg border border-slate-800 hover:bg-slate-900/40"
              onClick={() => setRankings([])}
              disabled={rankings.length === 0}
              title="Clear all selected ranks"
            >
              Reset
            </button>
          </div>

          <RankingSelector players={players} value={rankings} onChange={setRankings} />

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              disabled={!canSubmit || m.isPending}
              className={`w-full sm:w-auto px-5 py-3 rounded-lg font-semibold ${
                canSubmit && !m.isPending ? 'bg-emerald-600 hover:bg-emerald-500 text-black' : 'bg-slate-800 text-slate-400 cursor-not-allowed'
              }`}
              onClick={() => m.mutate()}
            >
              {m.isPending ? 'Saving...' : 'Submit'}
            </button>

            <button
              className="w-full sm:w-auto px-5 py-3 rounded-lg font-semibold border border-slate-800 hover:bg-slate-900/40"
              onClick={() => {
                setRankings([]);
                // 如你想连 multiplier 一起重置，取消下面注释：
                // setMultiplier(1);
              }}
              disabled={m.isPending}
            >
              Reset Rankings
            </button>
          </div>
        </>
      )}
    </div>
  );
}

