import type { Game, Player } from "../../lib/types";
import { formatTokyoDateTime } from "../../lib/tz";

function mtLabel(t: string) {
  if (t === "chiho") return "地和 ×2";
  if (t === "tenho") return "天和 ×3";
  return "普通 ×1";
}

export function GameCard({
  game,
  playersById,
  onOpen
}: {
  game: Game;
  playersById: Map<number, Player>;
  onOpen: () => void;
}) {
  return (
    <div className="rounded-2xl border border-base-300/60 bg-base-100 shadow-sm hover:shadow-md transition cursor-pointer" onClick={onOpen}>
      <div className="card-body">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-bold">{formatTokyoDateTime(game.played_at_utc)}</div>
            <div className="text-sm opacity-70">{mtLabel(game.multiplier_type)}</div>
          </div>
          <button className="btn btn-sm btn-outline" type="button">
            Edit
          </button>
        </div>

        <div className="divider my-2" />

        <div className="grid grid-cols-2 gap-2 text-sm">
          {game.results
            .slice()
            .sort((a, b) => a.rank - b.rank)
            .map(r => {
              const name = playersById.get(r.player_id)?.name ?? `#${r.player_id}`;
              const pts = r.points ?? 0;
              const badge = r.rank === 1 ? "🥇" : r.rank === 2 ? "🥈" : r.rank === 3 ? "🥉" : "🤡";
              return (
                <div key={`${game.id}-${r.player_id}`} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>{badge}</span>
                    <span className="font-medium">{name}</span>
                  </div>
                  <span className="font-mono">{pts > 0 ? `+${pts}` : `${pts}`}</span>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}

