// src/components/features/player/EditPlayerDialog.tsx
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Player } from '@prisma/client';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { updatePlayerName } from '@/lib/actions';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Pencil } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? '保存中...' : '保存'}</Button>;
}

export function EditPlayerDialog({ player }: { player: Player }) {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useFormState(updatePlayerName, { errors: {} });

  useEffect(() => {
    if (state?.success) {
      toast.success(state.message);
      setOpen(false); // Close dialog on success
    }
    if (state?.errors?._form) {
      toast.error(state.errors._form[0]);
    }
  }, [state]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm"><Pencil className="h-4 w-4" /></Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>编辑玩家姓名</DialogTitle>
          <DialogDescription>修改玩家的显示名称。</DialogDescription>
        </DialogHeader>
        <form action={formAction}>
          <input type="hidden" name="id" value={player.id} />
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">姓名</Label>
              <Input id="name" name="name" defaultValue={player.name} className="col-span-3" />
            </div>
            {state?.errors?.name && <p className="col-span-4 text-red-500 text-sm">{state.errors.name[0]}</p>}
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

