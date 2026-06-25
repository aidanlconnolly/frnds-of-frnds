import type { Candidate } from "../types";
import { MutualBadge } from "./MutualBadge";

export function CandidateCard({
  candidate,
  recommendation,
  onClick,
}: {
  candidate: Candidate;
  /** Present when a friend suggested this person onto your feed. byName=null → anonymous. */
  recommendation?: { byName: string | null };
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col gap-2 rounded-2xl border border-brand-100 bg-white p-2.5 text-left shadow-card transition hover:-translate-y-0.5 hover:border-brand-200"
    >
      <div className="relative grid aspect-square w-full place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-amber-100 text-6xl">
        {candidate.avatar}
        {candidate.likesYou && (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-brand-500 px-2 py-0.5 text-[10px] font-bold text-white shadow">
            💛 Likes you
          </span>
        )}
      </div>
      <div className="px-0.5">
        <div className="font-extrabold leading-tight text-stone-800">
          {candidate.name}, {candidate.age}
        </div>
        <div className="truncate text-xs text-stone-500">{candidate.job}</div>
      </div>
      <div className="px-0.5">
        <MutualBadge candidate={candidate} />
      </div>
      {recommendation && (
        <div className="px-0.5 text-[11px] font-bold text-amber-600">
          ⭐ Rec by {recommendation.byName ?? "a mutual friend"}
        </div>
      )}
    </button>
  );
}
