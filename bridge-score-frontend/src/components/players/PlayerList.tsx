import { Player } from '../../types/player';

export default function PlayerList(props: {
  players: Player[];
  onEdit: (p: Player) => void;
  onDelete: (p: Player) => void;
}) {
  const { players, onEdit, onDelete } = props;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 text-slate-200">Active Players</div>
      <ul>
        {players.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-800">
            <div className="font-semibold">{p.name}</div>
            <div className="flex gap-2">
              <button className="px-3 py-2 rounded-lg border border-slate-800 hover:bg-slate-900/40" onClick={() => onEdit(p)}>
                Edit
              </button>
              <button className="px-3 py-2 rounded-lg border border-rose-900/60 hover:bg-rose-900/20 text-rose-200" onClick={() => onDelete(p)}>
                Delete
              </button>
            </div>
          </li>
        ))}
        {players.length === 0 && <li className="px-4 py-6 text-slate-300">No active players.</li>}
      </ul>
    </div>
  );
}

