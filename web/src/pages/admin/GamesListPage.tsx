import { useEffect, useMemo, useState } from "react";
import { api } from "../../lib/api";
import type { GamesListResponse, Player } from "../../lib/types";
import { ErrorCard, LoadingCard, SectionTitle } from "../../components/ui";
import { GameCard } from "../../components/games/GameCard";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";

export default function GamesListPage() {
  const nav = useNavigate();
  const [players, setPlayers] = useState<Player[] | null>(null);
  const [data, setData] = useState<GamesListResponse | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const limit = 20;

  async function init() {
    try {
      setErr(null);
      setLoading(true);
      const [p, g] = await Promise.all([api.players(), api.listGames(limit, 0)]);
      setPlayers(p.players);
      setData(g);
    } catch (e: any) {
      setErr(e.message ?? "Failed to load games");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void init();
  }, []);

  const playersById = useMemo(() => {
    const m = new Map<number, Player>();
    players?.forEach((p) => m.set(p.id, p));
    return m;
  }, [players]);

  async function loadMore() {
    if (!data) return;
    try {
      setLoading(true);
      const next = await api.listGames(limit, data.pagination.offset + limit);
      setData({
        items: [...data.items, ...next.items],
        pagination: next.pagination
      });
    } catch (e: any) {
      setErr(e.message ?? "Load more failed");
    } finally {
      setLoading(false);
    }
  }

  if (!data && !err) return <LoadingCard title="Loading games..." />;

  const canLoadMore = data ? data.items.length < data.pagination.total : false;

  return (
    <div>
      <SectionTitle title="History" subtitle="Click a game to edit multiplier/ranks or delete." />
      {err ? (
        <div className="mb-3">
          <ErrorCard message={err} onRetry={init} />
        </div>
      ) : null}

      <div className="space-y-3">
        {data?.items?.map((g) => (
          <GameCard key={g.id} game={g} playersById={playersById} onOpen={() => nav(`/admin/games/${g.id}`)} />
        ))}
      </div>

      <div className="mt-4">
        <Button variant="outline" className="w-full" disabled={!canLoadMore || loading} onClick={loadMore}>
          {canLoadMore ? (loading ? "Loading..." : "Load more") : "No more"}
        </Button>
      </div>
    </div>
  );
}

