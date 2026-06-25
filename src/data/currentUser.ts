import type { Person } from "../types";

/** The "you" record. Shared interests with candidates are computed off this. */
export const CURRENT_USER: Person = {
  id: "me",
  name: "You",
  age: 29,
  avatar: "🙂",
  bio: "Brooklyn-based, perpetually planning the next trip. Here for the friend-of-a-friend energy.",
  interests: ["hiking", "pottery", "indie films", "ramen", "jazz", "coffee", "cooking", "travel"],
  city: "Brooklyn",
};
