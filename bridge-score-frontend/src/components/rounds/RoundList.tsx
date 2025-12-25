import { Round } from '../../types/round';
import { formatTokyo, multiplierLabel } from '../../utils/time';

export default function RoundList(props: {
  rounds: Round[];
  onOpen: (r: Round) => void;
  onToggleVoid: (r: Round) => void;
}) {
  const { rounds, onOpen, onToggleVoid } = props;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 text-slate-200">Rounds</div>
      <ul>
        {rounds.map(r => (
          <li key={r.id} className="px-4 py-3 border-t border-slate-800 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-semibold truncate">
                #{r.id} · {formatTokyo(r.playedAt)} {r.isVoid ? '· (VOID)' : ''}
              </div>
              <div className="text-sm text-slate-300">{multiplierLabel(r.multiplier)}</div>
            </div>

            <div className="flex gap-2 shrink-0">
              <button
                className="px-3 py-2 rounded-lg border border-slate-800 hover:bg-slate-900/40"
                onClick={() => onOpen(r)}
              >
                Details
              </button>
              <button
                className={`px-3 py-2 rounded-lg border ${
                  r.isVoid
                    ? 'border-emerald-900/60 hover:bg-emerald-900/20 text-emerald-200'
                    : 'border-rose-900/60 hover:bg-rose-900/20 text-rose-200'
                }`}
                onClick={() => onToggleVoid(r)}
              >
                {r.isVoid ? 'Unvoid' : 'Void'}
              </button>
            </div>
          </li>
        ))}
        {rounds.length === 0 && <li className="px-4 py-6 text-slate-300">No rounds yet.</li>}
      </ul>
    </div>
  );
}

