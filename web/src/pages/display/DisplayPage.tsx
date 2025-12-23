import { useEffect, useState } from "react";
import { api } from "../../lib/api";

function badge(rank: number) {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return "🤡";
}

function Panel({ title, data }: { title: string; data: any }) {
  return (
    <div className="card bg-base-100 shadow">
      <div className="card-body">
        <h2 className="card-title text-[clamp(18px,2.2vw,36px)]">{title}</h2>
        <div className="divider my-2" />
        <div className="space-y-3">
          {data?.items?.map((x: any) => (
            <div key={x.player.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-[clamp(22px,2.4vw,44px)] w-14 text-center">{badge(x.rank)}</div>
                <div className="text-[clamp(18px,2vw,40px)] font-semibold">{x.player.name}</div>
              </div>
              <div className="text-[clamp(18px,2vw,44px)] font-mono">
                {x.total_points > 0 ? `+${x.total_points}` : `${x.total_points}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DisplayPage() {
  const [today, setToday] = useState<any>(null);
  const [all, setAll] = useState<any>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  async function load() {
    try {
      setErrMsg(null);
      const [t, a] = await Promise.all([api.scoreboard("today"), api.scoreboard("all")]);
      setToday(t);
      setAll(a);
    } catch (e: any) {
      setErrMsg(e.message ?? "Load failed");
    }
  }

  useEffect(() => {
    void load();
    const id = setInterval(() => void load(), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-full bg-base-200">
      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center mb-6">
          <div className="text-[clamp(22px,3vw,56px)] font-bold">Seven Bridge Score</div>
          <div className="opacity-70 mt-2">
            {today?.tokyo_date ? `Tokyo: ${today.tokyo_date}` : ""}
          </div>
          {errMsg ? <div className="alert alert-error mt-4">{errMsg}</div> : null}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Panel title="今日（Tokyo Today）" data={today} />
          <Panel title="累计（All Time）" data={all} />
        </div>
      </div>
    </div>
  );
}

