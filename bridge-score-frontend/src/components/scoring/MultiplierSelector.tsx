export default function MultiplierSelector(props: {
  value: 1 | 2 | 3;
  onChange: (v: 1 | 2 | 3) => void;
}) {
  const { value, onChange } = props;

  const opt = [
    { v: 1 as const, label: '普通 ×1' },
    { v: 2 as const, label: '地和 ×2' },
    { v: 3 as const, label: '天和 ×3' }
  ];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <div className="font-semibold mb-2">Multiplier</div>
      <div className="flex flex-col gap-2">
        {opt.map(o => (
          <label key={o.v} className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="multiplier"
              checked={value === o.v}
              onChange={() => onChange(o.v)}
            />
            <span className="text-slate-100">{o.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

