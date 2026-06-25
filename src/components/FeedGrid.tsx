import type { AppState, Candidate, Gender } from "../types";
import { CANDIDATES } from "../data/candidates";
import { FRIENDS } from "../data/friends";
import { eligibleCandidates, rankFeed } from "../lib/matching";
import { CandidateCard } from "./CandidateCard";
import { FilterBar } from "./FilterBar";

export function FeedGrid({
  state,
  excludeId,
  onOpen,
  onToggleGender,
}: {
  state: AppState;
  excludeId?: string;
  onOpen: (c: Candidate) => void;
  onToggleGender: (g: Gender) => void;
}) {
  // Map of candidate -> who recommended them onto the feed (for the badge + ranking boost).
  const recMap = new Map<string, { byName: string | null }>();
  for (const r of state.recommendations) {
    if (r.kind === "suggest-to-feed" && r.candidateId) {
      const byName = r.anonymous ? null : FRIENDS.find((f) => f.id === r.byFriendId)?.name ?? null;
      recMap.set(r.candidateId, { byName });
    }
  }
  const recommendedIds = new Set(recMap.keys());

  const eligible = eligibleCandidates(CANDIDATES, state).filter((c) => c.id !== excludeId);
  const feed = rankFeed(eligible, recommendedIds);
  const likesYouCount = feed.filter((c) => c.likesYou).length;

  return (
    <section className="pb-4">
      <FilterBar genders={state.preferences.genders} onToggle={onToggleGender} />

      {likesYouCount > 0 && (
        <div className="mx-4 mt-3 rounded-2xl bg-brand-500 px-4 py-2.5 text-sm font-bold text-white">
          💛 {likesYouCount} {likesYouCount === 1 ? "person likes" : "people like"} you — like them back to
          match instantly
        </div>
      )}

      <div className="mb-3 mt-4 flex items-baseline justify-between px-4">
        <h2 className="text-lg font-black text-stone-800">Mutuals feed</h2>
        <span className="text-xs font-semibold text-stone-400">{feed.length} friends of friends</span>
      </div>

      <div className="px-4">
        {feed.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-brand-200 bg-white/60 p-8 text-center">
            <div className="text-4xl">🌱</div>
            <p className="mt-2 font-bold text-stone-700">No one matches right now</p>
            <p className="mt-1 text-sm text-stone-500">
              Try widening your preferences, inviting more friends, or asking a friend to recommend
              someone.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {feed.map((c) => (
              <CandidateCard
                key={c.id}
                candidate={c}
                recommendation={recMap.get(c.id)}
                onClick={() => onOpen(c)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
