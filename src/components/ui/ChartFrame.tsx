import { BarChart3 } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card, CardContent, CardHeader } from './Card';
import { StatusIndicator } from './StatusIndicator';

interface ChartFrameProps {
  title: string;
  subtitle: string;
  unitLabel: string;
  periodLabel: string;
  emptyHeadline?: string;
  emptyDescription?: string;
  children?: ReactNode;
}

/**
 * Standardised Root Score chart container adhering to Datawrapper / Recharts conventions:
 * explicit title, measurement unit, reporting period, and measured-vs-estimated legend.
 * Renders an honest awaiting-data plot grid when no children/series are connected.
 */
export function ChartFrame({
  title,
  subtitle,
  unitLabel,
  periodLabel,
  emptyHeadline = 'Awaiting verified time-series records',
  emptyDescription = 'Chart series render only from connected operational records. Measured figures use solid Root Forest / Living Green lines; estimated intervals appear dashed in Harvest.',
  children,
}: ChartFrameProps) {
  return (
    <Card>
      <CardHeader
        title={title}
        description={subtitle}
        action={<StatusIndicator status="awaiting_data" />}
      />
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE3DD] pb-3 text-xs">
          <div className="flex flex-wrap items-center gap-3 text-[#65736C]">
            <span>
              Unit:{' '}
              <span className="font-[family-name:var(--font-mono)] font-medium text-[#202B27]">
                {unitLabel}
              </span>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Window:{' '}
              <span className="font-[family-name:var(--font-mono)] font-medium text-[#202B27] tabular-nums">
                {periodLabel}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-[#65736C]">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-0.5 w-4 bg-[#174B3A]"
                aria-hidden="true"
              />
              <span>Measured</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-0.5 w-4 border-t-2 border-dashed border-[#D9A441]"
                aria-hidden="true"
              />
              <span>Estimated</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-2 w-2 rounded-xs bg-[#C96C55]"
                aria-hidden="true"
              />
              <span>Loss / variance</span>
            </span>
          </div>
        </div>

        {children ? (
          children
        ) : (
          <div className="relative flex min-h-[190px] flex-col items-center justify-center rounded-lg border border-[#DDE3DD] bg-[#F7F6F0]/65 px-5 py-8 text-center">
            {/* Subtle structural gridlines conveying chart frame without inventing values */}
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
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDE3DD] bg-white text-[#174B3A]">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-2.5 text-sm font-semibold text-[#202B27]">
                {emptyHeadline}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#65736C]">
                {emptyDescription}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
