// ── People & social graph ─────────────────────────────────────────────
export type Gender = "woman" | "man" | "nonbinary";

export interface Person {
  id: string;
  name: string;
  age: number;
  avatar: string; // emoji — keeps the demo free of binary photo assets
  bio: string;
  interests: string[];
  city: string;
}

/** A direct friend of the current user — the *connectors*, never datable. */
export interface Friend extends Person {
  closeness: "best" | "close" | "friend";
}

/**
 * A single person who can surface in your feed. The whole product promise
 * lives in `mutualVia`: they are connected to you ONLY through these friends.
 * It is never empty — there are no strangers.
 */
export interface Candidate extends Person {
  gender: Gender;
  job: string;
  photos: string[]; // emoji "photos" for the carousel
  mutualVia: string[]; // Friend ids that connect you to this person
  likesYou?: boolean; // they've already liked you → liking back is an instant match
}

// ── User actions / decisions ──────────────────────────────────────────
export type Decision = "liked" | "passed";

/** Who you're open to seeing — your dating preferences. */
export interface Preferences {
  genders: Gender[];
}

export interface Message {
  id: string;
  from: "me" | "them";
  text: string;
  ts: string; // ISO timestamp
}

export interface MatchRecord {
  candidateId: string;
  matchedOn: string; // ISO date
  messages: Message[];
}

/** A matchmaker action taken on this device. */
export interface Recommendation {
  id: string;
  kind: "friend-to-friend" | "suggest-to-feed";
  // friend-to-friend: introduce two of YOUR friends to each other
  friendAId?: string;
  friendBId?: string;
  // suggest-to-feed: push a candidate onto your feed as "recommended"
  candidateId?: string;
  byFriendId?: string; // which friend "made" the rec (drives the badge)
  anonymous: boolean; // hides byFriendId -> "a mutual friend"
  note?: string;
  createdOn: string;
}

// ── Persisted app state (single localStorage blob) ────────────────────
export interface AppState {
  onboarded: boolean;
  preferences: Preferences;
  decisions: Record<string, Decision>; // candidateId -> liked/passed (seen history)
  matches: MatchRecord[];
  recommendations: Recommendation[];
  // Daily-match mechanic:
  lastMatchDate: string | null; // calendar-day key of last consumed daily match
  dailyMatchId: string | null; // the candidate chosen as "today's match"
  bonusMatchesRemaining: number; // from the mock IAP
  invitedCount: number; // "build your network" progress (cosmetic)
}

export type Tab = "feed" | "connect" | "matches" | "profile";
