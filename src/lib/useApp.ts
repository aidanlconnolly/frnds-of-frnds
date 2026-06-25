import { useCallback, useState } from "react";
import type { AppState, Decision, Gender, MatchRecord, Message } from "../types";
import { clearState, DEFAULT_STATE, loadState, saveState } from "./storage";
import { todayKey } from "./daily";
import { cannedReply } from "./chat";

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/** Append a message to a match thread (no-op if the match doesn't exist). */
function appendMessage(state: AppState, candidateId: string, msg: Message): AppState {
  return {
    ...state,
    matches: state.matches.map((m) =>
      m.candidateId === candidateId ? { ...m, messages: [...m.messages, msg] } : m
    ),
  };
}

/** Create a match (with an opening line from them) if one doesn't exist yet. */
function ensureMatch(state: AppState, candidateId: string): AppState {
  if (state.matches.some((m) => m.candidateId === candidateId)) return state;
  const opener: Message = {
    id: uid("msg"),
    from: "them",
    text: cannedReply(candidateId, 0, ""),
    ts: new Date().toISOString(),
  };
  const record: MatchRecord = {
    candidateId,
    matchedOn: new Date().toISOString(),
    messages: [opener],
  };
  return { ...state, matches: [...state.matches, record] };
}

export function useApp() {
  const [state, setState] = useState<AppState>(loadState);

  const update = useCallback((fn: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = fn(prev);
      saveState(next);
      return next;
    });
  }, []);

  const completeOnboarding = useCallback(() => update((s) => ({ ...s, onboarded: true })), [update]);

  const addInvite = useCallback(
    () => update((s) => ({ ...s, invitedCount: s.invitedCount + 1 })),
    [update]
  );

  /** Toggle a gender in/out of your dating preferences (never lets it go empty). */
  const toggleGenderPref = useCallback(
    (gender: Gender) =>
      update((s) => {
        const has = s.preferences.genders.includes(gender);
        const genders = has
          ? s.preferences.genders.filter((g) => g !== gender)
          : [...s.preferences.genders, gender];
        if (genders.length === 0) return s; // keep at least one
        return { ...s, preferences: { ...s.preferences, genders } };
      }),
    [update]
  );

  /** Like/pass a candidate from the feed grid. A "like" matches (they like back). */
  const decide = useCallback(
    (candidateId: string, decision: Decision) =>
      update((s) => {
        let next: AppState = { ...s, decisions: { ...s.decisions, [candidateId]: decision } };
        if (decision === "liked") next = ensureMatch(next, candidateId);
        return next;
      }),
    [update]
  );

  /** Decide on today's hero match — also burns the daily allowance. */
  const consumeDailyMatch = useCallback(
    (candidateId: string, decision: Decision) =>
      update((s) => {
        const wasNewDay = s.lastMatchDate !== todayKey();
        let next: AppState = {
          ...s,
          decisions: { ...s.decisions, [candidateId]: decision },
          lastMatchDate: todayKey(),
          dailyMatchId: candidateId,
          bonusMatchesRemaining: wasNewDay
            ? s.bonusMatchesRemaining
            : Math.max(0, s.bonusMatchesRemaining - 1),
        };
        if (decision === "liked") next = ensureMatch(next, candidateId);
        return next;
      }),
    [update]
  );

  /** Mock IAP — "Get 6 More Matches". */
  const buyMoreMatches = useCallback(
    () => update((s) => ({ ...s, bonusMatchesRemaining: s.bonusMatchesRemaining + 6 })),
    [update]
  );

  /** Matchmaker: introduce two of your friends to each other. */
  const recommendFriends = useCallback(
    (friendAId: string, friendBId: string, anonymous: boolean, note?: string) =>
      update((s) => ({
        ...s,
        recommendations: [
          ...s.recommendations,
          {
            id: uid("rec"),
            kind: "friend-to-friend",
            friendAId,
            friendBId,
            anonymous,
            note,
            createdOn: new Date().toISOString(),
          },
        ],
      })),
    [update]
  );

  /** Matchmaker: suggest a candidate onto the feed "from" a friend. */
  const suggestToFeed = useCallback(
    (candidateId: string, byFriendId: string, anonymous: boolean, note?: string) =>
      update((s) => {
        // If the candidate was previously passed, bring them back into the feed.
        const decisions = { ...s.decisions };
        delete decisions[candidateId];
        return {
          ...s,
          decisions,
          recommendations: [
            ...s.recommendations,
            {
              id: uid("rec"),
              kind: "suggest-to-feed",
              candidateId,
              byFriendId,
              anonymous,
              note,
              createdOn: new Date().toISOString(),
            },
          ],
        };
      }),
    [update]
  );

  /** Send a message in a match thread. */
  const sendMessage = useCallback(
    (candidateId: string, text: string) =>
      update((s) =>
        appendMessage(s, candidateId, {
          id: uid("msg"),
          from: "me",
          text,
          ts: new Date().toISOString(),
        })
      ),
    [update]
  );

  /** Their canned reply (call shortly after sendMessage for a natural beat). */
  const pushReply = useCallback(
    (candidateId: string, userText: string) =>
      update((s) => {
        const match = s.matches.find((m) => m.candidateId === candidateId);
        const replyIndex = match ? match.messages.filter((m) => m.from === "them").length : 0;
        return appendMessage(s, candidateId, {
          id: uid("msg"),
          from: "them",
          text: cannedReply(candidateId, replyIndex, userText),
          ts: new Date().toISOString(),
        });
      }),
    [update]
  );

  /** Wipe everything and return to onboarding (handy for re-demoing). */
  const resetDemo = useCallback(() => {
    clearState();
    setState({ ...DEFAULT_STATE });
  }, []);

  return {
    state,
    completeOnboarding,
    addInvite,
    toggleGenderPref,
    decide,
    consumeDailyMatch,
    buyMoreMatches,
    recommendFriends,
    suggestToFeed,
    sendMessage,
    pushReply,
    resetDemo,
  };
}

export type AppApi = ReturnType<typeof useApp>;
