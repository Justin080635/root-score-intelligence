import type { ReactNode } from 'react';

interface PageHeaderProps {
  kicker?: string;
  title: string;
  description: string;
  metaItems?: string[];
  secondaryMeta?: string | null;
  actions?: ReactNode;
}

export function PageHeader({
  kicker,
  title,
  description,
  metaItems,
  secondaryMeta,
  actions,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-5 border-b border-[#DDE3DD] pb-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        {kicker ? (
          <p className="text-xs font-semibold tracking-wide text-[#347C65]">
            {kicker}
          </p>
        ) : null}
        <h1 className="mt-1.5 text-[1.75rem] leading-[1.15] font-bold tracking-tight text-[#174B3A] [text-wrap:balance] sm:text-[2rem]">
          {title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#202B27] sm:text-[15px]">
          {description}
        </p>
        {metaItems && metaItems.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#65736C]">
            {metaItems.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-2.5">
                <span>{item}</span>
                {idx < metaItems.length - 1 ? (
                  <span aria-hidden="true">·</span>
                ) : null}
              </span>
            ))}
          </div>
        ) : null}
        {secondaryMeta ? (
          <p className="mt-1.5 font-[family-name:var(--font-mono)] text-[11px] text-[#65736C] tabular-nums">
            {secondaryMeta}
          </p>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  );
}
