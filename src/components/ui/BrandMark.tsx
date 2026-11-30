interface BrandMarkProps {
  className?: string;
  tone?: 'dark' | 'light';
}

export const BRAND_LOGO_SRC = '/assets/aistudio/5794320781557830899_377ab9b8.jpg';

/**
 * Root Score geometric isometric emblem.
 */
export function BrandMark({
  className = 'h-8 w-8',
  tone = 'dark',
}: BrandMarkProps) {
  const frameClasses =
    tone === 'light'
      ? 'ring-1 ring-white/20 shadow-xs'
      : 'border border-[#174B3A]/15';

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#F5F2EA] ${frameClasses} ${className}`}
      aria-hidden="true"
    >
      <img
        src={BRAND_LOGO_SRC}
        alt=""
        className="h-full w-full scale-[1.35] object-cover"
      />
    </span>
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
      <BrandMark
        tone={tone}
        className={compact ? 'h-7 w-7 shrink-0' : 'h-8 w-8 shrink-0'}
      />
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
