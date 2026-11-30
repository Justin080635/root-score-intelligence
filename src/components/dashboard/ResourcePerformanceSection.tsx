import {
  ArrowRight,
  PackageX,
  Recycle,
  TrendingDown,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { TERMINOLOGY_DICTIONARY } from '../../terminology/dictionary';
import type { ResourcePerformanceMetric } from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { MetricCard } from '../ui/Card';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { InfoTooltip } from '../ui/InfoTooltip';
import { StatusIndicator } from '../ui/StatusIndicator';

interface ResourcePerformanceSectionProps {
  metrics: ResourcePerformanceMetric[];
  periodLabel: string;
  isIllustrative: boolean;
  hasLiveOperationalRecords?: boolean;
}

const METRIC_VISUAL_META: Record<
  string,
  {
    icon: typeof Recycle;
    accentColor: 'forest' | 'terracotta' | 'harvest' | 'citrus' | 'sage';
    valueTone: 'forest' | 'terracotta' | 'harvest' | 'default';
    demoSparkline: number[];
    demoTrendLabel: string;
    trendTone: 'positive' | 'caution' | 'neutral';
  }
> = {
  production_yield: {
    icon: Recycle,
    accentColor: 'forest',
    valueTone: 'forest',
    demoSparkline: [71.4, 72.8, 73.1, 74.2],
    demoTrendLabel: '+1.1 pts vs prior',
    trendTone: 'positive',
  },
  avoidable_loss_rate: {
    icon: TrendingDown,
    accentColor: 'terracotta',
    valueTone: 'terracotta',
    demoSparkline: [10.4, 9.8, 9.5, 9.1],
    demoTrendLabel: 'Needs line check',
    trendTone: 'caution',
  },
  inventory_spoilage_rate: {
    icon: PackageX,
    accentColor: 'harvest',
    valueTone: 'harvest',
    demoSparkline: [3.9, 4.2, 5.1, 4.8],
    demoTrendLabel: 'Yard hold >72h',
    trendTone: 'caution',
  },
  energy_intensity: {
    icon: Zap,
    accentColor: 'citrus',
    valueTone: 'forest',
    demoSparkline: [334, 329, 322, 318],
    demoTrendLabel: 'Diesel share high',
    trendTone: 'neutral',
  },
};

export function ResourcePerformanceSection({
  metrics,
  periodLabel,
  isIllustrative,
  hasLiveOperationalRecords = false,
}: ResourcePerformanceSectionProps) {
  const visibleMetrics = metrics.slice(0, 4);

  return (
    <section aria-labelledby="kpi-row-heading" className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h2
            id="kpi-row-heading"
            className="text-[20px] font-bold tracking-tight text-[#174B3A] sm:text-[22px]"
          >
            How is my business doing?
          </h2>
          <span className="text-[13px] font-medium text-[#4A5851]">
            · {periodLabel}
          </span>
        </div>
        {isIllustrative ? (
          <StatusIndicator
            status="pending_setup"
            customLabel="Illustrative example figures"
          />
        ) : (
          <StatusIndicator
            status={hasLiveOperationalRecords ? 'not_connected' : 'awaiting_data'}
            customLabel={
              hasLiveOperationalRecords
                ? 'Calculated after backend run'
                : 'Awaiting operational logs'
            }
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visibleMetrics.map((metric) => {
          const term = TERMINOLOGY_DICTIONARY[metric.id];
          const visual = METRIC_VISUAL_META[metric.id] ?? {
            icon: Recycle,
            accentColor: 'sage' as const,
            valueTone: 'forest' as const,
            demoSparkline: [0, 0],
            demoTrendLabel: 'Period check',
            trendTone: 'neutral' as const,
          };
          const Icon = visual.icon;

          return (
            <MetricCard
              key={metric.id}
              label={term.userLabel}
              value={metric.valueDisplay}
              unit={metric.unitDisplay}
              context={term.shortExplanation}
              sparklineValues={isIllustrative ? visual.demoSparkline : undefined}
              trendLabel={
                isIllustrative
                  ? `${visual.demoTrendLabel} · ${metric.periodLabel}`
                  : metric.periodLabel
              }
              trendTone={isIllustrative ? visual.trendTone : 'neutral'}
              accentColor={visual.accentColor}
              valueTone={isIllustrative ? visual.valueTone : 'default'}
              icon={<Icon className="h-4 w-4" aria-hidden="true" />}
              headerRight={
                <InfoTooltip
                  label={`Technical detail for ${term.canonicalLabel}`}
                  term={term}
                  align="right"
                />
              }
              footer={
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    {metric.evidenceClass ? (
                      <EvidenceBadge classification={metric.evidenceClass} />
                    ) : (
                      <StatusIndicator status={metric.status} />
                    )}
                  </div>
                  <Link
                    to={withWorkspaceMode(metric.exploreRoute, isIllustrative)}
                    aria-label={`View details for ${term.userLabel}`}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#174B3A] transition-colors hover:text-[#347C65]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              }
            />
          );
        })}
      </div>
    </section>
  );
}
