interface LoadingStateProps {
  rows?: number;
  label?: string;
}

export function LoadingState({
  rows = 3,
  label = 'Loading workspace records',
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="space-y-3"
    >
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="flex items-center justify-between gap-4 rounded-lg border border-[#DDE3DD] bg-white px-4 py-3.5"
        >
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-3.5 w-44 rounded bg-[#E9EFE8]" />
            <div className="h-3 w-72 max-w-full rounded bg-[#F7F6F0]" />
          </div>
          <div className="h-5 w-24 shrink-0 rounded bg-[#E9EFE8]" />
        </div>
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}
