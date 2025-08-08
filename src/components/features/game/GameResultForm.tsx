// src/components/features/game/GameResultForm.tsx
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Player } from '@prisma/client';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useEffect } from 'react'; // 【修改】: 移除 useRef
import { toast } from 'sonner';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" className="w-full mt-4" size="lg" disabled={pending}>{pending ? '提交中...' : '提交结果'}</Button>;
}

const ranks = [
  { rank: 1, label: '第一名 (+3分)' },
  { rank: 2, label: '第二名 (+1分)' },
  { rank: 3, label: '第三名 (-1分)' },
  { rank: 4, label: '第四名 (-3分)' },
];

// 【修改】: 更新 props 定义，增加 onSuccess
interface GameResultFormProps {
  players: Player[];
  recordGameResult: (prevState: any, formData: FormData) => Promise<any>;
  onSuccess: () => void;
}

export function GameResultForm({ players, recordGameResult, onSuccess }: GameResultFormProps) {
  const [state, formAction] = useFormState(recordGameResult, { errors: {} });

  // 【修改】: 增强 useEffect 以调用 onSuccess 回调
  useEffect(() => {
    if (state?.errors?._form) {
      toast.error(state.errors._form[0]);
    }
    if (state?.success) {
      toast.success(state.message);
      onSuccess(); // 调用父组件传递的回调函数
    }
  }, [state, onSuccess]);

  return (
    // 【修改】: 移除 ref
    <form action={formAction} className="space-y-8">
      {/* Player Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ranks.map(({ rank, label }) => (
          <div key={rank} className="space-y-2">
            <Label htmlFor={`player${rank}`} className="font-semibold">{label}</Label>
            <Select name={`player${rank}`} required>
              <SelectTrigger id={`player${rank}`}>
                <SelectValue placeholder="选择玩家" />
              </SelectTrigger>
              <SelectContent>
                {players.map(player => (
                  <SelectItem key={player.id} value={player.id}>{player.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>

      {/* Multiplier Selection */}
      <div className="space-y-3">
        <Label className="font-semibold">倍率</Label>
        <RadioGroup name="multiplier" defaultValue="1" className="flex items-center gap-6">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="1" id="m1" />
            <Label htmlFor="m1">普通 (x1)</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="2" id="m2" />
            <Label htmlFor="m2" className="text-blue-500 font-semibold">地和 (x2)</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="3" id="m3" />
            <Label htmlFor="m3" className="text-red-500 font-semibold">天和 (x3)</Label>
          </div>
        </RadioGroup>
      </div>

      {state?.errors?._form && <p className="text-red-500 text-sm text-center">{state.errors._form[0]}</p>}

      <SubmitButton />
    </form>
  );
}

