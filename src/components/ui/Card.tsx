import type { HTMLAttributes, ReactNode } from 'react';

export type CardTone = 'default' | 'sage' | 'warm' | 'glass' | 'glass-sage' | 'emphasis';

interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  className?: string;
  as?: 'section' | 'div' | 'article';
  tone?: CardTone;
  radius?: 'standard' | 'feature';
  interactive?: boolean;
}

const TONE_CLASS_MAP: Record<CardTone, string> = {
  default: 'rs-surface-primary',
  sage: 'border-[#C5D5CA] bg-[#E9EFE8]',
  warm: 'border-[#DDE3DD] bg-[#F7F6F0]',
  glass: 'rs-surface-glass',
  'glass-sage': 'rs-surface-glass-sage',
  emphasis: 'rs-surface-emphasis',
};

export function Card({
  children,
  className = '',
  as: Component = 'section',
  tone = 'default',
  radius = 'standard',
  interactive = false,
  ...rest
}: CardProps) {
  const radiusClass = radius === 'feature' ? 'rounded-[20px]' : 'rounded-2xl';
  const interactiveClass = interactive
    ? 'transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#347C65]/55 hover:shadow-[0_10px_28px_rgba(23,75,58,0.08)]'
    : '';

  return (
    <Component
      className={`border ${radiusClass} ${TONE_CLASS_MAP[tone]} ${interactiveClass} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}

interface CardHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  tone?: 'light' | 'emphasis';
}

export function CardHeader({
  title,
  description,
  action,
  className = '',
  tone = 'light',
}: CardHeaderProps) {
  const isEmphasis = tone === 'emphasis';

  return (
    <div
      className={`flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6 ${
        isEmphasis ? 'border-white/15' : 'border-[#DDE3DD]'
      } ${className}`}
    >
      <div className="min-w-0">
        <h2
          className={`text-base font-semibold tracking-tight ${
            isEmphasis ? 'text-white' : 'text-[#202B27]'
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-1 text-sm leading-relaxed ${
              isEmphasis ? 'text-[#E9EFE8]/85' : 'text-[#65736C]'
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className = '' }: CardContentProps) {
  return <div className={`px-5 py-5 sm:px-6 ${className}`}>{children}</div>;
}
