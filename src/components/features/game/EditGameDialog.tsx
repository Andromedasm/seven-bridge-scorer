// src/components/features/game/EditGameDialog.tsx
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { updateGameRanks } from '@/lib/actions';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Pencil } from 'lucide-react';

type GameWithResults = Awaited<ReturnType<typeof import('@/lib/actions').getGameHistory>>[0];

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? '保存中...' : '保存'}</Button>;
}

const ranks = [
  { rank: 1, label: '第一名' },
  { rank: 2, label: '第二名' },
  { rank: 3, label: '第三名' },
  { rank: 4, label: '第四名' },
];

export function EditGameDialog({ game }: { game: GameWithResults }) {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useFormState(updateGameRanks, { errors: {} });

  const playersInGame = game.results.map(r => r.player);

  useEffect(() => {
    if (state?.success) {
      toast.success(state.message);
      setOpen(false);
    }
    if (state?.errors?._form) {
      toast.error(state.errors._form[0]);
    }
  }, [state]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Pencil className="h-4 w-4 mr-2" /> 编辑
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>编辑对局排名</DialogTitle>
          <DialogDescription>
            于 {new Date(game.createdAt).toLocaleString()} 的对局
          </DialogDescription>
        </DialogHeader>
        <form action={formAction}>
          <input type="hidden" name="gameId" value={game.id} />
          <div className="space-y-4 py-4">
            {ranks.map(({ rank, label }) => {
              const currentPlayerId = game.results.find(r => r.rank === rank)?.playerId;
              return (
                <div key={rank} className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor={`player${rank}`} className="text-right">{label}</Label>
                  <div className="col-span-3">
                    <Select name={`player${rank}`} defaultValue={currentPlayerId} required>
                      <SelectTrigger>
                        <SelectValue placeholder="选择玩家" />
                      </SelectTrigger>
                      <SelectContent>
                        {playersInGame.map(player => (
                          <SelectItem key={player.id} value={player.id}>{player.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              );
            })}
            {state?.errors?._form && <p className="col-span-4 text-red-500 text-sm">{state.errors._form[0]}</p>}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">取消</Button>
            </DialogClose>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

