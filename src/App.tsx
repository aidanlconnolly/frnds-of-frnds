import { useState } from "react";
import type { Candidate, Tab } from "./types";
import { CANDIDATES } from "./data/candidates";
import { useApp } from "./lib/useApp";
import { canSeeMatch } from "./lib/daily";
import { pickDailyMatch } from "./lib/matching";

import { BrandHeader } from "./components/BrandHeader";
import { TabBar } from "./components/TabBar";
import { Onboarding } from "./components/Onboarding";
import { DailyMatchCard } from "./components/DailyMatchCard";
import { FeedGrid } from "./components/FeedGrid";
import { CandidateDetail } from "./components/CandidateDetail";
import { ConnectTab } from "./components/ConnectTab";
import { RecommendFlow } from "./components/RecommendFlow";
import { MatchesList } from "./components/MatchesList";
import { ChatThread } from "./components/ChatThread";
import { PaywallSheet } from "./components/PaywallSheet";
import { ProfileTab } from "./components/ProfileTab";
import { Toast } from "./components/Toast";

type DetailState = { candidate: Candidate; mode: "feed" | "daily" };

export default function App() {
  const api = useApp();
  const { state } = api;

  const [tab, setTab] = useState<Tab>("feed");
  const [detail, setDetail] = useState<DetailState | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [flow, setFlow] = useState<"friend-to-friend" | "suggest-to-feed" | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function flash(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  }

  if (!state.onboarded) {
    return (
      <Onboarding
        invitedCount={state.invitedCount}
        onInvite={api.addInvite}
        onDone={api.completeOnboarding}
      />
    );
  }

  const canSee = canSeeMatch(state);
  const dailyMatch = canSee ? pickDailyMatch(state, CANDIDATES) : null;

  function like(c: Candidate, mode: "feed" | "daily") {
    if (mode === "daily") api.consumeDailyMatch(c.id, "liked");
    else api.decide(c.id, "liked");
    setDetail(null);
    flash(`It's a match with ${c.name}! 💛`);
  }

  function pass(c: Candidate, mode: "feed" | "daily") {
    if (mode === "daily") api.consumeDailyMatch(c.id, "passed");
    else api.decide(c.id, "passed");
    setDetail(null);
  }

  function sendInChat(candidateId: string, text: string) {
    api.sendMessage(candidateId, text);
    window.setTimeout(() => api.pushReply(candidateId, text), 800);
  }

  const chatMatch = chatId ? state.matches.find((m) => m.candidateId === chatId) ?? null : null;
  const chatCandidate = chatId ? CANDIDATES.find((c) => c.id === chatId) ?? null : null;

  return (
    <div className="flex min-h-full justify-center">
      <div className="flex min-h-screen w-full max-w-md flex-col bg-cream">
        <BrandHeader />
        <main className="flex-1 overflow-y-auto pb-4">
          {tab === "feed" && (
            <>
              <DailyMatchCard
                match={dailyMatch}
                canSee={canSee}
                onOpen={() => dailyMatch && setDetail({ candidate: dailyMatch, mode: "daily" })}
                onBuyMore={() => setShowPaywall(true)}
              />
              <FeedGrid
                state={state}
                excludeId={dailyMatch?.id}
                onOpen={(c) => setDetail({ candidate: c, mode: "feed" })}
                onToggleGender={api.toggleGenderPref}
              />
            </>
          )}
          {tab === "connect" && (
            <ConnectTab
              state={state}
              onRecommendFriends={() => setFlow("friend-to-friend")}
              onSuggestToFeed={() => setFlow("suggest-to-feed")}
            />
          )}
          {tab === "matches" && <MatchesList state={state} onOpen={setChatId} />}
          {tab === "profile" && (
            <ProfileTab
              state={state}
              onReset={() => {
                api.resetDemo();
                setTab("feed");
              }}
            />
          )}
        </main>
        <TabBar active={tab} onChange={setTab} matchCount={state.matches.length} />
      </div>

      {detail && (
        <CandidateDetail
          candidate={detail.candidate}
          onLike={() => like(detail.candidate, detail.mode)}
          onPass={() => pass(detail.candidate, detail.mode)}
          onClose={() => setDetail(null)}
        />
      )}

      {chatId && chatMatch && chatCandidate && (
        <ChatThread
          candidate={chatCandidate}
          match={chatMatch}
          onSend={(t) => sendInChat(chatId, t)}
          onClose={() => setChatId(null)}
        />
      )}

      {showPaywall && (
        <PaywallSheet
          onConfirm={() => {
            api.buyMoreMatches();
            setShowPaywall(false);
            flash("6 matches unlocked 💛");
          }}
          onClose={() => setShowPaywall(false)}
        />
      )}

      {flow && (
        <RecommendFlow
          kind={flow}
          onClose={() => setFlow(null)}
          onSubmitFriends={(a, b, anon, note) => {
            api.recommendFriends(a, b, anon, note);
            setFlow(null);
            flash("Intro sent 💌");
          }}
          onSubmitSuggest={(cid, by, anon, note) => {
            api.suggestToFeed(cid, by, anon, note);
            setFlow(null);
            setTab("feed");
            flash("Added to your feed ⭐");
          }}
        />
      )}

      {toast && <Toast message={toast} />}
    </div>
  );
}
