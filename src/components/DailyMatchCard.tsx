import type { Candidate } from "../types";
import { FRIENDS } from "../data/friends";
import { connectionLabel } from "../lib/graph";
import { Avatar } from "./Avatar";

export function DailyMatchCard({
  match,
  canSee,
  onOpen,
  onBuyMore,
}: {
  match: Candidate | null;
  canSee: boolean;
  onOpen: () => void;
  onBuyMore: () => void;
}) {
  return (
    <section className="px-4 pt-4">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-brand-600 p-5 text-white shadow-card">
        <div className="mb-3 text-xs font-bold uppercase tracking-widest text-white/80">
          ☀️ Your match for today
        </div>
        {canSee && match ? (
          <>
            <div className="flex items-center gap-4">
              <Avatar emoji={match.avatar} size="lg" tone="glass" />
              <div>
                <div className="text-xl font-black">
                  {match.name}, {match.age}
                </div>
                <div className="text-sm text-white/85">{connectionLabel(match, FRIENDS)}</div>
              </div>
            </div>
            <button
              onClick={onOpen}
              className="mt-4 w-full rounded-full bg-white py-3 font-extrabold text-brand-600 transition hover:bg-brand-50"
            >
              Meet {match.name}
            </button>
          </>
        ) : !canSee ? (
          <>
            <p className="text-lg font-extrabold">You've met your match for today 💛</p>
            <p className="mt-1 text-sm text-white/85">
              One a day keeps it intentional. Come back tomorrow — or open a few more now.
            </p>
            <button
              onClick={onBuyMore}
              className="mt-4 w-full rounded-full bg-white/15 py-3 font-extrabold text-white ring-1 ring-white/40 transition hover:bg-white/25"
            >
              Get 6 more matches · $2.99
            </button>
          </>
        ) : (
          <p className="text-sm text-white/85">
            No new matches in your network right now — invite more friends to unlock tomorrow's.
          </p>
        )}
      </div>
    </section>
  );
}
