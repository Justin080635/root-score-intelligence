import type { ReactNode } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export type AlertTone = 'info' | 'success' | 'caution' | 'warning';

interface AlertBannerProps {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

const TONE_MAP: Record<
  AlertTone,
  {
    surface: string;
    border: string;
    text: string;
    iconColor: string;
    Icon: typeof Info;
  }
> = {
  info: {
    surface: 'bg-[#E9EFE8]',
    border: 'border-[#C5D5CA]',
    text: 'text-[#174B3A]',
    iconColor: 'text-[#174B3A]',
    Icon: Info,
  },
  success: {
    surface: 'bg-[#E9EFE8]',
    border: 'border-[#347C65]/40',
    text: 'text-[#174B3A]',
    iconColor: 'text-[#347C65]',
    Icon: CheckCircle2,
  },
  caution: {
    surface: 'bg-[#FDF7EA]',
    border: 'border-[#E9D3A3]',
    text: 'text-[#6E4B0A]',
    iconColor: 'text-[#B47E19]',
    Icon: AlertTriangle,
  },
  warning: {
    surface: 'bg-[#FBF0ED]',
    border: 'border-[#C96C55]/45',
    text: 'text-[#8F3824]',
    iconColor: 'text-[#C96C55]',
    Icon: AlertCircle,
  },
};

export function AlertBanner({
  tone = 'info',
  title,
  children,
  action,
  className = '',
}: AlertBannerProps) {
  const styles = TONE_MAP[tone];
  const Icon = styles.Icon;

  return (
    <div
      role={tone === 'warning' ? 'alert' : 'note'}
      className={`flex flex-col gap-3 rounded-2xl border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5 ${styles.surface} ${styles.border} ${className}`}
    >
      <div className="flex items-start gap-3">
        <Icon
          className={`mt-0.5 h-4 w-4 shrink-0 ${styles.iconColor}`}
          aria-hidden="true"
        />
        <div className={`text-xs leading-relaxed sm:text-sm ${styles.text}`}>
          {title ? <p className="font-semibold">{title}</p> : null}
          <div className={title ? 'mt-0.5' : ''}>{children}</div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
