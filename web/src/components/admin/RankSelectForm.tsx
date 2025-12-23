import type { Player, GameResult } from "../../lib/types";

function uniq<T>(arr: T[]) {
  return new Set(arr).size === arr.length;
}

export function RankSelectForm({
  players,
  results,
  onChange
}: {
  players: Player[];
  results: GameResult[]; // must be 4 items rank 1..4
  onChange: (next: GameResult[]) => void;
}) {
  const selectedIds = results.map(r => r.player_id);
  const hasDup = !uniq(selectedIds);

  function setPlayer(rank: 1 | 2 | 3 | 4, playerId: number) {
    const next = results.map(r => (r.rank === rank ? { ...r, player_id: playerId } : r));
    onChange(next as GameResult[]);
  }

  const rankMeta: { rank: 1 | 2 | 3 | 4; label: string; badge: string }[] = [
    { rank: 1, label: "1位", badge: "🥇" },
    { rank: 2, label: "2位", badge: "🥈" },
    { rank: 3, label: "3位", badge: "🥉" },
    { rank: 4, label: "4位", badge: "🤡" }
  ];

  return (
    <div className="space-y-3">
      {hasDup ? (
        <div className="alert alert-warning">
          <div className="text-sm">同一个玩家不能被选两次。</div>
        </div>
      ) : null}

      {rankMeta.map(m => {
        const current = results.find(r => r.rank === m.rank)!;
        return (
          <div key={m.rank} className="card bg-base-100 shadow">
            <div className="card-body py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl w-8 text-center">{m.badge}</div>
                  <div className="font-bold">{m.label}</div>
                </div>

                <select
                  className="select select-bordered w-56 max-w-full"
                  value={current.player_id}
                  onChange={(e) => setPlayer(m.rank, Number(e.target.value))}
                >
                  {players.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function isValidFourResults(results: GameResult[]) {
  if (results.length !== 4) return false;
  const ids = results.map(r => r.player_id);
  return new Set(ids).size === 4;
}

