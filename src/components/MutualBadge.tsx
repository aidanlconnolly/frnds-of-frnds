import type { Candidate } from "../types";
import { FRIENDS } from "../data/friends";
import { connectionPill, resolveMutuals } from "../lib/graph";

/** The trust signal: stacked mutual-friend avatars + a short connection label. */
export function MutualBadge({ candidate }: { candidate: Candidate }) {
  const mutuals = resolveMutuals(candidate, FRIENDS);
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2 py-1 text-[11px] font-bold text-brand-700">
      <span className="flex -space-x-1.5">
        {mutuals.slice(0, 3).map((f) => (
          <span
            key={f.id}
            className="grid h-4 w-4 place-items-center rounded-full bg-white text-[9px] ring-1 ring-brand-100"
          >
            {f.avatar}
          </span>
        ))}
      </span>
      {connectionPill(candidate, FRIENDS)}
    </div>
  );
}
