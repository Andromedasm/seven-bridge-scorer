import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createPlayer, deletePlayer, fetchPlayers, updatePlayer } from '../api/players';
import PlayerList from '../components/players/PlayerList';
import PlayerFormModal from '../components/players/PlayerFormModal';
import { Player } from '../types/player';

export default function PlayerManagementPage() {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ['players'], queryFn: () => fetchPlayers(false) });

  const [createOpen, setCreateOpen] = useState(false);
  const [edit, setEdit] = useState<Player | null>(null);

  const mCreate = useMutation({
    mutationFn: (name: string) => createPlayer(name),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['players'] });
      await qc.invalidateQueries({ queryKey: ['leaderboard'] });
    }
  });

  const mUpdate = useMutation({
    mutationFn: (p: { id: number; name: string }) => updatePlayer(p.id, { name: p.name }),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['players'] });
      await qc.invalidateQueries({ queryKey: ['leaderboard'] });
      await qc.invalidateQueries({ queryKey: ['rounds'] });
    }
  });

  const mDelete = useMutation({
    mutationFn: (id: number) => deletePlayer(id),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['players'] });
      await qc.invalidateQueries({ queryKey: ['leaderboard'] });
    }
  });

  const players = useMemo(() => q.data ?? [], [q.data]);

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Players</h1>
          <p className="text-slate-300 mt-1">Manage player names (soft delete).</p>
        </div>
        <button
          className="px-4 py-2 rounded-lg bg-slate-100 text-slate-950 font-semibold hover:bg-white"
          onClick={() => setCreateOpen(true)}
        >
          + Add
        </button>
      </div>

      {q.isLoading && <div className="text-slate-300">Loading...</div>}
      {q.error && <div className="text-rose-300">Failed: {String((q.error as any)?.message ?? q.error)}</div>}

      {!q.isLoading && !q.error && (
        <PlayerList
          players={players}
          onEdit={(p) => setEdit(p)}
          onDelete={(p) => {
            if (confirm(`Delete player "${p.name}"? (soft delete)`)) mDelete.mutate(p.id);
          }}
        />
      )}

      <PlayerFormModal
        open={createOpen}
        title="Add player"
        onClose={() => setCreateOpen(false)}
        onSubmit={async (name) => mCreate.mutateAsync(name)}
      />

      <PlayerFormModal
        open={!!edit}
        title="Edit player"
        initialName={edit?.name}
        onClose={() => setEdit(null)}
        onSubmit={async (name) => {
          if (!edit) return;
          await mUpdate.mutateAsync({ id: edit.id, name });
        }}
      />
    </div>
  );
}

