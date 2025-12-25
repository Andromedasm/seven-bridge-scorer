import { useEffect, useState } from 'react';

export default function PlayerFormModal(props: {
  open: boolean;
  title: string;
  initialName?: string;
  onClose: () => void;
  onSubmit: (name: string) => Promise<void> | void;
}) {
  const { open, title, initialName, onClose, onSubmit } = props;
  const [name, setName] = useState(initialName ?? '');

  useEffect(() => setName(initialName ?? ''), [initialName, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-950 p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="text-lg font-semibold">{title}</div>
          <button className="px-2 py-1 rounded hover:bg-slate-900" onClick={onClose}>✕</button>
        </div>

        <div className="mt-4 space-y-2">
          <label className="text-sm text-slate-300">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 outline-none focus:border-slate-600"
            placeholder="Player name"
          />
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button className="px-4 py-2 rounded-lg border border-slate-800 hover:bg-slate-900/40" onClick={onClose}>
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-black font-semibold"
            onClick={async () => {
              await onSubmit(name);
              onClose();
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

