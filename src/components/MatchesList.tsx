import type { AppState } from "../types";
import { CANDIDATES } from "../data/candidates";
import { Avatar } from "./Avatar";

export function MatchesList({
  state,
  onOpen,
}: {
  state: AppState;
  onOpen: (candidateId: string) => void;
}) {
  if (state.matches.length === 0) {
    return (
      <section className="px-4 py-4">
        <h2 className="mb-3 text-lg font-black text-stone-800">Matches</h2>
        <div className="rounded-2xl border border-dashed border-brand-200 bg-white/60 p-8 text-center">
          <div className="text-4xl">💬</div>
          <p className="mt-2 font-bold text-stone-700">No matches yet</p>
          <p className="mt-1 text-sm text-stone-500">
            Like someone from your feed or today's match to start a conversation.
          </p>
        </div>
      </section>
    );
  }

  const ordered = [...state.matches].reverse(); // newest first
  return (
    <section className="px-4 py-4">
      <h2 className="mb-3 text-lg font-black text-stone-800">Matches</h2>
      <div className="space-y-2">
        {ordered.map((m) => {
          const c = CANDIDATES.find((x) => x.id === m.candidateId);
          if (!c) return null;
          const last = m.messages[m.messages.length - 1];
          return (
            <button
              key={m.candidateId}
              onClick={() => onOpen(m.candidateId)}
              className="flex w-full items-center gap-3 rounded-2xl border border-brand-100 bg-white p-3 text-left transition hover:border-brand-200"
            >
              <Avatar emoji={c.avatar} size="md" />
              <div className="min-w-0 flex-1">
                <div className="font-extrabold text-stone-800">{c.name}</div>
                <div className="truncate text-sm text-stone-500">
                  {last ? (last.from === "me" ? "You: " : "") + last.text : "Say hi 👋"}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
