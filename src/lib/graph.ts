import type { Candidate, Friend, Person } from "../types";

/** Resolve a candidate's mutual-friend ids to the actual Friend records. */
export function resolveMutuals(candidate: Candidate, friends: Friend[]): Friend[] {
  return candidate.mutualVia
    .map((id) => friends.find((f) => f.id === id))
    .filter((f): f is Friend => Boolean(f));
}

export function mutualCount(candidate: Candidate): number {
  return candidate.mutualVia.length;
}

/** The trust line shown on every card, e.g. "Maya & Deon know Jordan". */
export function connectionLabel(candidate: Candidate, friends: Friend[]): string {
  const m = resolveMutuals(candidate, friends);
  const name = candidate.name;
  if (m.length === 0) return `in your extended network`;
  if (m.length === 1) return `${m[0].name} knows ${name}`;
  if (m.length === 2) return `${m[0].name} & ${m[1].name} know ${name}`;
  const extra = m.length - 2;
  return `${m[0].name}, ${m[1].name} & ${extra} other friend${extra > 1 ? "s" : ""} know ${name}`;
}

/** Short connection pill, e.g. "Maya +2". */
export function connectionPill(candidate: Candidate, friends: Friend[]): string {
  const m = resolveMutuals(candidate, friends);
  if (m.length === 0) return "in your network";
  if (m.length === 1) return `${m[0].name}`;
  return `${m[0].name} +${m.length - 1}`;
}

/** Interests the candidate shares with the user (intersection). */
export function sharedInterests(person: Person, user: Person): string[] {
  return person.interests.filter((i) => user.interests.includes(i));
}
