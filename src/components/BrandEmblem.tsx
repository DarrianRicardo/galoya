
interface BrandEmblemProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
  /** Show the "Gal Oya / Paddy Huts" wordmark to the right of the badge. */
  showName?: boolean;
}

/**
 * Round Gal Oya Paddy Huts badge. The source artwork is a square JPG with a
 * white background, so it is clipped to a circle and framed with a ring that
 * suits the surface it sits on (gold over the dark hero, forest green on white).
 */
export function BrandEmblem({ tone = 'light', compact = false, className, showName = false }: BrandEmblemProps) {
  const ring =
    tone === 'light'
      ? 'ring-2 ring-[#f0c778]/70 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.55)]'
      : 'ring-1 ring-[#20372f]/20 shadow-[0_6px_18px_-10px_rgba(32,55,47,0.55)]';
  const size =
    className ??
    (compact ? 'w-12 h-12' : 'w-14 h-14 sm:w-16 sm:h-16 md:w-[76px] md:h-[76px]');

  const badge = (
    <span
      className={`inline-block shrink-0 select-none rounded-full bg-white overflow-hidden transition-[width,height,box-shadow] duration-300 group-hover:scale-[1.03] ${ring} ${size}`}
    >
      <img
        src="/Logo.jpg"
        alt={showName ? "" : "Gal Oya Paddy Huts"}
        width={640}
        height={640}
        decoding="async"
        className="w-full h-full object-cover scale-[1.04]"
      />
    </span>
  );

  if (!showName) return badge;

  const nameColor = tone === 'light' ? 'text-white' : 'text-[#20372f]';
  const accentColor = tone === 'light' ? 'text-[#f0c778]' : 'text-[#b0843f]';
  const rule = tone === 'light' ? 'bg-[#f0c778]/60' : 'bg-[#b0843f]/50';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3.5 select-none">
      {badge}
      <span className="flex flex-col items-start leading-none text-left">
        <span
          className={`font-heading font-semibold tracking-[0.04em] uppercase whitespace-nowrap text-[19px] sm:text-[24px] md:text-[28px] transition-colors duration-300 ${nameColor}`}
        >
          Gal Oya
        </span>
        <span className="flex items-center gap-2 mt-1 sm:mt-1.5">
          <span aria-hidden="true" className={`h-px w-3 sm:w-5 ${rule}`} />
          <span
            className={`text-[9px] sm:text-[10.5px] md:text-[11.5px] font-medium tracking-[0.24em] sm:tracking-[0.3em] uppercase whitespace-nowrap transition-colors duration-300 ${accentColor}`}
          >
            Paddy Huts
          </span>
        </span>
      </span>
    </span>
  );
}

export function QuoteOrnament({ className = '' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 112 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 60C12 36 27 17 50 12L54 22C38 27 32 38 32 48H46V68H12V60ZM66 60C66 36 81 17 104 12L108 22C92 27 86 38 86 48H100V68H66V60Z"
        fill="currentColor"
      />
    </svg>
  );
}
