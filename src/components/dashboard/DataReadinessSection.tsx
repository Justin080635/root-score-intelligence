import { useState } from 'react';
import {
  AlertTriangle,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileSpreadsheet,
  PlusCircle,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import facilityBackdrop from '../../assets/images/sme_processing_facility_1795982530012.jpg';
import { TERMINOLOGY_DICTIONARY } from '../../terminology/dictionary';
import type { DataReadinessSummary, DataViewMode } from '../../types/dashboard';
import type { ReportingPeriodOption, WorkspaceIdentity } from '../../types/foundation';
import { formatEvidenceCountSummary } from '../../utils/dashboardHelpers';
import { withWorkspaceMode } from '../../utils/navigation';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { InfoTooltip } from '../ui/InfoTooltip';
import { CollapsiblePanel } from '../ui/MotionPrimitives';
import { StatusIndicator } from '../ui/StatusIndicator';

interface DataReadinessSectionProps {
  workspace: WorkspaceIdentity;
  periodId: string;
  periods: ReportingPeriodOption[];
  onPeriodChange: (periodId: string) => void;
  periodRangeLabel: string;
  lastUpdatedDisplay: string | null;
  viewMode: DataViewMode;
  onChangeViewMode: (mode: DataViewMode) => void;
  readiness: DataReadinessSummary;
  periodLabel: string;
  isIllustrative: boolean;
  hasLiveOperationalRecords?: boolean;
  onAddRecord: () => void;
  onUploadData: () => void;
}

function getBusinessMonogram(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'RS';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function DataReadinessSection({
  workspace,
  periodId,
  periods,
  onPeriodChange,
  periodRangeLabel,
  lastUpdatedDisplay,
  viewMode,
  onChangeViewMode,
  readiness,
  periodLabel,
  isIllustrative,
  hasLiveOperationalRecords = false,
  onAddRecord,
  onUploadData,
}: DataReadinessSectionProps) {
  const [streamsExpanded, setStreamsExpanded] = useState(false);

  const coverageTerm = TERMINOLOGY_DICTIONARY.data_coverage;
  const completenessTerm = TERMINOLOGY_DICTIONARY.period_completeness;

  const statusHeadline = isIllustrative
    ? `Sample Operations Overview · ${periodLabel}`
    : hasLiveOperationalRecords
      ? `${readiness.workflowStateLabel ?? 'Some data recorded'} · ${periodLabel}`
      : `Ready to record ${periodLabel} operations`;

  const nextActionHint =
    readiness.recommendedNextAction ??
    (isIllustrative
      ? 'Confirm draft batches and replace estimated diesel entries with daily generator logs.'
      : 'Start by adding a production batch, warehouse stock lot, or energy bill.');

  const evCounts = readiness.operationalEvidenceCounts;
  const evidenceSummaryText = evCounts
    ? `Evidence: ${evCounts.supportedByEvidence} · Recorded: ${evCounts.recorded} · Self-reported: ${evCounts.selfReported} · Estimated: ${evCounts.estimated}`
    : formatEvidenceCountSummary({
        documented: readiness.documentedCount,
        selfReported: readiness.selfReportedCount,
        estimated: readiness.estimatedCount,
      });

  const operationalStreams = readiness.streams.filter(
    (s) => s.id !== 'stream-profile',
  );
  const activeOperationalCount = operationalStreams.filter((s) =>
    s.workflowState ? s.workflowState !== 'no_data' : s.status !== 'awaiting_data',
  ).length;
  const totalOperationalCount = Math.max(1, operationalStreams.length);
  const progressPct = Math.round(
    (activeOperationalCount / totalOperationalCount) * 100,
  );

  const renderOverallStateText = () => {
    if (isIllustrative) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6D65A]/40 bg-[#C6D65A]/15 px-2.5 py-0.5 text-xs font-semibold text-[#C6D65A]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sample Demo Active</span>
        </span>
      );
    }
    if (!hasLiveOperationalRecords || readiness.workflowState === 'no_data') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-[#E9EFE8]">
          <Clock className="h-3.5 w-3.5 text-[#D9A441]" aria-hidden="true" />
          <span>Awaiting Records</span>
        </span>
      );
    }
    if (readiness.workflowState === 'awaiting_confirmation') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#C96C55]/45 bg-[#C96C55]/25 px-2.5 py-0.5 text-xs font-semibold text-[#FBF0ED]">
          <AlertTriangle className="h-3.5 w-3.5 text-[#F6B4A4]" aria-hidden="true" />
          <span>Awaiting Confirmation</span>
        </span>
      );
    }
    if (readiness.workflowState === 'incomplete_data') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9A441]/45 bg-[#D9A441]/20 px-2.5 py-0.5 text-xs font-semibold text-[#FDF7EA]">
          <Clock className="h-3.5 w-3.5 text-[#E9D3A3]" aria-hidden="true" />
          <span>Partial Period Data</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-[#C6D65A]">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Local Records Active</span>
      </span>
    );
  };

  return (
    <section
      aria-label="Business identity, reporting period, and data readiness"
      className="overflow-hidden rounded-[24px] border border-[#174B3A]/20 shadow-[0_22px_48px_-20px_rgba(15,51,39,0.35)]"
    >
      {/* Top Executive Identity + Readiness Hero (Deep Forest Surface with architectural image reveal) */}
      <div className="rs-surface-emphasis relative overflow-hidden px-5 py-6 sm:px-7 sm:py-7">
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[420px] overflow-hidden opacity-25 lg:block"
          aria-hidden="true"
        >
          <img
            src={facilityBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover [mask-image:linear-gradient(to_left,black_25%,transparent_95%)]"
          />
        </div>

        <div className="relative z-10 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          {/* Left: Clear Business Identity & Readiness Context */}
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C6D65A]/35 bg-white/10 text-sm font-bold text-[#C6D65A] backdrop-blur-sm">
                {getBusinessMonogram(workspace.businessName)}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-[1.75rem] leading-[1.15] font-bold tracking-tight text-white sm:text-[2rem]">
                    {workspace.businessName}
                  </h1>
                  {renderOverallStateText()}
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] text-[#E9EFE8]/88">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#C6D65A]">
                    {workspace.workspaceReferenceId}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{workspace.sectorLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{workspace.locationLabel}</span>
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-lg font-semibold tracking-tight text-white/95 sm:text-[21px]">
                {statusHeadline}
              </h2>
              <p className="max-w-2xl text-[13px] leading-relaxed text-[#E9EFE8]/88 sm:text-sm">
                {readiness.completenessLabel.replace(/\.+$/, '')}.{' '}
                <span className="font-semibold text-[#C6D65A]">Next step:</span>{' '}
                {nextActionHint}
              </p>
            </div>

            {/* Data Readiness & Reporting Period Controls Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex min-w-[230px] flex-1 max-w-xs flex-col justify-center rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 backdrop-blur-sm">
                <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#E9EFE8]/90">
                  <span>Operational record areas</span>
                  <span className="font-[family-name:var(--font-mono)] font-semibold text-[#C6D65A] tabular-nums">
                    {activeOperationalCount} of {totalOperationalCount} active
                  </span>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-white/15"
                  role="progressbar"
                  aria-valuenow={progressPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Operational record area coverage"
                >
                  <div
                    className="h-full rounded-full bg-[#C6D65A] transition-[width] duration-300 ease-out"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3 py-2 backdrop-blur-sm">
                <CalendarRange className="h-4 w-4 shrink-0 text-[#C6D65A]" aria-hidden="true" />
                <label htmlFor="reporting-period-select" className="sr-only">
                  Reporting Period
                </label>
                <select
                  id="reporting-period-select"
                  value={periodId}
                  onChange={(e) => onPeriodChange(e.target.value)}
                  className="bg-transparent pr-2 text-xs font-semibold text-white focus:outline-none"
                >
                  {periods.map((period) => (
                    <option
                      key={period.id}
                      value={period.id}
                      className="bg-[#174B3A] text-white"
                    >
                      {period.label}
                    </option>
                  ))}
                </select>
                <span className="hidden border-l border-white/20 pl-2 font-[family-name:var(--font-mono)] text-[11px] text-[#E9EFE8]/80 tabular-nums sm:inline">
                  {periodRangeLabel}
                </span>
              </div>

              <div
                className="inline-flex rounded-xl border border-white/15 bg-black/20 p-0.5 backdrop-blur-sm"
                role="group"
                aria-label="Dashboard data display state"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'awaiting_data'}
                  onClick={() => onChangeViewMode('awaiting_data')}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    viewMode === 'awaiting_data'
                      ? 'bg-white text-[#174B3A]'
                      : 'text-[#E9EFE8]/85 hover:text-white'
                  }`}
                >
                  Awaiting Data
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'illustrative_demo'}
                  onClick={() => onChangeViewMode('illustrative_demo')}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    viewMode === 'illustrative_demo'
                      ? 'bg-[#C6D65A] text-[#174B3A]'
                      : 'text-[#E9EFE8]/85 hover:text-white'
                  }`}
                >
                  Illustrative Example
                </button>
              </div>
            </div>
          </div>

          {/* Right: ONE Prominent Primary Action + Quiet Secondary Actions */}
          <div className="flex shrink-0 flex-col items-start gap-2.5 xl:items-end">
            <button
              type="button"
              onClick={onAddRecord}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#C6D65A] px-5 py-3 text-sm font-bold text-[#174B3A] shadow-[0_12px_28px_-6px_rgba(198,214,90,0.5)] transition-all duration-150 hover:bg-[#D5E374] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
            >
              <PlusCircle className="h-4.5 w-4.5" aria-hidden="true" />
              <span>
                {isIllustrative || hasLiveOperationalRecords
                  ? 'Add Record'
                  : 'Add Your First Record'}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#E9EFE8]/80">
              <button
                type="button"
                onClick={onUploadData}
                className="inline-flex items-center gap-1.5 font-medium text-[#E9EFE8] underline-offset-4 hover:text-[#C6D65A] hover:underline"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Import CSV / spreadsheet</span>
              </button>
              <span aria-hidden="true">·</span>
              <span className="font-[family-name:var(--font-mono)] text-[11px] tabular-nums">
                {lastUpdatedDisplay ?? 'Awaiting first record'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Frosted Glass Footer Strip: Record Backing & Expandable Stream Coverage */}
      <div className="rs-surface-glass px-5 py-3.5 sm:px-7">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[#4A5851]">
            <span className="font-semibold text-[#174B3A]">How records are backed:</span>
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#202B27] tabular-nums">
              {evidenceSummaryText}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <EvidenceBadge classification="documented" showTooltip />
              <EvidenceBadge classification="self_reported" showTooltip />
              <EvidenceBadge classification="estimated" showTooltip />
            </div>
            <span className="inline-flex items-center gap-1 rounded-md border border-[#DDE3DD]/85 bg-white/75 px-2 py-0.5 text-xs font-medium text-[#4A5851]">
              <span>Period coverage</span>
              <InfoTooltip
                label="Technical detail for coverage and period completeness"
                content={`${coverageTerm.canonicalLabel}: ${coverageTerm.shortExplanation} | ${completenessTerm.canonicalLabel}: ${completenessTerm.shortExplanation}`}
                align="center"
              />
            </span>
          </div>

          <button
            type="button"
            onClick={() => setStreamsExpanded((prev) => !prev)}
            aria-expanded={streamsExpanded}
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#174B3A]/15 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#174B3A] transition-colors hover:bg-[#E9EFE8] lg:self-auto"
          >
            <span>
              {streamsExpanded
                ? 'Hide stream readiness'
                : `View stream readiness (${readiness.streams.length})`}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                streamsExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <CollapsiblePanel open={streamsExpanded}>
          <div className="mt-4 space-y-4 border-t border-[#DDE3DD]/80 pt-4">
            <div className="divide-y divide-[#DDE3DD]/80 overflow-hidden rounded-xl border border-[#DDE3DD] bg-white/90">
              {readiness.streams.map((stream) => (
                <div
                  key={stream.id}
                  className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={withWorkspaceMode(stream.moduleRoute, isIllustrative)}
                        className="text-sm font-semibold text-[#174B3A] hover:underline"
                      >
                        {stream.name}
                      </Link>
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#4A5851] tabular-nums">
                        {stream.completenessLabel}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#4A5851]">{stream.note}</p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                    {stream.evidenceClass ? (
                      <EvidenceBadge classification={stream.evidenceClass} />
                    ) : null}
                    <StatusIndicator
                      status={stream.status}
                      customLabel={stream.workflowStateLabel}
                    />
                  </div>
                </div>
              ))}
            </div>

            {readiness.analysisReadiness && readiness.analysisReadiness.length > 0 ? (
              <div className="overflow-hidden rounded-xl border border-[#DDE3DD] bg-white">
                <div className="border-b border-[#DDE3DD] bg-[#F7F6F0]/70 px-4 py-3">
                  <p className="text-xs font-semibold text-[#202B27]">
                    Analysis Readiness Status
                  </p>
                  <p className="mt-0.5 text-xs text-[#4A5851]">
                    Opening operational screens does not compute analytical ratios on the frontend; backend engines remain required.
                  </p>
                </div>
                <div className="divide-y divide-[#DDE3DD]">
                  {readiness.analysisReadiness.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="space-y-0.5">
                        <Link
                          to={withWorkspaceMode(item.targetRoute, isIllustrative)}
                          className="text-xs font-semibold text-[#174B3A] hover:underline"
                        >
                          {item.label}
                        </Link>
                        <p className="text-xs text-[#4A5851]">
                          {item.whatIsRecorded} — {item.whatIsMissingOrPending}
                        </p>
                      </div>
                      <StatusIndicator
                        status={
                          item.state === 'illustrative_preview'
                            ? 'pending_setup'
                            : 'not_connected'
                        }
                        customLabel={item.statusLabel}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </CollapsiblePanel>
      </div>
    </section>
  );
}
