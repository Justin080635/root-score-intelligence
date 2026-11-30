import type { HTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export type CardTone =
  | 'default'
  | 'sage'
  | 'warm'
  | 'glass'
  | 'glass-sage'
  | 'feature'
  | 'selected'
  | 'emphasis';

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
  sage: 'border-[#C5D5CA] bg-[#E9EFE8]/85 shadow-[0_8px_22px_-12px_rgba(23,75,58,0.09)]',
  warm: 'rs-surface-warm',
  glass: 'rs-surface-glass',
  'glass-sage': 'rs-surface-glass-sage',
  feature: 'rs-surface-feature',
  selected: 'rs-surface-selected',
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
  const radiusClass = radius === 'feature' ? 'rounded-[22px]' : 'rounded-2xl';
  const interactiveClass = interactive
    ? 'transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#347C65]/45 hover:shadow-[0_18px_36px_-14px_rgba(23,75,58,0.14)]'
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
      className={`flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 ${
        isEmphasis ? 'border-white/15' : 'border-[#DDE3DD]/85'
      } ${className}`}
    >
      <div className="min-w-0">
        <h2
          className={`text-[16px] font-semibold tracking-tight sm:text-[18px] ${
            isEmphasis ? 'text-white' : 'text-[#174B3A]'
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-1 text-[13px] leading-relaxed sm:text-sm ${
              isEmphasis ? 'text-[#E9EFE8]/88' : 'text-[#4A5851]'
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

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  context?: string;
  trendLabel?: string;
  trendTone?: 'positive' | 'caution' | 'neutral';
  sparklineValues?: number[];
  headerRight?: ReactNode;
  footer?: ReactNode;
  tone?: 'default' | 'sage' | 'warm' | 'glass' | 'emphasis';
  valueTone?: 'default' | 'forest' | 'terracotta' | 'harvest' | 'light';
  accentColor?: 'forest' | 'citrus' | 'harvest' | 'terracotta' | 'sage';
  icon?: ReactNode;
  className?: string;
}

const VALUE_TONE_CLASS: Record<NonNullable<MetricCardProps['valueTone']>, string> = {
  default: 'text-[#202B27]',
  forest: 'text-[#174B3A]',
  terracotta: 'text-[#8F3824]',
  harvest: 'text-[#6E4B0A]',
  light: 'text-white',
};

const TOP_ACCENT_BAR: Record<NonNullable<MetricCardProps['accentColor']>, string> = {
  forest: 'bg-gradient-to-r from-[#174B3A] via-[#347C65] to-[#347C65]/20',
  citrus: 'bg-gradient-to-r from-[#C6D65A] via-[#347C65] to-transparent',
  harvest: 'bg-gradient-to-r from-[#D9A441] via-[#D9A441]/55 to-transparent',
  terracotta: 'bg-gradient-to-r from-[#C96C55] via-[#C96C55]/55 to-transparent',
  sage: 'bg-gradient-to-r from-[#347C65] via-[#B9CDC4] to-transparent',
};

const TREND_TONE_CLASS: Record<NonNullable<MetricCardProps['trendTone']>, string> = {
  positive: 'bg-[#E9EFE8] text-[#174B3A]',
  caution: 'bg-[#FDF7EA] text-[#6E4B0A]',
  neutral: 'bg-[#F7F6F0] text-[#4A5851]',
};

export function MetricCard({
  label,
  value,
  unit,
  context,
  trendLabel,
  trendTone = 'neutral',
  sparklineValues,
  headerRight,
  footer,
  tone = 'default',
  valueTone,
  accentColor,
  icon,
  className = '',
}: MetricCardProps) {
  const isEmphasis = tone === 'emphasis';
  const resolvedValueTone = valueTone ?? (isEmphasis ? 'light' : 'forest');
  const resolvedAccent =
    accentColor ??
    (valueTone === 'terracotta'
      ? 'terracotta'
      : valueTone === 'harvest'
        ? 'harvest'
        : isEmphasis
          ? 'citrus'
          : 'forest');

  const sparkStroke =
    resolvedAccent === 'terracotta'
      ? '#C96C55'
      : resolvedAccent === 'harvest'
        ? '#D9A441'
        : resolvedAccent === 'citrus'
          ? '#8DA032'
          : '#347C65';

  const renderSparkline = () => {
    if (!sparklineValues || sparklineValues.length < 2) return null;
    const min = Math.min(...sparklineValues);
    const max = Math.max(...sparklineValues);
    const span = Math.max(0.001, max - min);
    const width = 96;
    const height = 28;
    const points = sparklineValues
      .map((val, i) => {
        const x = (i / (sparklineValues.length - 1)) * (width - 4) + 2;
        const y = height - 4 - ((val - min) / span) * (height - 8);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
    const lastPt = points.split(' ').pop()?.split(',');
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="shrink-0 overflow-visible"
        aria-hidden="true"
      >
        <polyline
          fill="none"
          stroke={sparkStroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          opacity="0.88"
        />
        {lastPt ? (
          <circle cx={lastPt[0]} cy={lastPt[1]} r="2.5" fill={sparkStroke} />
        ) : null}
      </svg>
    );
  };

  return (
    <Card
      tone={tone}
      interactive
      className={`relative flex h-full flex-col justify-between overflow-hidden p-5 sm:p-5 ${className}`}
    >
      <span
        className={`absolute inset-x-0 top-0 h-[3px] ${TOP_ACCENT_BAR[resolvedAccent]}`}
        aria-hidden="true"
      />

      <div className="pt-0.5">
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            {icon ? (
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  isEmphasis
                    ? 'bg-white/10 text-[#C6D65A]'
                    : 'bg-[#E9EFE8] text-[#174B3A]'
                }`}
              >
                {icon}
              </span>
            ) : null}
            <p
              className={`text-[13px] font-semibold leading-snug tracking-tight ${
                isEmphasis ? 'text-[#E9EFE8]/92' : 'text-[#394740]'
              }`}
            >
              {label}
            </p>
          </div>
          {headerRight ? <div className="shrink-0">{headerRight}</div> : null}
        </div>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <p
              className={`font-[family-name:var(--font-mono)] text-[1.75rem] leading-none font-semibold tracking-tight tabular-nums sm:text-[1.95rem] ${VALUE_TONE_CLASS[resolvedValueTone]}`}
            >
              {value}
            </p>
            {unit ? (
              <span
                className={`font-[family-name:var(--font-mono)] text-xs font-medium ${
                  isEmphasis ? 'text-[#C6D65A]' : 'text-[#4A5851]'
                }`}
              >
                {unit}
              </span>
            ) : null}
          </div>
          {renderSparkline()}
        </div>

        {trendLabel ? (
          <div className="mt-2">
            <span
              className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                isEmphasis ? 'bg-white/12 text-[#E9EFE8]' : TREND_TONE_CLASS[trendTone]
              }`}
            >
              {trendLabel}
            </span>
          </div>
        ) : null}

        {context ? (
          <p
            className={`mt-2.5 text-[13px] leading-relaxed ${
              isEmphasis ? 'text-[#E9EFE8]/85' : 'text-[#4A5851]'
            }`}
          >
            {context}
          </p>
        ) : null}
      </div>

      {footer ? (
        <div
          className={`mt-4 border-t pt-3 ${
            isEmphasis ? 'border-white/15' : 'border-[#E9EFE8]'
          }`}
        >
          {footer}
        </div>
      ) : null}
    </Card>
  );
}

interface FeatureCardProps {
  eyebrow?: string;
  title: string;
  description?: string;
  badge?: ReactNode;
  media?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  tone?: 'feature' | 'emphasis' | 'sage' | 'warm';
  className?: string;
}

export function FeatureCard({
  eyebrow,
  title,
  description,
  badge,
  media,
  children,
  footer,
  tone = 'feature',
  className = '',
}: FeatureCardProps) {
  const isEmphasis = tone === 'emphasis';

  return (
    <Card
      tone={tone}
      radius="feature"
      className={`relative overflow-hidden ${className}`}
    >
      {media}
      <div className="p-5 sm:p-7">
        {(eyebrow || badge) && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            {eyebrow ? (
              <p
                className={`text-xs font-semibold ${
                  isEmphasis ? 'text-[#C6D65A]' : 'text-[#347C65]'
                }`}
              >
                {eyebrow}
              </p>
            ) : <span />}
            {badge ? <div>{badge}</div> : null}
          </div>
        )}

        <h2
          className={`mt-2 text-[22px] leading-[1.2] font-bold tracking-tight sm:text-[26px] ${
            isEmphasis ? 'text-white' : 'text-[#174B3A]'
          }`}
        >
          {title}
        </h2>

        {description ? (
          <p
            className={`mt-2.5 max-w-2xl text-sm leading-relaxed sm:text-[15px] ${
              isEmphasis ? 'text-[#E9EFE8]/88' : 'text-[#4A5851]'
            }`}
          >
            {description}
          </p>
        ) : null}

        {children ? <div className="mt-5">{children}</div> : null}

        {footer ? (
          <div
            className={`mt-6 border-t pt-4 ${
              isEmphasis ? 'border-white/15' : 'border-[#DDE3DD]/80'
            }`}
          >
            {footer}
          </div>
        ) : null}
      </div>
    </Card>
  );
}

interface InteractiveCardProps {
  title: string;
  description?: string;
  eyebrow?: string;
  meta?: string;
  icon?: ReactNode;
  to?: string;
  onClick?: () => void;
  tone?: 'default' | 'warm' | 'sage' | 'glass';
  ctaLabel?: string;
  className?: string;
}

export function InteractiveCard({
  title,
  description,
  eyebrow,
  meta,
  icon,
  to,
  onClick,
  tone = 'default',
  ctaLabel,
  className = '',
}: InteractiveCardProps) {
  const inner = (
    <Card
      tone={tone}
      interactive
      className={`group flex h-full flex-col justify-between p-5 ${className}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {icon ? (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E9EFE8] text-[#174B3A] transition-colors duration-200 group-hover:bg-[#174B3A] group-hover:text-[#C6D65A]">
                {icon}
              </span>
            ) : null}
            {eyebrow ? (
              <span className="text-xs font-semibold text-[#347C65]">{eyebrow}</span>
            ) : null}
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F7F6F0] text-[#4A5851] transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-[#174B3A] group-hover:text-white">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <h3 className="mt-3.5 text-[16px] font-semibold leading-snug tracking-tight text-[#174B3A] sm:text-[17px]">
          {title}
        </h3>
        {description ? (
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#4A5851] sm:text-sm">
            {description}
          </p>
        ) : null}
      </div>

      {(meta || ctaLabel) && (
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E9EFE8] pt-3 text-xs">
          {meta ? (
            <span className="font-[family-name:var(--font-mono)] font-medium text-[#4A5851]">
              {meta}
            </span>
          ) : (
            <span />
          )}
          {ctaLabel ? (
            <span className="font-semibold text-[#174B3A] group-hover:text-[#347C65]">
              {ctaLabel}
            </span>
          ) : null}
        </div>
      )}
    </Card>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
      >
        {inner}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="block h-full w-full rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
      >
        {inner}
      </button>
    );
  }

  return inner;
}
