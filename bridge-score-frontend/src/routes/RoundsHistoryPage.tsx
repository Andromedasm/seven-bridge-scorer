import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchRound, fetchRounds, updateRound } from '../api/rounds';
import { Round } from '../types/round';
import RoundList from '../components/rounds/RoundList';
import RoundDetailModal from '../components/rounds/RoundDetailModal';
import { formatTokyo, multiplierLabel } from '../utils/time';

export default function RoundsHistoryPage() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const q = useQuery({
    queryKey: ['rounds', page, pageSize],
    queryFn: () => fetchRounds({ page, pageSize })
  });

  const [openRound, setOpenRound] = useState<Round | null>(null);

  const qDetail = useQuery({
    queryKey: ['round', openRound?.id],
    queryFn: () => fetchRound(openRound!.id),
    enabled: !!openRound
  });

  const mUpdate = useMutation({
    mutationFn: (input: { id: number; patch: any }) => updateRound(input.id, input.patch),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['rounds'] });
      await qc.invalidateQueries({ queryKey: ['leaderboard'] });
      if (openRound?.id) await qc.invalidateQueries({ queryKey: ['round', openRound.id] });
      alert('Updated');
    }
  });

  const rounds = useMemo(() => q.data?.rounds ?? [], [q.data]);
  const total = q.data?.total ?? 0;
  const maxPage = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Rounds History</h1>
          <p className="text-slate-300 mt-1">Click a round to edit ranks & multiplier. You can also void a round to exclude it from totals.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="px-3 py-2 rounded-lg border border-slate-800 hover:bg-slate-900/40 disabled:opacity-50"
            disabled={page <= 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
          >
            Prev
          </button>
          <div className="text-slate-300 text-sm">Page {page} / {maxPage}</div>
          <button
            className="px-3 py-2 rounded-lg border border-slate-800 hover:bg-slate-900/40 disabled:opacity-50"
            disabled={page >= maxPage}
            onClick={() => setPage(p => Math.min(maxPage, p + 1))}
          >
            Next
          </button>
        </div>
      </div>

      {q.isLoading && <div className="text-slate-300">Loading...</div>}
      {q.error && <div className="text-rose-300">Failed: {String((q.error as any)?.message ?? q.error)}</div>}

      {!q.isLoading && !q.error && (
        <RoundList
          rounds={rounds}
          onOpen={(r) => setOpenRound(r)}
          onToggleVoid={(r) => {
            const next = !r.isVoid;
            const msg = next
              ? `Void round #${r.id}? It will NOT be counted in leaderboard totals.`
              : `Unvoid round #${r.id}? It WILL be counted in leaderboard totals.`;
            if (!confirm(msg)) return;
            mUpdate.mutate({ id: r.id, patch: { isVoid: next } });
          }}
        />
      )}

      <RoundDetailModal
        open={!!openRound}
        title={
          openRound
            ? `Round #${openRound.id} · ${formatTokyo(openRound.playedAt)} · ${multiplierLabel(openRound.multiplier)}${openRound.isVoid ? ' · (VOID)' : ''}`
            : 'Round'
        }
        multiplier={(qDetail.data?.round.multiplier ?? openRound?.multiplier ?? 1) as any}
        results={qDetail.data?.results ?? []}
        onClose={() => setOpenRound(null)}
        onSave={async (patch) => {
          if (!openRound) return;
          await mUpdate.mutateAsync({ id: openRound.id, patch });
        }}
      />
    </div>
  );
}

