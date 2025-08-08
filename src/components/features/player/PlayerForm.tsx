// src/components/features/player/PlayerForm.tsx
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? '添加中...' : '添加玩家'}</Button>;
}

export function PlayerForm({ createPlayer }: { createPlayer: (prevState: any, formData: FormData) => Promise<any> }) {
  const [state, formAction] = useFormState(createPlayer, { errors: {} });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.message) {
      toast.success(state.message);
      formRef.current?.reset();
    }
    if (state?.errors?._form) {
      toast.error(state.errors._form[0]);
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="flex gap-4">
      <div className="flex-grow">
        <Input name="name" placeholder="输入玩家姓名" />
        {state?.errors?.name && <p className="text-red-500 text-sm mt-1">{state.errors.name[0]}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}

