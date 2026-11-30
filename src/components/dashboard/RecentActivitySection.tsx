import { useState } from 'react';
import { Activity, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { RecentActivityEntry } from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { DataTable, type DataTableColumn } from '../ui/DataTable';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { CollapsiblePanel } from '../ui/MotionPrimitives';
import { StatusIndicator } from '../ui/StatusIndicator';

interface RecentActivitySectionProps {
  entries: RecentActivityEntry[];
  periodLabel: string;
  isIllustrative: boolean;
}

const ACTIVITY_COLUMNS: DataTableColumn<RecentActivityEntry>[] = [
  {
    key: 'timestamp',
    header: 'When',
    numeric: true,
    render: (row) => row.timestamp,
  },
  {
    key: 'eventType',
    header: 'Update Type',
    render: (row) => (
      <span className="font-medium text-[#202B27]">{row.eventType}</span>
    ),
  },
  {
    key: 'summary',
    header: 'What Happened',
    render: (row) => (
      <div className="flex flex-wrap items-center gap-2">
        <span>{row.summary}</span>
        {row.isIllustrative ? (
          <span className="rounded border border-[#E9D3A3] bg-[#FDF7EA] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-[#6E4B0A]">
            Example entry
          </span>
        ) : null}
      </div>
    ),
  },
  {
    key: 'evidenceClass',
    header: 'Source Proof',
    render: (row) => <EvidenceBadge classification={row.evidenceClass} />,
  },
  {
    key: 'statusLabel',
    header: 'Status',
    align: 'right',
    render: (row) => (
      <span className="font-[family-name:var(--font-mono)] text-xs text-[#65736C]">
        {row.statusLabel}
      </span>
    ),
  },
];

export function RecentActivitySection({
  entries,
  periodLabel,
  isIllustrative,
}: RecentActivitySectionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card>
      <CardHeader
        title="Recent Updates & Logbook Activity"
        description={`Logbook updates, data checks, and upgrade reviews for ${periodLabel}.`}
        action={
          <div className="flex items-center gap-3">
            {isIllustrative ? (
              <StatusIndicator
                status="pending_setup"
                customLabel="Example activity"
              />
            ) : (
              <Activity className="h-4 w-4 text-[#65736C]" aria-hidden="true" />
            )}
            <Link
              to={withWorkspaceMode('/app/reports', isIllustrative)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65] whitespace-nowrap"
            >
              <span>View Reports</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/55 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#202B27]">
              {entries.length === 0
                ? 'No business updates recorded yet'
                : isIllustrative
                  ? `${entries.length} sample logbook updates across operations, storage, energy, and appraisals`
                  : `${entries.length} workspace logbook update(s) recorded in local session memory`}
            </p>
            <p className="text-xs text-[#65736C]">
              {entries.length === 0
                ? 'Use Add Record or Upload Data above to log production batches, warehouse stock, or energy records.'
                : `Most recent: ${entries[0].timestamp} · ${entries[0].summary}`}
            </p>
          </div>

          {entries.length > 0 ? (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#DDE3DD] bg-white px-3.5 py-2 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] sm:self-auto"
            >
              <span>
                {expanded
                  ? 'Hide activity ledger'
                  : `View activity ledger (${entries.length})`}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          ) : null}
        </div>

        <CollapsiblePanel open={expanded && entries.length > 0}>
          <div className="overflow-hidden rounded-xl border border-[#DDE3DD]">
            <DataTable
              caption="Recent operational and analytical activity"
              columns={ACTIVITY_COLUMNS}
              rows={entries}
              getRowKey={(row) => row.id}
              emptyMessage="No business updates recorded yet"
              emptyDetail="Use Add Record or Upload Data at the top of the page to log batches, storage spoilage, or power bills once data saving is connected."
            />
          </div>
        </CollapsiblePanel>
      </CardContent>
    </Card>
  );
}
