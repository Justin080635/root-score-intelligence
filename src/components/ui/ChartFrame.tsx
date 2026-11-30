import { BarChart3 } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ReadinessStatus } from '../../types/foundation';
import { Card, CardContent, CardHeader, type CardTone } from './Card';
import { StatusIndicator } from './StatusIndicator';

export interface VisualisationLegendItem {
  label: string;
  colorHex: string;
  dashed?: boolean;
}

interface VisualisationCardProps {
  title: string;
  description: string;
  unitLabel?: string;
  periodLabel?: string;
  status?: ReadinessStatus;
  headerAction?: ReactNode;
  legend?: VisualisationLegendItem[];
  tone?: CardTone;
  emptyHeadline?: string;
  emptyDescription?: string;
  children?: ReactNode;
  className?: string;
}

const DEFAULT_LEGEND: VisualisationLegendItem[] = [
  { label: 'Measured', colorHex: '#174B3A' },
  { label: 'Estimated', colorHex: '#D9A441', dashed: true },
  { label: 'Loss / variance', colorHex: '#C96C55' },
];

export function VisualisationCard({
  title,
  description,
  unitLabel,
  periodLabel,
  status,
  headerAction,
  legend = DEFAULT_LEGEND,
  tone = 'default',
  emptyHeadline = 'Waiting for operational records',
  emptyDescription = 'Visual breakdowns appear automatically once real operational logs or sample data are connected.',
  children,
  className = '',
}: VisualisationCardProps) {
  return (
    <Card tone={tone} className={`relative overflow-hidden ${className}`}>
      <span
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#174B3A] via-[#347C65] to-[#C6D65A]/45"
        aria-hidden="true"
      />
      <CardHeader
        title={title}
        description={description}
        action={
          headerAction ?? (status ? <StatusIndicator status={status} /> : undefined)
        }
      />
      <CardContent className="space-y-4">
        {(unitLabel || periodLabel || legend.length > 0) && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE3DD]/85 pb-3 text-xs">
            <div className="flex flex-wrap items-center gap-3 text-[#4A5851]">
              {unitLabel ? (
                <span>
                  Unit:{' '}
                  <span className="font-[family-name:var(--font-mono)] font-medium text-[#202B27]">
                    {unitLabel}
                  </span>
                </span>
              ) : null}
              {unitLabel && periodLabel ? <span aria-hidden="true">·</span> : null}
              {periodLabel ? (
                <span>
                  Period:{' '}
                  <span className="font-[family-name:var(--font-mono)] font-medium text-[#202B27] tabular-nums">
                    {periodLabel}
                  </span>
                </span>
              ) : null}
            </div>

            {legend.length > 0 ? (
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#4A5851]">
                {legend.map((item) => (
                  <span key={item.label} className="inline-flex items-center gap-1.5">
                    {item.dashed ? (
                      <span
                        className="inline-block h-0.5 w-4 border-t-2 border-dashed"
                        style={{ borderColor: item.colorHex }}
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-xs"
                        style={{ backgroundColor: item.colorHex }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        )}

        {children ? (
          children
        ) : (
          <div className="relative flex min-h-[190px] flex-col items-center justify-center rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/75 px-5 py-8 text-center">
            <div
              className="pointer-events-none absolute inset-x-6 inset-y-5 flex flex-col justify-between"
              aria-hidden="true"
            >
              <div className="border-t border-dashed border-[#DDE3DD]" />
              <div className="border-t border-dashed border-[#DDE3DD]" />
              <div className="border-t border-dashed border-[#DDE3DD]" />
              <div className="border-t border-[#DDE3DD]" />
            </div>

            <div className="relative z-10 flex max-w-md flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE3DD] bg-white text-[#174B3A] shadow-xs">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-semibold text-[#174B3A]">
                {emptyHeadline}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[#4A5851]">
                {emptyDescription}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface ChartFrameProps {
  title: string;
  subtitle: string;
  unitLabel: string;
  periodLabel: string;
  emptyHeadline?: string;
  emptyDescription?: string;
  children?: ReactNode;
}

export function ChartFrame({
  title,
  subtitle,
  unitLabel,
  periodLabel,
  emptyHeadline = 'Waiting for verified time-series records',
  emptyDescription = 'Chart series render only from connected operational records. Measured figures use Forest Green; estimated intervals appear dashed in Harvest.',
  children,
}: ChartFrameProps) {
  return (
    <VisualisationCard
      title={title}
      description={subtitle}
      unitLabel={unitLabel}
      periodLabel={periodLabel}
      status="awaiting_data"
      emptyHeadline={emptyHeadline}
      emptyDescription={emptyDescription}
    >
      {children}
    </VisualisationCard>
  );
}
