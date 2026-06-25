import type { AppState, Candidate } from "../types";
import { mutualCount } from "./graph";
import { todayKey } from "./daily";

/**
 * Candidates still in play: match your gender preferences, not yet decided on,
 * not already matched, and reachable via a friend.
 */
export function eligibleCandidates(all: Candidate[], state: AppState): Candidate[] {
  const matched = new Set(state.matches.map((m) => m.candidateId));
  const genders = state.preferences.genders;
  return all.filter(
    (c) =>
      genders.includes(c.gender) &&
      !state.decisions[c.id] &&
      !matched.has(c.id) &&
      c.mutualVia.length > 0
  );
}

/** Recommended first, then people who already like you, then densest connections. */
export function rankFeed(cands: Candidate[], recommendedIds: Set<string>): Candidate[] {
  return [...cands].sort((a, b) => {
    const ra = recommendedIds.has(a.id) ? 1 : 0;
    const rb = recommendedIds.has(b.id) ? 1 : 0;
    if (rb !== ra) return rb - ra;
    const la = a.likesYou ? 1 : 0;
    const lb = b.likesYou ? 1 : 0;
    if (lb !== la) return lb - la;
    return mutualCount(b) - mutualCount(a);
  });
}

/** Stable string hash → non-negative int (for deterministic daily pick). */
function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/**
 * Today's match: deterministic per calendar day, so it's stable all day and
 * changes when the date rolls over. Returns null when the pool is exhausted.
 */
export function pickDailyMatch(state: AppState, all: Candidate[]): Candidate | null {
  const eligible = eligibleCandidates(all, state);
  if (eligible.length === 0) return null;
  const idx = hash(todayKey()) % eligible.length;
  return eligible[idx];
}
