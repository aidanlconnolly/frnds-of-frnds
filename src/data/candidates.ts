import type { Candidate } from "../types";

/**
 * Singles in your extended network. Each is connected to you ONLY through
 * `mutualVia` (ids from FRIENDS) — that authored link is what makes the
 * "friend-of-a-friend" promise feel real on a single device.
 */
export const CANDIDATES: Candidate[] = [
  {
    id: "c-jordan", name: "Jordan", age: 28, gender: "woman", city: "Brooklyn", avatar: "👩🏻", job: "UX designer",
    photos: ["👩🏻", "🏔️", "🎨"],
    bio: "Ceramics on weekends, always chasing the best dumpling in the city.",
    interests: ["pottery", "hiking", "indie films", "ramen"],
    mutualVia: ["f-maya", "f-deon"],
  },
  {
    id: "c-sam", name: "Sam", age: 30, gender: "man", city: "Queens", avatar: "👨🏼", job: "music teacher",
    photos: ["👨🏼", "🎸", "🍜"],
    bio: "Play in a cover band, terrible at chess but relentlessly optimistic.",
    interests: ["jazz", "ramen", "cooking"],
    mutualVia: ["f-deon"],
  },
  {
    id: "c-amara", name: "Amara", age: 27, gender: "woman", city: "Brooklyn", avatar: "👩🏾", job: "photographer",
    photos: ["👩🏾", "📷", "☕"],
    bio: "Photographer fueled entirely by oat lattes and golden hour.",
    interests: ["coffee", "photography", "indie films", "travel"],
    mutualVia: ["f-priya", "f-maya"],
    likesYou: true,
  },
  {
    id: "c-eli", name: "Eli", age: 31, gender: "man", city: "Manhattan", avatar: "🧑🏻", job: "software engineer",
    photos: ["🧑🏻", "🧗", "🍳"],
    bio: "Weekend climber, weeknight over-ambitious home cook.",
    interests: ["climbing", "cooking", "coffee"],
    mutualVia: ["f-deon", "f-marcus"],
    likesYou: true,
  },
  {
    id: "c-nina", name: "Nina", age: 29, gender: "woman", city: "Brooklyn", avatar: "👩🏼", job: "product manager",
    photos: ["👩🏼", "🧘", "✈️"],
    bio: "Yoga, long flights, and even longer playlists.",
    interests: ["travel", "jazz", "coffee"],
    mutualVia: ["f-lena", "f-priya"],
    likesYou: true,
  },
  {
    id: "c-ravi", name: "Ravi", age: 32, gender: "man", city: "Queens", avatar: "🧑🏽", job: "data scientist",
    photos: ["🧑🏽", "♟️", "📚"],
    bio: "Chess hustler in the park, sci-fi paperback in bed.",
    interests: ["chess", "cooking", "travel"],
    mutualVia: ["f-theo"],
  },
  {
    id: "c-mia", name: "Mia", age: 26, gender: "woman", city: "Brooklyn", avatar: "👩", job: "muralist",
    photos: ["👩", "🎨", "🥞"],
    bio: "Muralist with a serious brunch problem (no notes).",
    interests: ["art", "pottery", "indie films"],
    mutualVia: ["f-aisha", "f-maya"],
  },
  {
    id: "c-leo", name: "Leo", age: 30, gender: "man", city: "Brooklyn", avatar: "🧔", job: "chef",
    photos: ["🧔", "🚴", "🍞"],
    bio: "Cycling, vinyl crates, and a sourdough starter named Carl.",
    interests: ["cycling", "cooking", "jazz"],
    mutualVia: ["f-noah", "f-marcus"],
    likesYou: true,
  },
  {
    id: "c-zoe", name: "Zoe", age: 28, gender: "nonbinary", city: "Manhattan", avatar: "🧑‍🦰", job: "architect",
    photos: ["🧑‍🦰", "🏔️", "📷"],
    bio: "Trail runs at dawn, film photos at dusk.",
    interests: ["hiking", "photography", "coffee"],
    mutualVia: ["f-priya"],
    likesYou: true,
  },
  {
    id: "c-hana", name: "Hana", age: 27, gender: "woman", city: "Queens", avatar: "👩🏻‍🦰", job: "physical therapist",
    photos: ["👩🏻‍🦰", "💃", "🍷"],
    bio: "Salsa on Tuesdays, natural wine the rest of the week.",
    interests: ["dancing", "travel", "cooking"],
    mutualVia: ["f-aisha", "f-lena"],
  },
  {
    id: "c-omar", name: "Omar", age: 33, gender: "man", city: "Brooklyn", avatar: "🧑🏾", job: "high-school teacher",
    photos: ["🧑🏾", "🏀", "🎙️"],
    bio: "Pickup ball and an embarrassing number of podcasts.",
    interests: ["basketball", "cooking", "jazz"],
    mutualVia: ["f-marcus"],
  },
  {
    id: "c-cleo", name: "Cleo", age: 29, gender: "woman", city: "Brooklyn", avatar: "👩🏿", job: "film editor",
    photos: ["👩🏿", "🍜", "🎬"],
    bio: "Ramen scholar and certified film snob (lovingly).",
    interests: ["ramen", "indie films", "coffee"],
    mutualVia: ["f-deon", "f-maya", "f-priya"],
  },
];
