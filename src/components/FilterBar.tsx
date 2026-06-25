import type { Gender } from "../types";

const OPTIONS: { value: Gender; label: string }[] = [
  { value: "woman", label: "Women" },
  { value: "man", label: "Men" },
  { value: "nonbinary", label: "Nonbinary" },
];

export function FilterBar({
  genders,
  onToggle,
}: {
  genders: Gender[];
  onToggle: (g: Gender) => void;
}) {
  return (
    <div className="flex items-center gap-2 px-4 pt-2">
      <span className="text-xs font-bold uppercase tracking-wide text-stone-400">Show</span>
      <div className="flex gap-1.5">
        {OPTIONS.map((o) => {
          const on = genders.includes(o.value);
          return (
            <button
              key={o.value}
              onClick={() => onToggle(o.value)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                on
                  ? "bg-brand-500 text-white"
                  : "bg-white text-stone-400 ring-1 ring-brand-100 hover:ring-brand-200"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
