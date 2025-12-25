import { useEffect, useMemo, useState } from 'react';
import { RoundResult } from '../../types/round';
import MultiplierSelector from '../scoring/MultiplierSelector';

type Row = { playerId: number; playerName: string; rank: 1 | 2 | 3 | 4 | null };

export default function RoundDetailModal(props: {
  open: boolean;
  title: string;
  multiplier: 1 | 2 | 3;
  results: RoundResult[];
  onClose: () => void;
  onSave: (patch: { multiplier: 1 | 2 | 3; results: Array<{ playerId: number; rank: 1 | 2 | 3 | 4 }> }) => Promise<void>;
}) {
  const { open, title, onClose, onSave } = props;
  const [mult, setMult] = useState<1 | 2 | 3>(props.multiplier);

  const [rows, setRows] = useState<Row[]>([]);
  const [initialRows, setInitialRows] = useState<Row[]>([]);

  useEffect(() => {
    setMult(props.multiplier);

    const init: Row[] = props.results.map(r => ({
      playerId: r.playerId,
      playerName: r.playerName ?? String(r.playerId),
      rank: r.rank
    }));

    setRows(init);
    setInitialRows(init);
  }, [props.multiplier, props.results, open]);

  const usedRanks = useMemo(() => {
    const s = new Set<number>();
    for (const r of rows) if (r.rank != null) s.add(r.rank);
    return s;
  }, [rows]);

  const canSave = rows.length === 4 && usedRanks.size === 4;

  const otherUsedRanks = (playerId: number) => {
    const s = new Set<number>();
    for (const x of rows) {
      if (x.playerId !== playerId && x.rank != null) s.add(x.rank);
    }
    return s;
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-2xl rounded-xl border border-slate-800 bg-slate-950 p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="text-lg font-semibold">{title}</div>
          <button className="px-2 py-1 rounded hover:bg-slate-900" onClick={onClose}>✕</button>
        </div>

        <div className="mt-4">
          <MultiplierSelector value={mult} onChange={setMult} />
        </div>

        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="font-semibold">Edit ranks</div>
            <div className="flex gap-2">
              <button
                className="px-3 py-2 rounded-lg border border-slate-800 hover:bg-slate-900/40"
                onClick={() => setRows(initialRows)}
                title="Revert to original ranks"
              >
                Revert
              </button>
              <button
                className="px-3 py-2 rounded-lg border border-slate-800 hover:bg-slate-900/40"
                onClick={() => setRows(prev => prev.map(r => ({ ...r, rank: null })))}
                title="Clear all ranks to Select"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {rows.map((r) => {
              const usedByOthers = otherUsedRanks(r.playerId);

              return (
                <div
                  key={r.playerId}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/30 px-3 py-3"
                >
                  <div className="font-semibold">{r.playerName}</div>
                  <select
                    className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2"
                    value={r.rank ?? ''}
                    onChange={(e) => {
                      const v = e.target.value;
                      const nextRank = v === '' ? null : (Number(v) as 1 | 2 | 3 | 4);
                      setRows(prev => prev.map(x => (x.playerId === r.playerId ? { ...x, rank: nextRank } : x)));
                    }}
                  >
                    <option value="">Select</option>
                    {[1, 2, 3, 4].map(v => (
                      <option key={v} value={v} disabled={usedByOthers.has(v)}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>

          {!canSave && (
            <div className="mt-3 text-sm text-slate-300">
              Need 4 unique ranks (1~4) to save.
            </div>
          )}
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button className="px-4 py-2 rounded-lg border border-slate-800 hover:bg-slate-900/40" onClick={onClose}>
            Close
          </button>
          <button
            disabled={!canSave}
            className={`px-4 py-2 rounded-lg font-semibold ${
              canSave ? 'bg-emerald-600 hover:bg-emerald-500 text-black' : 'bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
            onClick={async () => {
              await onSave({
                multiplier: mult,
                results: rows.map(r => ({ playerId: r.playerId, rank: r.rank! }))
              });
              onClose();
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

