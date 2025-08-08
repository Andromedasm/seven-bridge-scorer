// src/components/features/player/DeletePlayerButton.tsx
'use client';

import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';

export function DeletePlayerButton({ id, deletePlayer }: { id: string; deletePlayer: (id: string) => Promise<any> }) {
  const handleClick = async () => {
    if (confirm('确定要删除该玩家吗？所有相关记录将被清除。')) {
      const result = await deletePlayer(id);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    }
  };

  return (
    <Button variant="destructive" size="sm" onClick={handleClick}>
      <Trash2 className="h-4 w-4" />
    </Button>
  );
}

