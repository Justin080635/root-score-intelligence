import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Link2Off,
  Wrench,
} from 'lucide-react';
import type { ReadinessStatus } from '../../types/foundation';

interface StatusIndicatorProps {
  status: ReadinessStatus;
  customLabel?: string;
}

const STATUS_CONFIG: Record<
  ReadinessStatus,
  {
    label: string;
    textClass: string;
    surfaceClass: string;
    iconClass: string;
    Icon: typeof Clock;
  }
> = {
  awaiting_data: {
    label: 'Awaiting data',
    textClass: 'text-[#6E4B0A]',
    surfaceClass: 'bg-[#FDF7EA] border-[#E9D3A3]',
    iconClass: 'text-[#B47E19]',
    Icon: Clock,
  },
  not_connected: {
    label: 'Not connected',
    textClass: 'text-[#65736C]',
    surfaceClass: 'bg-[#F7F6F0] border-[#DDE3DD]',
    iconClass: 'text-[#65736C]',
    Icon: Link2Off,
  },
  pending_setup: {
    label: 'Pending setup',
    textClass: 'text-[#174B3A]',
    surfaceClass: 'bg-[#E9EFE8] border-[#C5D5CA]',
    iconClass: 'text-[#347C65]',
    Icon: Wrench,
  },
  configured: {
    label: 'Configured',
    textClass: 'text-[#174B3A]',
    surfaceClass: 'bg-[#E9EFE8] border-[#347C65]/40',
    iconClass: 'text-[#347C65]',
    Icon: CheckCircle2,
  },
  loss_alert: {
    label: 'Attention needed',
    textClass: 'text-[#8F3824]',
    surfaceClass: 'bg-[#FBF0ED] border-[#C96C55]/45',
    iconClass: 'text-[#C96C55]',
    Icon: AlertTriangle,
  },
};

export function StatusIndicator({ status, customLabel }: StatusIndicatorProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap shrink-0 ${config.surfaceClass} ${config.textClass}`}
    >
      <Icon
        className={`h-3.5 w-3.5 shrink-0 ${config.iconClass}`}
        aria-hidden="true"
      />
      <span>{customLabel ?? config.label}</span>
    </span>
  );
}
