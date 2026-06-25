import type { Friend } from "../types";

/**
 * Your direct network — the connectors. These people are NOT in the dating
 * pool; they're how candidates reach your feed (every Candidate.mutualVia
 * points at ids in here).
 */
export const FRIENDS: Friend[] = [
  { id: "f-maya", name: "Maya", age: 29, avatar: "🧑🏽‍🦱", closeness: "best", city: "Brooklyn", bio: "your college roommate", interests: ["hiking", "pottery", "indie films"] },
  { id: "f-deon", name: "Deon", age: 31, avatar: "🧔🏾", closeness: "close", city: "Brooklyn", bio: "from your old startup", interests: ["climbing", "jazz", "ramen"] },
  { id: "f-priya", name: "Priya", age: 28, avatar: "👩🏽", closeness: "close", city: "Queens", bio: "your running buddy", interests: ["coffee", "running", "photography"] },
  { id: "f-marcus", name: "Marcus", age: 32, avatar: "🧑🏿", closeness: "friend", city: "Brooklyn", bio: "from the climbing gym", interests: ["basketball", "cooking", "podcasts"] },
  { id: "f-lena", name: "Lena", age: 30, avatar: "👩🏼", closeness: "close", city: "Manhattan", bio: "your travel partner-in-crime", interests: ["yoga", "travel", "wine"] },
  { id: "f-theo", name: "Theo", age: 33, avatar: "🧑🏻", closeness: "friend", city: "Queens", bio: "your old coworker", interests: ["chess", "sci-fi", "board games"] },
  { id: "f-aisha", name: "Aisha", age: 27, avatar: "🧕🏽", closeness: "best", city: "Brooklyn", bio: "your high-school best friend", interests: ["dancing", "brunch", "art"] },
  { id: "f-noah", name: "Noah", age: 30, avatar: "👨🏻", closeness: "friend", city: "Brooklyn", bio: "your downstairs neighbor", interests: ["cycling", "craft beer", "vinyl"] },
];
