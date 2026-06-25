import { useState } from "react";
import { FRIENDS } from "../data/friends";
import { CANDIDATES } from "../data/candidates";
import { ModalShell } from "./ModalShell";

const selectClass =
  "w-full rounded-xl border border-brand-100 bg-white px-3 py-2.5 text-sm font-semibold text-stone-700 outline-none focus:border-brand-300";

export function RecommendFlow({
  kind,
  onClose,
  onSubmitFriends,
  onSubmitSuggest,
}: {
  kind: "friend-to-friend" | "suggest-to-feed";
  onClose: () => void;
  onSubmitFriends: (a: string, b: string, anon: boolean, note?: string) => void;
  onSubmitSuggest: (candidateId: string, byFriendId: string, anon: boolean, note?: string) => void;
}) {
  const [friendA, setFriendA] = useState("");
  const [friendB, setFriendB] = useState("");
  const [candidateId, setCandidateId] = useState("");
  const [byFriendId, setByFriendId] = useState("");
  const [anon, setAnon] = useState(false);
  const [note, setNote] = useState("");

  const isFriends = kind === "friend-to-friend";
  const valid = isFriends
    ? Boolean(friendA && friendB && friendA !== friendB)
    : Boolean(candidateId && byFriendId);

  function submit() {
    if (!valid) return;
    const cleanNote = note.trim() || undefined;
    if (isFriends) onSubmitFriends(friendA, friendB, anon, cleanNote);
    else onSubmitSuggest(candidateId, byFriendId, anon, cleanNote);
  }

  return (
    <ModalShell onClose={onClose}>
      <h3 className="text-xl font-black text-stone-800">
        {isFriends ? "Introduce two friends 💘" : "Suggest someone ✨"}
      </h3>
      <p className="mt-1 text-sm text-stone-500">
        {isFriends
          ? "Pick two people in your circle you think would hit it off."
          : "Push a single onto your feed, as if a friend vouched for them."}
      </p>

      <div className="mt-4 space-y-3">
        {isFriends ? (
          <>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wide text-stone-400">Friend one</span>
              <select className={selectClass} value={friendA} onChange={(e) => setFriendA(e.target.value)}>
                <option value="">Choose a friend…</option>
                {FRIENDS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.avatar} {f.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wide text-stone-400">Friend two</span>
              <select className={selectClass} value={friendB} onChange={(e) => setFriendB(e.target.value)}>
                <option value="">Choose a friend…</option>
                {FRIENDS.filter((f) => f.id !== friendA).map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.avatar} {f.name}
                  </option>
                ))}
              </select>
            </label>
          </>
        ) : (
          <>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wide text-stone-400">Who to suggest</span>
              <select className={selectClass} value={candidateId} onChange={(e) => setCandidateId(e.target.value)}>
                <option value="">Choose someone…</option>
                {CANDIDATES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.avatar} {c.name}, {c.age}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wide text-stone-400">Recommended by</span>
              <select className={selectClass} value={byFriendId} onChange={(e) => setByFriendId(e.target.value)}>
                <option value="">Choose a friend…</option>
                {FRIENDS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.avatar} {f.name}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}

        <label className="block">
          <span className="text-xs font-bold uppercase tracking-wide text-stone-400">Note (optional)</span>
          <input
            className={selectClass}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="why they'd be great together…"
          />
        </label>

        <button
          onClick={() => setAnon((a) => !a)}
          className="flex w-full items-center justify-between rounded-xl bg-stone-50 px-3 py-2.5 text-left"
        >
          <span className="text-sm font-semibold text-stone-600">Recommend anonymously</span>
          <span
            className={`relative h-6 w-10 rounded-full transition ${anon ? "bg-brand-500" : "bg-stone-300"}`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${anon ? "left-[1.125rem]" : "left-0.5"}`}
            />
          </span>
        </button>
      </div>

      <button
        disabled={!valid}
        onClick={submit}
        className="mt-5 w-full rounded-full bg-brand-500 py-3 font-extrabold text-white transition enabled:hover:bg-brand-600 disabled:opacity-40"
      >
        {isFriends ? "Send intro" : "Add to my feed"}
      </button>
    </ModalShell>
  );
}
