import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import type { Player } from "../../lib/types";
import { LoadingCard, ErrorCard, SectionTitle } from "../../components/ui";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Modal } from "../../components/ui/dialog";

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<number | null>(null);

  const [resetOpen, setResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);

  async function load() {
    try {
      setErr(null);
      const r = await api.players();
      setPlayers(r.players);
    } catch (e: any) {
      setErr(e.message ?? "Failed to load players");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function save(p: Player) {
    try {
      setSavingId(p.id);
      setErr(null);
      await api.updatePlayer(p.id, p.name);
      await load();
    } catch (e: any) {
      setErr(e.message ?? "Save failed");
    } finally {
      setSavingId(null);
    }
  }

  async function reset() {
    try {
      setResetting(true);
      setErr(null);
      await api.resetPlayers();
      setResetOpen(false);
      await load();
    } catch (e: any) {
      setErr(e.message ?? "Reset failed");
    } finally {
      setResetting(false);
    }
  }

  if (!players && !err) return <LoadingCard title="Loading players..." />;

  return (
    <div>
      <SectionTitle title="Players" subtitle="固定 4 人：改名不会影响历史对局。" />
      {err ? (
        <div className="mb-3">
          <ErrorCard message={err} onRetry={load} />
        </div>
      ) : null}

      <div className="space-y-3">
        {players?.map((p) => (
          <Card key={p.id}>
            <CardHeader>
              <CardTitle>Player #{p.id}</CardTitle>
              <CardDescription>Seat is fixed. Rename only.</CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                value={p.name}
                onChange={(e) => {
                  setPlayers((prev) => (prev ? prev.map((x) => (x.id === p.id ? { ...x, name: e.target.value } : x)) : prev));
                }}
              />
            </CardContent>
            <CardFooter>
              <Button onClick={() => save(p)} disabled={savingId === p.id}>
                {savingId === p.id ? "Saving..." : "Save"}
              </Button>
            </CardFooter>
          </Card>
        ))}

        <Card className="border-error/20">
          <CardHeader>
            <CardTitle>Danger zone</CardTitle>
            <CardDescription>Reset names back to defaults (Player 1~4). No history is deleted.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="danger" onClick={() => setResetOpen(true)}>
              Reset players
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Modal
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset 4 players?"
        description="This will only change names. Game history stays intact."
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setResetOpen(false)} disabled={resetting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={reset} disabled={resetting}>
            {resetting ? "Resetting..." : "Confirm reset"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}

