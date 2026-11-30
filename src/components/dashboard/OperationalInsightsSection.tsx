import { useState } from 'react';
import { ArrowRight, ChevronDown, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { OperationalInsight } from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { CardCarousel } from '../ui/CardCarousel';
import { EmptyState } from '../ui/EmptyState';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { CollapsiblePanel } from '../ui/MotionPrimitives';
import { StatusIndicator } from '../ui/StatusIndicator';

interface OperationalInsightsSectionProps {
  insights: OperationalInsight[];
  periodLabel: string;
  isIllustrative: boolean;
  hasLiveOperationalRecords?: boolean;
}

const SUPPORTED_INSIGHT_CATEGORIES = [
  'Where raw materials are being lost',
  'Spoilage trends in storage or processing',
  'High power and generator fuel patterns',
  'Missing or incomplete business logs',
  'Practical ways to cut waste and costs',
];

export function OperationalInsightsSection({
  insights,
  periodLabel,
  isIllustrative,
  hasLiveOperationalRecords = false,
}: OperationalInsightsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [checksOpen, setChecksOpen] = useState(false);

  return (
    <Card tone="default" radius="feature" className="flex h-full flex-col overflow-hidden">
      <CardHeader
        title="What your records are showing"
        description={`Plain-language patterns across ${periodLabel}`}
        action={
          <Link
            to={withWorkspaceMode('/app/performance', isIllustrative)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65] whitespace-nowrap"
          >
            <span>Performance</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <CardContent className="flex-1 space-y-3">
        {insights.length === 0 ? (
          <div className="space-y-3">
            <EmptyState
              variant="boxed"
              icon={Lightbulb}
              title="Analysis not yet available"
              description={
                hasLiveOperationalRecords
                  ? 'Local operational logs are stored in session memory; automated diagnostic findings require the backend engine.'
                  : 'Actionable findings appear here once production, stock, and power logs are analysed.'
              }
              actionLabel="Review Performance"
              actionTo={withWorkspaceMode('/app/performance', isIllustrative)}
            />
            <button
              type="button"
              onClick={() => setChecksOpen((prev) => !prev)}
              aria-expanded={checksOpen}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B3A] hover:text-[#347C65]"
            >
              <span>
                {checksOpen
                  ? 'Hide diagnostic checks'
                  : 'What Root Score checks once data is submitted'}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  checksOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <CollapsiblePanel open={checksOpen}>
              <p className="rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/75 px-3.5 py-3 text-[13px] leading-relaxed text-[#4A5851]">
                {SUPPORTED_INSIGHT_CATEGORIES.join(' · ')}
              </p>
            </CollapsiblePanel>
          </div>
        ) : (
          <CardCarousel
            items={insights}
            getKey={(item) => item.id}
            ariaLabel="Operational insights carousel"
            slideClassName="basis-[90%] sm:basis-[80%] lg:basis-[78%]"
            headerLeft={
              <div className="flex flex-wrap items-center gap-2">
                <StatusIndicator
                  status="pending_setup"
                  customLabel={`${insights.length} example patterns`}
                />
                <span className="text-xs text-[#4A5851]">
                  Swipe or use arrows to browse
                </span>
              </div>
            }
            renderItem={(insight, _idx, isActive) => {
              const isOpen = expandedId === insight.id;
              return (
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border p-4 sm:p-5 transition-all duration-200 ${
                    isActive
                      ? 'rs-surface-feature border-[#347C65]/30'
                      : 'border-[#DDE3DD] bg-[#F7F6F0]/70 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#4A5851]">
                          <span className="font-semibold text-[#347C65]">
                            {insight.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Example pattern</span>
                        </div>
                        <h3 className="text-base font-semibold leading-snug text-[#174B3A] sm:text-[17px]">
                          {insight.title}
                        </h3>
                      </div>
                      <EvidenceBadge classification={insight.evidenceClass} />
                    </div>

                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#4A5851] sm:text-sm">
                      {insight.observed}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#DDE3DD]/75 pt-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) =>
                          prev === insight.id ? null : insight.id,
                        )
                      }
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B3A] hover:text-[#347C65]"
                    >
                      <span>{isOpen ? 'Hide impact' : 'Impact & next check'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <CollapsiblePanel open={isOpen}>
                      <div className="mt-3 space-y-2 rounded-xl border border-[#DDE3DD]/80 bg-white/85 p-3.5 text-[13px]">
                        <p className="text-[#4A5851]">
                          <strong className="text-[#202B27]">Records checked:</strong>{' '}
                          <span className="font-[family-name:var(--font-mono)] text-xs">
                            {insight.recordsInvolved}
                          </span>
                        </p>
                        <p className="text-[#4A5851]">
                          <strong className="text-[#202B27]">Why it matters:</strong>{' '}
                          {insight.whyItMatters}
                        </p>
                        <p className="font-medium text-[#174B3A]">
                          <strong>Suggested next step:</strong> {insight.nextInvestigation}
                        </p>
                      </div>
                    </CollapsiblePanel>
                  </div>
                </article>
              );
            }}
          />
        )}
      </CardContent>
    </Card>
  );
}
