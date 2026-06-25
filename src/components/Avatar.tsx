const SIZES = {
  sm: "h-9 w-9 text-lg",
  md: "h-12 w-12 text-2xl",
  lg: "h-20 w-20 text-4xl",
  xl: "h-40 w-40 text-7xl",
} as const;

const TONES = {
  warm: "bg-gradient-to-br from-brand-100 to-amber-100",
  glass: "bg-white/20 ring-4 ring-white/30",
} as const;

export function Avatar({
  emoji,
  size = "md",
  tone = "warm",
  className = "",
}: {
  emoji: string;
  size?: keyof typeof SIZES;
  tone?: keyof typeof TONES;
  className?: string;
}) {
  return (
    <div className={`grid shrink-0 place-items-center rounded-full ${SIZES[size]} ${TONES[tone]} ${className}`} aria-hidden>
      <span>{emoji}</span>
    </div>
  );
}
