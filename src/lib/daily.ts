import type { AppState } from "../types";

/** Local calendar-day key, e.g. "2026-06-22". */
export function todayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** True if today's free match hasn't been consumed yet. */
export function isNewDay(state: AppState): boolean {
  return state.lastMatchDate !== todayKey();
}

/** Can the user open a new daily match right now? */
export function canSeeMatch(state: AppState): boolean {
  return isNewDay(state) || state.bonusMatchesRemaining > 0;
}

/** How many matches the user can still open today (free + bonus). */
export function matchesLeftToday(state: AppState): number {
  return (isNewDay(state) ? 1 : 0) + state.bonusMatchesRemaining;
}
