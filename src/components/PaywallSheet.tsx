import { ModalShell } from "./ModalShell";

export function PaywallSheet({ onConfirm, onClose }: { onConfirm: () => void; onClose: () => void }) {
  return (
    <ModalShell onClose={onClose}>
      <div className="text-center">
        <div className="text-4xl">💛</div>
        <h3 className="mt-2 text-xl font-black text-stone-800">Get 6 more matches</h3>
        <p className="mt-1 text-sm text-stone-500">
          Want to keep going today? Unlock six more friend-of-a-friend matches.
        </p>
        <div className="my-4 rounded-2xl bg-brand-50 p-4">
          <div className="text-3xl font-black text-brand-600">$2.99</div>
          <div className="text-xs font-semibold text-stone-400">6 matches · one-time</div>
        </div>
        <button
          onClick={onConfirm}
          className="w-full rounded-full bg-brand-500 py-3 font-extrabold text-white transition hover:bg-brand-600"
        >
          Unlock 6 matches
        </button>
        <button onClick={onClose} className="mt-2 w-full rounded-full py-2 text-sm font-bold text-stone-400">
          Maybe later
        </button>
        <p className="mt-2 text-[10px] text-stone-300">Demo only — no real payment is processed.</p>
      </div>
    </ModalShell>
  );
}
