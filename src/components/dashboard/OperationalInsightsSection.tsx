import { useState } from 'react';
import { ArrowRight, ChevronDown, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { OperationalInsight } from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { Card, CardContent, CardHeader } from '../ui/Card';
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
  const [expanded, setExpanded] = useState(false);

  return (
    <Card>
      <CardHeader
        title="What Your Data Is Telling You"
        description={`Operational findings for ${periodLabel}. Expand to review supporting records and next checks.`}
        action={
          <div className="flex flex-wrap items-center gap-3">
            {isIllustrative ? (
              <StatusIndicator
                status="pending_setup"
                customLabel="Example findings only"
              />
            ) : (
              <StatusIndicator
                status="not_connected"
                customLabel="Analysis not yet available"
              />
            )}
            <Link
              to={withWorkspaceMode('/app/performance', isIllustrative)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65] whitespace-nowrap"
            >
              <span>Explore Performance</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <CardContent>
        {insights.length === 0 ? (
          <div className="space-y-3">
            <EmptyState
              variant="plain"
              icon={Lightbulb}
              title="Analysis not yet available for this reporting period"
              description={
                hasLiveOperationalRecords
                  ? 'Local operational logs are stored in workspace memory, but automated diagnostic findings require the backend analytical engine.'
                  : 'Actionable business findings appear here once your production, stock, and energy records are analysed by the backend engine.'
              }
              actionLabel="Review Resource Performance"
              actionTo={withWorkspaceMode('/app/performance', isIllustrative)}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE3DD] pt-3">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B3A] hover:text-[#347C65]"
              >
                <span>
                  {expanded
                    ? 'Hide what Root Score checks'
                    : 'View what Root Score checks once records are submitted'}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    expanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
            <CollapsiblePanel open={expanded}>
              <p className="rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/60 px-4 py-3 text-xs leading-relaxed text-[#65736C]">
                {SUPPORTED_INSIGHT_CATEGORIES.join(' · ')}
              </p>
            </CollapsiblePanel>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col gap-3 rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/55 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#202B27]">
                  {insights.length} example patterns found across storage spoilage, unaccounted batch weight, and backup diesel costs
                </p>
                <p className="text-xs text-[#65736C]">
                  {insights.map((item) => item.category).join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#DDE3DD] bg-white px-3.5 py-2 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] sm:self-auto"
              >
                <span>
                  {expanded
                    ? 'Hide findings'
                    : `View findings (${insights.length})`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    expanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <CollapsiblePanel open={expanded}>
              <div className="divide-y divide-[#DDE3DD] overflow-hidden rounded-xl border border-[#DDE3DD]">
                {insights.map((insight) => (
                  <article key={insight.id} className="space-y-3 bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#65736C]">
                        <span className="font-semibold text-[#174B3A]">
                          {insight.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-[family-name:var(--font-mono)] text-[11px]">
                          Example Finding
                        </span>
                      </div>
                      <EvidenceBadge
                        classification={insight.evidenceClass}
                        showTooltip
                      />
                    </div>

                    <h3 className="text-sm font-semibold text-[#202B27]">
                      {insight.title}
                    </h3>

                    <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <dt className="font-semibold text-[#202B27]">
                          What happened
                        </dt>
                        <dd className="mt-1 leading-relaxed text-[#65736C]">
                          {insight.observed}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#202B27]">
                          Records showing this
                        </dt>
                        <dd className="mt-1 font-[family-name:var(--font-mono)] text-[11px] leading-relaxed text-[#65736C]">
                          {insight.recordsInvolved}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#202B27]">
                          Why it matters to your business
                        </dt>
                        <dd className="mt-1 leading-relaxed text-[#65736C]">
                          {insight.whyItMatters}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-[#202B27]">
                          Suggested next step
                        </dt>
                        <dd className="mt-1 leading-relaxed text-[#174B3A]">
                          {insight.nextInvestigation}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </CollapsiblePanel>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
