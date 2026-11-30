import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Inbox } from 'lucide-react';
import { Button, LinkButton } from './Button';

interface EmptyStateProps {
  icon?: LucideIcon;
  visualSrc?: string;
  visualAlt?: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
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
  secondaryActionLabel,
  onSecondaryAction,
  variant = 'boxed',
  className = '',
}: EmptyStateProps) {
  const containerStyles =
    variant === 'boxed'
      ? 'rs-surface-glass-sage rounded-[20px] border p-5 sm:p-6'
      : 'py-1';

  return (
    <div
      className={`flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center ${containerStyles} ${className}`}
    >
      <div className="flex items-start gap-4">
        {visualSrc ? (
          <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-white/80 bg-[#174B3A] shadow-[0_8px_18px_rgba(23,75,58,0.14)]">
            <img
              src={visualSrc}
              alt={visualAlt ?? title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C5D5CA] bg-white/90 text-[#174B3A] shadow-[0_4px_12px_rgba(23,75,58,0.08)]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
        <div className="max-w-xl">
          <h3 className="text-sm font-semibold tracking-tight text-[#174B3A] sm:text-base">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[#4A5851]">
            {description}
          </p>
        </div>
      </div>

      {(actionLabel && (actionTo || onAction)) || (secondaryActionLabel && onSecondaryAction) ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {secondaryActionLabel && onSecondaryAction ? (
            <Button variant="secondary" size="md" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          ) : null}

          {actionLabel && actionTo ? (
            <LinkButton variant="primary" size="md" to={actionTo}>
              <span>{actionLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          ) : actionLabel && onAction ? (
            <Button variant="primary" size="md" onClick={onAction}>
              <span>{actionLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
