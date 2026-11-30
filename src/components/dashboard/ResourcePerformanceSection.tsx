import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TERMINOLOGY_DICTIONARY } from '../../terminology/dictionary';
import type { ResourcePerformanceMetric } from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { Card, CardHeader } from '../ui/Card';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { InfoTooltip } from '../ui/InfoTooltip';
import { StatusIndicator } from '../ui/StatusIndicator';

interface ResourcePerformanceSectionProps {
  metrics: ResourcePerformanceMetric[];
  periodLabel: string;
  isIllustrative: boolean;
  hasLiveOperationalRecords?: boolean;
}

export function ResourcePerformanceSection({
  metrics,
  periodLabel,
  isIllustrative,
  hasLiveOperationalRecords = false,
}: ResourcePerformanceSectionProps) {
  return (
    <Card radius="feature" className="overflow-hidden">
      <CardHeader
        title="Business Performance at a Glance"
        description={
          isIllustrative
            ? `Illustrative example figures for ${periodLabel} (static preview — not computed live from demo forms). Use (?) for formulas.`
            : hasLiveOperationalRecords
              ? `Core measures for ${periodLabel}. Operational entries are in workspace memory; backend analytical engines are required to compute these values.`
              : `Four core measures for ${periodLabel}. Use (?) on any card for calculation basis and units.`
        }
        action={
          isIllustrative ? (
            <StatusIndicator
              status="pending_setup"
              customLabel="Example figures only"
            />
          ) : (
            <StatusIndicator
              status={hasLiveOperationalRecords ? 'not_connected' : 'awaiting_data'}
              customLabel={
                hasLiveOperationalRecords
                  ? 'Analysis not yet available'
                  : 'No data recorded'
              }
            />
          )
        }
      />

      <div className="grid grid-cols-1 gap-px bg-[#DDE3DD] sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const term = TERMINOLOGY_DICTIONARY[metric.id];

          return (
            <div
              key={metric.id}
              className="flex flex-col justify-between gap-4 bg-white p-5 sm:p-6 transition-colors duration-150 hover:bg-[#F7F6F0]/55"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  {/* Level 1: Clear user-facing label */}
                  <h3 className="text-sm font-semibold text-[#202B27]">
                    {term.userLabel}
                  </h3>
                  {/* Level 3: Formal definition, calculation basis, and unit */}
                  <InfoTooltip
                    label={`Technical detail for ${term.canonicalLabel}`}
                    term={term}
                    align="right"
                  />
                </div>

                <div className="mt-3.5 flex flex-wrap items-baseline gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[28px] leading-none font-medium tracking-tight text-[#174B3A] tabular-nums">
                    {metric.valueDisplay}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#65736C]">
                    {metric.unitDisplay}
                  </span>
                </div>

                {/* Level 2: Concise single-sentence explanation */}
                <p className="mt-3 text-xs leading-relaxed text-[#65736C]">
                  {term.shortExplanation}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#E9EFE8] pt-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {metric.evidenceClass ? (
                    <EvidenceBadge classification={metric.evidenceClass} />
                  ) : (
                    <StatusIndicator status={metric.status} />
                  )}
                  <span className="text-[11px] text-[#65736C]">
                    {metric.coverageNote}
                  </span>
                </div>

                <Link
                  to={withWorkspaceMode(metric.exploreRoute, isIllustrative)}
                  aria-label={`View details for ${term.userLabel}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65]"
                >
                  <span>View details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
