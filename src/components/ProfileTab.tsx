import type { AppState } from "../types";
import { CURRENT_USER } from "../data/currentUser";
import { Avatar } from "./Avatar";

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-brand-100 bg-white py-3">
      <div className="text-2xl font-black text-brand-600">{value}</div>
      <div className="text-[11px] font-bold uppercase tracking-wide text-stone-400">{label}</div>
    </div>
  );
}

export function ProfileTab({ state, onReset }: { state: AppState; onReset: () => void }) {
  const liked = Object.values(state.decisions).filter((d) => d === "liked").length;
  const passed = Object.values(state.decisions).filter((d) => d === "passed").length;

  return (
    <section className="px-4 py-4">
      <div className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-card">
        <Avatar emoji={CURRENT_USER.avatar} size="lg" />
        <div>
          <div className="text-xl font-black text-stone-800">{CURRENT_USER.name}</div>
          <div className="text-sm text-stone-500">
            {CURRENT_USER.city} · {CURRENT_USER.age}
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-stone-600">{CURRENT_USER.bio}</p>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <Stat label="Friends" value={state.invitedCount} />
        <Stat label="Matches" value={state.matches.length} />
        <Stat label="Liked" value={liked} />
      </div>

      <div className="mt-6 rounded-2xl bg-brand-50 p-4 text-sm">
        <div className="font-extrabold text-brand-800">Why frnds of frnds?</div>
        <p className="mt-1 text-brand-700">
          Every match is a friend of a friend — so there's always someone who can vouch. You get one
          match a day to keep it intentional, and your friends can play matchmaker.
        </p>
      </div>

      <button
        onClick={onReset}
        className="mt-6 w-full rounded-full border-2 border-stone-200 py-3 text-sm font-bold text-stone-500 transition hover:border-stone-300"
      >
        Reset demo
      </button>
      <p className="mt-2 text-center text-[10px] text-stone-300">
        Web demo · {passed} passed · data stored locally on this device
      </p>
    </section>
  );
}
