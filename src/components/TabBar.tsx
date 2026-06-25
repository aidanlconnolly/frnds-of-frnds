import type { Tab } from "../types";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "feed", label: "Feed", icon: "✨" },
  { id: "connect", label: "Connect", icon: "🤝" },
  { id: "matches", label: "Matches", icon: "💬" },
  { id: "profile", label: "Profile", icon: "🙂" },
];

export function TabBar({
  active,
  onChange,
  matchCount,
}: {
  active: Tab;
  onChange: (t: Tab) => void;
  matchCount: number;
}) {
  return (
    <nav className="sticky bottom-0 z-10 grid grid-cols-4 border-t border-brand-100 bg-white/95 backdrop-blur">
      {TABS.map((t) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold ${on ? "text-brand-600" : "text-stone-400"}`}
          >
            <span className="text-lg">{t.icon}</span>
            {t.label}
            {t.id === "matches" && matchCount > 0 && (
              <span className="absolute right-7 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand-500 px-1 text-[9px] font-bold text-white">
                {matchCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
