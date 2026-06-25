import type { AppState } from "../types";
import { FRIENDS } from "../data/friends";
import { CANDIDATES } from "../data/candidates";

export function ConnectTab({
  state,
  onRecommendFriends,
  onSuggestToFeed,
}: {
  state: AppState;
  onRecommendFriends: () => void;
  onSuggestToFeed: () => void;
}) {
  const recs = [...state.recommendations].reverse();

  return (
    <section className="px-4 py-4">
      <h2 className="text-lg font-black text-stone-800">Be a matchmaker</h2>
      <p className="mt-1 text-sm text-stone-500">
        The best intros come from friends. Play cupid for your circle.
      </p>

      <div className="mt-4 grid gap-3">
        <button
          onClick={onRecommendFriends}
          className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-white p-4 text-left shadow-card transition hover:border-brand-200"
        >
          <span className="text-3xl">💘</span>
          <div>
            <div className="font-extrabold text-stone-800">Introduce two friends</div>
            <div className="text-sm text-stone-500">
              Think two people in your circle would click? Set them up.
            </div>
          </div>
        </button>
        <button
          onClick={onSuggestToFeed}
          className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-white p-4 text-left shadow-card transition hover:border-brand-200"
        >
          <span className="text-3xl">✨</span>
          <div>
            <div className="font-extrabold text-stone-800">Suggest someone to your feed</div>
            <div className="text-sm text-stone-500">
              Recommend a single onto your feed (anonymously if you like).
            </div>
          </div>
        </button>
      </div>

      {recs.length > 0 && (
        <div className="mt-6">
          <div className="text-xs font-bold uppercase tracking-wide text-stone-400">Your intros</div>
          <div className="mt-2 space-y-2">
            {recs.map((r) => {
              let text: string;
              if (r.kind === "friend-to-friend") {
                const a = FRIENDS.find((f) => f.id === r.friendAId)?.name ?? "a friend";
                const b = FRIENDS.find((f) => f.id === r.friendBId)?.name ?? "a friend";
                text = `You introduced ${a} & ${b} — we let them know 💌`;
              } else {
                const c = CANDIDATES.find((x) => x.id === r.candidateId)?.name ?? "someone";
                const who = r.anonymous
                  ? "a mutual friend"
                  : FRIENDS.find((f) => f.id === r.byFriendId)?.name ?? "you";
                text = `Suggested ${c} to your feed — from ${who} ⭐`;
              }
              return (
                <div
                  key={r.id}
                  className="rounded-xl bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700"
                >
                  {text}
                  {r.note ? ` · “${r.note}”` : ""}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
