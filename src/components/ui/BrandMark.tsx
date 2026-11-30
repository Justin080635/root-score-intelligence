interface BrandMarkProps {
  className?: string;
}

/**
 * Geometric Root Score emblem:
 * - Root Forest (#174B3A) anchor tile
 * - Horizontal foundation bar ("Root": operational foundations)
 * - Three structured measurement columns converging into a Living Green (#347C65)
 *   and Citrus (#C6D65A) evidence node ("Score": structured assessment)
 */
export function BrandMark({ className = 'h-8 w-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="7" fill="#174B3A" />
      <path
        d="M7 23.5H25"
        stroke="#C6D65A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 23.5V16.5M16 23.5V12.5M22 23.5V18"
        stroke="#E9EFE8"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M10 16.5L16 12.5L22 9.5"
        stroke="#347C65"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="9.5" r="2.3" fill="#C6D65A" />
    </svg>
  );
}

interface BrandWordmarkProps {
  compact?: boolean;
  showSublabel?: boolean;
  tone?: 'dark' | 'light';
}

export function BrandWordmark({
  compact = false,
  showSublabel = true,
  tone = 'dark',
}: BrandWordmarkProps) {
  const titleColor = tone === 'light' ? 'text-white' : 'text-[#174B3A]';
  const subColor = tone === 'light' ? 'text-[#E9EFE8]/80' : 'text-[#4A5851]';

  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <BrandMark className={compact ? 'h-7 w-7 shrink-0' : 'h-8 w-8 shrink-0'} />
      <div className="min-w-0 leading-tight">
        <span className={`block truncate text-[15px] font-bold tracking-tight ${titleColor}`}>
          Root Score
        </span>
        {showSublabel ? (
          <span className={`block truncate text-[11px] font-medium tracking-wide ${subColor}`}>
            Intelligence
          </span>
        ) : null}
      </div>
    </div>
  );
}
