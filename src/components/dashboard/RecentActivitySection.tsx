import { useState } from 'react';
import { Activity, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { RecentActivityEntry } from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { CollapsiblePanel } from '../ui/MotionPrimitives';

interface RecentActivitySectionProps {
  entries: RecentActivityEntry[];
  periodLabel: string;
  isIllustrative: boolean;
  layout?: 'vertical' | 'horizontal';
}

export function RecentActivitySection({
  entries,
  periodLabel,
  isIllustrative,
  layout = 'horizontal',
}: RecentActivitySectionProps) {
  const [showAll, setShowAll] = useState(false);
  const topEntries = entries.slice(0, 3);
  const remainingEntries = entries.slice(3);

  const gridClass =
    layout === 'horizontal'
      ? 'grid grid-cols-1 gap-3 md:grid-cols-3'
      : 'space-y-2.5';

  return (
    <Card tone="warm" radius="feature" className="flex h-full flex-col overflow-hidden">
      <CardHeader
        title="Latest business updates"
        description={`Recent activity across your workspace · ${periodLabel}`}
        action={
          <Link
            to={withWorkspaceMode('/app/reports', isIllustrative)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65] whitespace-nowrap"
          >
            <span>Reports</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <CardContent className="flex flex-1 flex-col justify-between space-y-3">
        {entries.length === 0 ? (
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-dashed border-[#C5D5CA] bg-white/65 p-4 text-[13px] text-[#4A5851]">
            <Activity className="h-4 w-4 shrink-0 text-[#347C65]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#202B27]">No updates recorded yet</p>
              <p className="mt-0.5 leading-relaxed">
                Use Add Record above to log production batches, warehouse stock, or power bills.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className={gridClass}>
              {topEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex flex-col justify-between rounded-xl border border-[#DDE3DD]/90 bg-white/95 p-4 transition-all duration-150 hover:border-[#347C65]/35 hover:shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A5851]">
                      <span className="font-semibold text-[#174B3A]">{entry.eventType}</span>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] tabular-nums">
                        {entry.timestamp}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-snug text-[#202B27]">
                      {entry.summary}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                    <EvidenceBadge classification={entry.evidenceClass} />
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#4A5851]">
                      {entry.statusLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {remainingEntries.length > 0 ? (
              <>
                <CollapsiblePanel open={showAll}>
                  <div className={`${gridClass} pt-1`}>
                    {remainingEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="flex flex-col justify-between rounded-xl border border-[#DDE3DD]/90 bg-white/95 p-4 transition-all duration-150 hover:border-[#347C65]/35 hover:shadow-xs"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#4A5851]">
                            <span className="font-semibold text-[#174B3A]">
                              {entry.eventType}
                            </span>
                            <span className="font-[family-name:var(--font-mono)] text-[11px] tabular-nums">
                              {entry.timestamp}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[13px] leading-snug text-[#202B27]">
                            {entry.summary}
                          </p>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <EvidenceBadge classification={entry.evidenceClass} />
                          <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#4A5851]">
                            {entry.statusLabel}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CollapsiblePanel>

                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  aria-expanded={showAll}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65]"
                >
                  <span>
                    {showAll
                      ? 'Show fewer entries'
                      : `View all ${entries.length} updates`}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      showAll ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </>
            ) : null}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
