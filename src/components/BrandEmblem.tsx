
interface BrandEmblemProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandEmblem({ tone = 'light', compact = false }: BrandEmblemProps) {
  const color = tone === 'light' ? 'text-white' : 'text-[#20372f]';
  const stroke = tone === 'light' ? '#FAF9F5' : '#20372F';

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 select-none ${color}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 44 44"
        fill="none"
        className={compact ? 'w-9 h-9 shrink-0' : 'w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 shrink-0'}
        aria-hidden="true"
      >
        <circle cx="22" cy="22" r="20.5" stroke={stroke} strokeOpacity="0.45" strokeWidth="1" />
        <path
          d="M22 14.5C24.5 14.5 26.5 16.5 26.5 19H17.5C17.5 16.5 19.5 14.5 22 14.5Z"
          stroke="#c89d54"
          strokeWidth="1.25"
        />
        <path
          d="M22 8.5V11M13 13.5L14.8 15.3M31 13.5L29.2 15.3M9.5 21.5H12.5M31.5 21.5H34.5"
          stroke="#c89d54"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M9 26.5C13.5 24 18 24 22 26.5C26 29 30.5 29 35 26.5"
          stroke={stroke}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M11 32C15 29.8 18.8 29.8 22 32C25.2 34.2 29 34.2 33 32"
          stroke={stroke}
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-none text-left">
        <span className="font-heading text-[18px] sm:text-2xl md:text-[28px] font-medium tracking-[0.04em] uppercase whitespace-nowrap">
          Gal Oya
        </span>
        {!compact && (
          <span className="text-[8px] sm:text-[10px] md:text-[11px] tracking-[0.2em] sm:tracking-[0.26em] uppercase opacity-75 mt-1 whitespace-nowrap">
            Paddy Huts
          </span>
        )}
      </div>
    </div>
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
