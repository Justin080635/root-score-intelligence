import type { ReactNode } from 'react';

interface PageHeaderProps {
  kicker?: string;
  title: string;
  description: string;
  metaItems?: string[];
  secondaryMeta?: string | null;
  actions?: ReactNode;
  visualSrc?: string;
  visualAlt?: string;
}

export function PageHeader({
  kicker,
  title,
  description,
  metaItems,
  secondaryMeta,
  actions,
  visualSrc,
  visualAlt,
}: PageHeaderProps) {
  return (
    <div className="rs-surface-glass relative overflow-hidden rounded-[22px] border px-5 py-5 sm:px-7 sm:py-6">
      {visualSrc ? (
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-72 overflow-hidden opacity-20 md:block"
          aria-hidden="true"
        >
          <img
            src={visualSrc}
            alt={visualAlt ?? ''}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover [mask-image:linear-gradient(to_left,black_35%,transparent_100%)]"
          />
        </div>
      ) : (
        <div
          className="rs-grid-texture pointer-events-none absolute inset-y-0 right-0 hidden w-80 opacity-45 [mask-image:linear-gradient(to_left,black_30%,transparent_100%)] md:block"
          aria-hidden="true"
        />
      )}

      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          {kicker ? (
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-4 rounded-full bg-[#347C65]" aria-hidden="true" />
              <p className="text-[13px] font-semibold text-[#347C65]">
                {kicker}
              </p>
            </div>
          ) : null}

          <h1 className="mt-2 text-[1.75rem] leading-[1.14] font-bold tracking-tight text-[#174B3A] [text-wrap:balance] sm:text-[2.1rem]">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#202B27] sm:text-[15px]">
            {description}
          </p>

          {metaItems && metaItems.length > 0 ? (
            <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#4A5851]">
              {metaItems.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  <span>{item}</span>
                  {idx < metaItems.length - 1 ? (
                    <span className="text-[#B9CDC4]" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          ) : null}

          {secondaryMeta ? (
            <p className="mt-1.5 font-[family-name:var(--font-mono)] text-xs text-[#4A5851] tabular-nums">
              {secondaryMeta}
            </p>
          ) : null}
        </div>

        {actions ? <div className="relative z-10 shrink-0">{actions}</div> : null}
      </div>
    </div>
  );
}
