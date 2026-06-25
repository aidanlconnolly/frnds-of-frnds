# frnds of frnds

A web demo clone of the iOS dating app **Frnds of Frnds** — "don't talk to strangers." Every
match is a friend of a friend: candidates only reach your feed through a mutual friend, you get one
match a day, and your friends can play matchmaker.

This is a **single-device demo** — no backend, no real accounts. The social graph (you → friends →
candidates) is baked into `src/data`, and your actions (likes, passes, matches, chats,
recommendations) persist in `localStorage`. React 18 + TypeScript + Vite + Tailwind v3.

## Run it

```bash
PATH=/opt/homebrew/bin:$PATH npm install
PATH=/opt/homebrew/bin:$PATH npm run dev      # http://localhost:5176
PATH=/opt/homebrew/bin:$PATH npm run build    # tsc -b && vite build
```

## What it demonstrates

- **Friends-of-friends feed** — every card shows which mutual friend(s) connect you ("Maya & Deon know Jordan").
- **One match a day** — a deterministic daily hero match; once you act, it locks until tomorrow.
- **Mock paywall** — "Get 6 More Matches · $2.99" unlocks extra matches (no real payment).
- **Matchmaker** — introduce two of your friends, or suggest a single onto your feed (with an anonymous option → "Recommended by a mutual friend").
- **Matches + chat** — liking someone opens a thread with scripted/echo replies.

## Structure

- `src/data/` — the baked social graph: `currentUser`, `friends` (connectors), `candidates` (each with `mutualVia`), `chatScripts`.
- `src/lib/` — `useApp` (state + actions over `localStorage`), `matching` (eligibility, ranking, daily pick), `daily` (per-day reset), `graph` (mutual-friend resolution), `chat`, `storage`.
- `src/components/` — screens: feed, candidate detail, connect/matchmaker, matches, chat, onboarding, profile.

> Tip: to re-trigger the daily match without waiting for tomorrow, edit `lastMatchDate` in the
> `frnds-of-frnds.v1` localStorage key (or hit **Reset demo** on the Profile tab).
