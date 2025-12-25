import { Player } from '../../types/player';

export default function RankingSelector(props: {
  players: Player[];
  value: Array<{ playerId: number; rank: 1 | 2 | 3 | 4 }>;
  onChange: (v: Array<{ playerId: number; rank: 1 | 2 | 3 | 4 }>) => void;
}) {
  const { players, value, onChange } = props;

  const rankOptions: Array<1 | 2 | 3 | 4> = [1, 2, 3, 4];

  const usedRanks = new Set(value.map(v => v.rank));

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="font-semibold mb-2">Rankings (1~4, no duplicates)</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {players.map((p) => {
          const cur = value.find(v => v.playerId === p.id);
          return (
            <div key={p.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/30 px-3 py-3">
              <div className="font-semibold">{p.name}</div>
              <select
                className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2"
                value={cur?.rank ?? ''}
                onChange={(e) => {
                  const nextRank = Number(e.target.value) as 1 | 2 | 3 | 4;
                  const next = value.filter(v => v.playerId !== p.id).concat([{ playerId: p.id, rank: nextRank }]);
                  onChange(next);
                }}
              >
                <option value="" disabled>Select</option>
                {rankOptions.map(r => (
                  <option key={r} value={r} disabled={usedRanks.has(r) && cur?.rank !== r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
}

