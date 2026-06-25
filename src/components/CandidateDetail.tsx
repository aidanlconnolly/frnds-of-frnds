import { useState } from "react";
import type { Candidate } from "../types";
import { CURRENT_USER } from "../data/currentUser";
import { FRIENDS } from "../data/friends";
import { connectionLabel, resolveMutuals, sharedInterests } from "../lib/graph";

export function CandidateDetail({
  candidate,
  onLike,
  onPass,
  onClose,
}: {
  candidate: Candidate;
  onLike: () => void;
  onPass: () => void;
  onClose: () => void;
}) {
  const [photo, setPhoto] = useState(0);
  const mutuals = resolveMutuals(candidate, FRIENDS);
  const shared = sharedInterests(candidate, CURRENT_USER);

  return (
    <div className="fixed inset-0 z-30 flex justify-center bg-cream">
      <div className="relative flex w-full max-w-md flex-col">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={onClose} className="text-2xl leading-none text-stone-400">
            ✕
          </button>
          <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Profile</span>
          <span className="w-6" />
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-28">
          <button
            onClick={() => setPhoto((p) => (p + 1) % candidate.photos.length)}
            className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-100 to-amber-100"
          >
            <span className="text-[120px]">{candidate.photos[photo]}</span>
            {candidate.likesYou && (
              <span className="absolute left-3 top-3 rounded-full bg-brand-500 px-3 py-1 text-xs font-bold text-white shadow">
                💛 Likes you
              </span>
            )}
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {candidate.photos.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full ${i === photo ? "w-6 bg-brand-500" : "w-1.5 bg-white/80"}`}
                />
              ))}
            </div>
          </button>

          <div className="mt-4">
            <h2 className="text-2xl font-black text-stone-800">
              {candidate.name}, {candidate.age}
            </h2>
            <p className="text-sm text-stone-500">
              {candidate.job} · {candidate.city}
            </p>
          </div>

          <div className="mt-4 rounded-2xl border border-brand-100 bg-white p-4">
            <div className="text-xs font-bold uppercase tracking-widest text-brand-500">
              How you're connected
            </div>
            <p className="mt-1 font-bold text-stone-700">{connectionLabel(candidate, FRIENDS)}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {mutuals.map((f) => (
                <span
                  key={f.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700"
                >
                  <span className="text-sm">{f.avatar}</span> {f.name}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-4 text-stone-700">{candidate.bio}</p>

          <div className="mt-4">
            <div className="text-xs font-bold uppercase tracking-widest text-stone-400">Interests</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {candidate.interests.map((i) => {
                const isShared = shared.includes(i);
                return (
                  <span
                    key={i}
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${isShared ? "bg-brand-500 text-white" : "bg-stone-100 text-stone-600"}`}
                  >
                    {i}
                    {isShared ? " ✓" : ""}
                  </span>
                );
              })}
            </div>
            {shared.length > 0 && (
              <p className="mt-2 text-xs font-semibold text-brand-600">
                You both like {shared.join(", ")}
              </p>
            )}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex gap-3 bg-gradient-to-t from-cream via-cream to-transparent p-4">
          <button
            onClick={onPass}
            className="flex-1 rounded-full border-2 border-stone-200 bg-white py-3 font-extrabold text-stone-500 transition hover:border-stone-300"
          >
            Pass
          </button>
          <button
            onClick={onLike}
            className="flex-[2] rounded-full bg-brand-500 py-3 font-extrabold text-white transition hover:bg-brand-600"
          >
            Like 💛
          </button>
        </div>
      </div>
    </div>
  );
}
