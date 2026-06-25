import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Candidate, MatchRecord } from "../types";
import { FRIENDS } from "../data/friends";
import { connectionPill } from "../lib/graph";
import { Avatar } from "./Avatar";

export function ChatThread({
  candidate,
  match,
  onSend,
  onClose,
}: {
  candidate: Candidate;
  match: MatchRecord;
  onSend: (text: string) => void;
  onClose: () => void;
}) {
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [match.messages.length]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setText("");
  }

  return (
    <div className="fixed inset-0 z-30 flex justify-center bg-cream">
      <div className="flex w-full max-w-md flex-col">
        <div className="flex items-center gap-3 border-b border-brand-100 px-4 py-3">
          <button onClick={onClose} className="text-2xl leading-none text-stone-400">
            ‹
          </button>
          <Avatar emoji={candidate.avatar} size="sm" />
          <div>
            <div className="font-extrabold leading-tight text-stone-800">{candidate.name}</div>
            <div className="text-[11px] font-semibold text-brand-500">
              via {connectionPill(candidate, FRIENDS)}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto px-4 py-4">
          <div className="mx-auto mb-2 w-fit rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold text-brand-600">
            You matched with {candidate.name} 💛
          </div>
          {match.messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-sm ${
                  m.from === "me"
                    ? "rounded-br-sm bg-brand-500 text-white"
                    : "rounded-bl-sm bg-white text-stone-700 ring-1 ring-brand-100"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form onSubmit={submit} className="flex items-center gap-2 border-t border-brand-100 p-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Message ${candidate.name}…`}
            className="flex-1 rounded-full border border-brand-100 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-300"
          />
          <button
            type="submit"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-500 text-white transition hover:bg-brand-600"
          >
            ➤
          </button>
        </form>
      </div>
    </div>
  );
}
