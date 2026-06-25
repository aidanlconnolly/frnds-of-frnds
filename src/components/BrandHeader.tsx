export function BrandHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-brand-100 bg-cream/90 px-5 pb-3 pt-5 backdrop-blur">
      <div className="flex items-baseline gap-2">
        <h1 className="text-2xl font-black tracking-tight text-brand-600">frnds of frnds</h1>
        <span className="text-base">💛</span>
      </div>
      <p className="text-[11px] font-bold uppercase tracking-widest text-stone-400">don't talk to strangers</p>
    </header>
  );
}
