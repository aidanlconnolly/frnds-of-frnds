import { useState } from "react";
import { FRIENDS } from "../data/friends";
import { Avatar } from "./Avatar";

const MIN_FRIENDS = 3;

export function Onboarding({
  invitedCount,
  onInvite,
  onDone,
}: {
  invitedCount: number;
  onInvite: () => void;
  onDone: () => void;
}) {
  const [step, setStep] = useState<0 | 1>(0);
  const [added, setAdded] = useState<Set<string>>(new Set());

  function addFriend(id: string) {
    if (added.has(id)) return;
    setAdded((prev) => new Set(prev).add(id));
    onInvite();
  }

  return (
    <div className="flex min-h-full items-center justify-center p-6">
      <div className="w-full max-w-md">
        {step === 0 ? (
          <div className="text-center">
            <div className="text-6xl">💛</div>
            <h1 className="mt-4 text-3xl font-black text-brand-600">frnds of frnds</h1>
            <p className="mt-2 text-lg font-extrabold text-stone-700">Don't talk to strangers.</p>
            <p className="mt-2 text-stone-500">
              Dating, the old-fashioned way — every match is a friend of a friend. No randoms, just
              your extended circle.
            </p>
            <button
              onClick={() => setStep(1)}
              className="mt-8 w-full rounded-full bg-brand-500 py-3.5 font-extrabold text-white transition hover:bg-brand-600"
            >
              Get started
            </button>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-black text-stone-800">Build your network</h2>
            <p className="mt-1 text-stone-500">
              Add a few friends — your matches come <em>through</em> them. (In the real app this pulls
              your contacts.)
            </p>
            <div className="mt-5 space-y-2">
              {FRIENDS.map((f) => {
                const on = added.has(f.id);
                return (
                  <button
                    key={f.id}
                    onClick={() => addFriend(f.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${
                      on ? "border-brand-300 bg-brand-50" : "border-brand-100 bg-white hover:border-brand-200"
                    }`}
                  >
                    <Avatar emoji={f.avatar} size="md" />
                    <div className="flex-1">
                      <div className="font-extrabold text-stone-800">{f.name}</div>
                      <div className="text-xs text-stone-500">{f.bio}</div>
                    </div>
                    <span className={`text-sm font-bold ${on ? "text-brand-600" : "text-stone-300"}`}>
                      {on ? "Added ✓" : "Add +"}
                    </span>
                  </button>
                );
              })}
            </div>
            <button
              disabled={invitedCount < MIN_FRIENDS}
              onClick={onDone}
              className="mt-6 w-full rounded-full bg-brand-500 py-3.5 font-extrabold text-white transition enabled:hover:bg-brand-600 disabled:opacity-40"
            >
              {invitedCount < MIN_FRIENDS
                ? `Add ${MIN_FRIENDS - invitedCount} more to continue`
                : "Enter frnds of frnds"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
