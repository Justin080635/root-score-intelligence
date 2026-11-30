import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  icon?: LucideIcon;
  visualSrc?: string;
  visualAlt?: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
  variant?: 'boxed' | 'plain';
  className?: string;
}

export function EmptyState({
  icon: Icon = Inbox,
  visualSrc,
  visualAlt,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
  variant = 'boxed',
  className = '',
}: EmptyStateProps) {
  const containerStyles =
    variant === 'boxed'
      ? 'rounded-2xl border border-dashed border-[#DDE3DD] bg-[#E9EFE8]/45 p-5 sm:p-6'
      : 'py-1';

  return (
    <div
      className={`flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center ${containerStyles} ${className}`}
    >
      <div className="flex items-start gap-4">
        {visualSrc ? (
          <img
            src={visualSrc}
            alt={visualAlt ?? title}
            referrerPolicy="no-referrer"
            className="h-14 w-14 shrink-0 rounded-xl border border-[#DDE3DD] object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DDE3DD] bg-white text-[#174B3A] shadow-[0_1px_2px_rgba(32,43,39,0.04)]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
        <div className="max-w-xl">
          <h3 className="text-sm font-semibold text-[#202B27]">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#65736C]">
            {description}
          </p>
        </div>
      </div>

      {actionLabel && actionTo ? (
        <Link
          to={actionTo}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#174B3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#347C65] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] whitespace-nowrap"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}

      {actionLabel && !actionTo && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#174B3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#347C65] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] whitespace-nowrap"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
