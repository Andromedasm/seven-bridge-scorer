import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../lib/api";
import type { Game, GameResult, MultiplierType, Player } from "../../lib/types";
import { ErrorCard, LoadingCard, SectionTitle } from "../../components/ui";
import { MultiplierSelector } from "../../components/admin/MultiplierSelector";
import { RankSelectForm, isValidFourResults } from "../../components/admin/RankSelectForm";
import { formatTokyoDateTime } from "../../lib/tz";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Modal } from "../../components/ui/dialog";

function normalizeResults(results: any[]): GameResult[] {
  return results.map((r) => ({ player_id: r.player_id, rank: r.rank })) as GameResult[];
}

export default function GameEditPage() {
  const { id } = useParams();
  const gameId = Number(id);
  const nav = useNavigate();

  const [players, setPlayers] = useState<Player[] | null>(null);
  const [game, setGame] = useState<Game | null>(null);
  const [multiplier, setMultiplier] = useState<MultiplierType>("normal");
  const [results, setResults] = useState<GameResult[] | null>(null);

  const [err, setErr] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    try {
      setErr(null);
      const [p, g] = await Promise.all([api.players(), api.getGame(gameId)]);
      setPlayers(p.players);
      setGame(g.game as Game);
      setMultiplier(g.game.multiplier_type);
      setResults(normalizeResults(g.game.results));
    } catch (e: any) {
      setErr(e.message ?? "Failed to load game");
    }
  }

  useEffect(() => {
    if (Number.isFinite(gameId)) void load();
  }, [gameId]);

  const canSave = useMemo(() => {
    if (!players || !game || !results) return false;
    return isValidFourResults(results) && !saving && !deleting;
  }, [players, game, results, saving, deleting]);

  async function save() {
    if (!results) return;
    try {
      setSaving(true);
      setErr(null);
      await api.updateGame(gameId, {
        multiplier_type: multiplier,
        results: results.map((r) => ({ player_id: r.player_id, rank: r.rank }))
      });
      await load();
    } catch (e: any) {
      setErr(e.message ?? "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function del() {
    try {
      setDeleting(true);
      setErr(null);
      await api.deleteGame(gameId);
      setDeleteOpen(false);
      nav("/admin/games");
    } catch (e: any) {
      setErr(e.message ?? "Delete failed");
    } finally {
      setDeleting(false);
    }
  }

  if ((!players || !game || !results) && !err) return <LoadingCard title="Loading game..." />;

  return (
    <div>
      <SectionTitle
        title={`Edit game #${gameId}`}
        subtitle={game ? `Tokyo: ${formatTokyoDateTime(game.played_at_utc)} · ${game.tokyo_date}` : undefined}
      />

      {err ? (
        <div className="mb-3">
          <ErrorCard message={err} onRetry={load} />
        </div>
      ) : null}

      <Card className="mb-4">
        <CardHeader>
          <CardTitle>Multiplier</CardTitle>
          <CardDescription>Update multiplier for this game.</CardDescription>
        </CardHeader>
        <CardContent>
          <MultiplierSelector value={multiplier} onChange={setMultiplier} />
        </CardContent>
      </Card>

      {players && results ? <RankSelectForm players={players} results={results} onChange={setResults} /> : null}

      <div className="mt-5 grid grid-cols-2 gap-2">
        <Button disabled={!canSave} onClick={save}>
          {saving ? "Saving..." : "Save"}
        </Button>
        <Button variant="outline" className="border-error/40 text-error hover:bg-error/10" onClick={() => setDeleteOpen(true)} disabled={saving}>
          Delete
        </Button>
      </div>

      <Modal
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete this game?"
        description="This action cannot be undone."
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleteOpen(false)} disabled={deleting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={del} disabled={deleting}>
            {deleting ? "Deleting..." : "Confirm delete"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}

