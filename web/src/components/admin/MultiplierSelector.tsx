import type { MultiplierType } from "../../lib/types";

const options: { type: MultiplierType; label: string; hint: string }[] = [
  { type: "normal", label: "普通", hint: "×1" },
  { type: "chiho", label: "地和", hint: "×2" },
  { type: "tenho", label: "天和", hint: "×3" }
];

export function MultiplierSelector({
  value,
  onChange
}: {
  value: MultiplierType;
  onChange: (v: MultiplierType) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {options.map(o => (
        <button
          key={o.type}
          type="button"
          onClick={() => onChange(o.type)}
          className={`btn ${value === o.type ? "btn-primary" : "btn-outline"}`}
        >
          <div className="flex flex-col leading-tight">
            <span className="font-semibold">{o.label}</span>
            <span className="text-xs opacity-80">{o.hint}</span>
          </div>
        </button>
      ))}
    </div>
  );
}

