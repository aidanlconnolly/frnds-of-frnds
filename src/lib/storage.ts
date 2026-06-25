import type { AppState } from "../types";

const KEY = "frnds-of-frnds.v1";

export const DEFAULT_STATE: AppState = {
  onboarded: false,
  preferences: { genders: ["woman", "man", "nonbinary"] },
  decisions: {},
  matches: [],
  recommendations: [],
  lastMatchDate: null,
  dailyMatchId: null,
  bonusMatchesRemaining: 0,
  invitedCount: 0,
};

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_STATE };
    // Merge over defaults so older/partial saves never crash the app.
    return { ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<AppState>) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage full / unavailable — ignore in a demo
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
