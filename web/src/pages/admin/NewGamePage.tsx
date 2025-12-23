import { useEffect, useMemo, useState } from "react";
import { api } from "../../lib/api";
import type { GameResult, MultiplierType, Player } from "../../lib/types";
import { ErrorCard, LoadingCard, SectionTitle } from "../../components/ui";
import { MultiplierSelector } from "../../components/admin/MultiplierSelector";
import { RankSelectForm, isValidFourResults } from "../../components/admin/RankSelectForm";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

function defaultResults(players: Player[]): GameResult[] {
  const ids = players.map((p) => p.id);
  return [
    { rank: 1, player_id: ids[0] as number },
    { rank: 2, player_id: ids[1] as number },
    { rank: 3, player_id: ids[2] as number },
    { rank: 4, player_id: ids[3] as number }
  ] as GameResult[];
}

export default function NewGamePage() {
  const nav = useNavigate();
  const [players, setPlayers] = useState<Player[] | null>(null);
  const [multiplier, setMultiplier] = useState<MultiplierType>("normal");
  const [results, setResults] = useState<GameResult[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function loadPlayers() {
    try {
      setErr(null);
      const r = await api.players();
      setPlayers(r.players);
      setResults(defaultResults(r.players));
    } catch (e: any) {
      setErr(e.message ?? "Failed to load players");
    }
  }

  useEffect(() => {
    void loadPlayers();
  }, []);

  const canSubmit = useMemo(() => {
    if (!players || !results) return false;
    return isValidFourResults(results) && !submitting;
  }, [players, results, submitting]);

  async function submit() {
    if (!players || !results) return;
    try {
      setSubmitting(true);
      setErr(null);
      const payload = {
        multiplier_type: multiplier,
        results: results.map((r) => ({ player_id: r.player_id, rank: r.rank }))
      };
      const r = await api.createGame(payload);
      nav(`/admin/games/${r.game_id}`);
    } catch (e: any) {
      setErr(e.message ?? "Submit failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (!players && !err) return <LoadingCard title="Loading..." />;

  return (
    <div>
      <SectionTitle title="New game" subtitle="Pick unique players for ranks 1~4, then submit." />
      {err ? (
        <div className="mb-3">
          <ErrorCard message={err} onRetry={loadPlayers} />
        </div>
      ) : null}

      <Card className="mb-4">
        <CardHeader>
          <CardTitle>Multiplier</CardTitle>
          <CardDescription>Normal / Chiho / Tenho</CardDescription>
        </CardHeader>
        <CardContent>
          <MultiplierSelector value={multiplier} onChange={setMultiplier} />
        </CardContent>
      </Card>

      {players && results ? <RankSelectForm players={players} results={results} onChange={setResults} /> : null}

      <div className="mt-5 flex gap-2">
        <Button className="flex-1" disabled={!canSubmit} onClick={submit}>
          {submitting ? "Submitting..." : "Submit"}
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setResults(players ? defaultResults(players) : null);
            setMultiplier("normal");
          }}
        >
          Reset
        </Button>
      </div>
    </div>
  );
}

