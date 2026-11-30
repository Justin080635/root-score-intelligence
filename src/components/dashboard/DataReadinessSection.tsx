import { useState } from 'react';
import { ChevronDown, Database, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TERMINOLOGY_DICTIONARY } from '../../terminology/dictionary';
import type { DataReadinessSummary } from '../../types/dashboard';
import { formatEvidenceCountSummary } from '../../utils/dashboardHelpers';
import { withWorkspaceMode } from '../../utils/navigation';
import { Card, CardContent } from '../ui/Card';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { InfoTooltip } from '../ui/InfoTooltip';
import { CollapsiblePanel } from '../ui/MotionPrimitives';
import { StatusIndicator } from '../ui/StatusIndicator';

interface DataReadinessSectionProps {
  readiness: DataReadinessSummary;
  periodLabel: string;
  isIllustrative: boolean;
  hasLiveOperationalRecords?: boolean;
  onAddRecord: () => void;
}

export function DataReadinessSection({
  readiness,
  periodLabel,
  isIllustrative,
  hasLiveOperationalRecords = false,
  onAddRecord,
}: DataReadinessSectionProps) {
  const [streamsExpanded, setStreamsExpanded] = useState(false);

  const coverageTerm = TERMINOLOGY_DICTIONARY.data_coverage;
  const completenessTerm = TERMINOLOGY_DICTIONARY.period_completeness;
  const docTerm = TERMINOLOGY_DICTIONARY.evidence_documented;
  const selfTerm = TERMINOLOGY_DICTIONARY.evidence_self_reported;
  const estTerm = TERMINOLOGY_DICTIONARY.evidence_estimated;

  const statusHeadline = isIllustrative
    ? `Sample SME Demo for ${periodLabel} · ${readiness.overallCoverageLabel}`
    : hasLiveOperationalRecords
      ? `${readiness.workflowStateLabel ?? 'Some data recorded'} for ${periodLabel} · ${readiness.overallCoverageLabel}`
      : `No operational data recorded for ${periodLabel}`;

  const nextActionHint =
    readiness.recommendedNextAction ??
    (isIllustrative
      ? 'Confirm draft batches and replace estimated diesel entries with daily generator logs.'
      : 'Start by adding a production batch, warehouse stock lot, or energy bill.');

  const evCounts = readiness.operationalEvidenceCounts;
  const evidenceSummaryText = evCounts
    ? `Supported by evidence: ${evCounts.supportedByEvidence} · Recorded: ${evCounts.recorded} · Self-reported: ${evCounts.selfReported} · Estimated: ${evCounts.estimated} · Awaiting confirmation: ${evCounts.awaitingConfirmation}`
    : formatEvidenceCountSummary({
        documented: readiness.documentedCount,
        selfReported: readiness.selfReportedCount,
        estimated: readiness.estimatedCount,
      });

  const renderOverallBadge = () => {
    if (isIllustrative) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-[#C6D65A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C6D65A]" aria-hidden="true" />
          Sample SME Demo
        </span>
      );
    }
    if (!hasLiveOperationalRecords || readiness.workflowState === 'no_data') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-[#E9EFE8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" aria-hidden="true" />
          Awaiting operational records
        </span>
      );
    }
    if (readiness.workflowState === 'awaiting_confirmation') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C96C55]/40 bg-[#C96C55]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#FBF0ED]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C96C55]" aria-hidden="true" />
          Data awaiting confirmation
        </span>
      );
    }
    if (readiness.workflowState === 'incomplete_data') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9A441]/40 bg-[#D9A441]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#FDF7EA]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D9A441]" aria-hidden="true" />
          Incomplete data
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-[#C6D65A]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#C6D65A]" aria-hidden="true" />
        Local records active
      </span>
    );
  };

  return (
    <Card radius="feature" className="overflow-hidden">
      {/* Surface C Executive Status Hero */}
      <div className="rs-surface-emphasis px-5 py-5 sm:px-7 sm:py-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[#C6D65A]">
                <Database className="h-4 w-4" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold tracking-wider text-[#E9EFE8]/85 uppercase">
                Business Information Status
              </span>
              {renderOverallBadge()}
            </div>

            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-[22px]">
              {statusHeadline}
            </h2>
            <p className="max-w-3xl text-xs leading-relaxed text-[#E9EFE8]/85 sm:text-sm">
              {readiness.completenessLabel}.{' '}
              <span className="font-semibold text-[#C6D65A]">Next step:</span>{' '}
              {nextActionHint}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onAddRecord}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C6D65A] px-4 py-2.5 text-xs font-semibold text-[#174B3A] shadow-sm transition-colors duration-150 hover:bg-[#D4E276] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {isIllustrative || hasLiveOperationalRecords
                  ? 'Add or Import Records'
                  : 'Add Your First Record'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Surface A Evidence Breakdown & Smooth Disclosure */}
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#65736C]">
            <span className="font-semibold text-[#202B27]">Source basis:</span>
            <span className="font-[family-name:var(--font-mono)] text-[#202B27] tabular-nums">
              {evidenceSummaryText}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <EvidenceBadge classification="documented" showTooltip />
              <EvidenceBadge classification="self_reported" showTooltip />
              <EvidenceBadge classification="estimated" showTooltip />
            </div>
            <InfoTooltip
              label="Technical detail for coverage and period completeness"
              content={`${coverageTerm.canonicalLabel}: ${coverageTerm.shortExplanation} | ${completenessTerm.canonicalLabel}: ${completenessTerm.shortExplanation}`}
              align="center"
            />
          </div>

          <button
            type="button"
            onClick={() => setStreamsExpanded((prev) => !prev)}
            aria-expanded={streamsExpanded}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/70 px-3 py-1.5 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap lg:self-auto"
          >
            <span>
              {streamsExpanded
                ? 'Hide record areas & analysis status'
                : `View record areas & analysis status (${readiness.streams.length})`}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                streamsExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <p className="text-[11px] leading-relaxed text-[#65736C]">
          <strong className="text-[#202B27]">{docTerm.canonicalLabel}</strong> /{' '}
          <strong className="text-[#202B27]">Supported by evidence</strong>{' '}
          records reference receipts or slips but are not automatically checked
          by an outside auditor;{' '}
          <strong className="text-[#202B27]">{selfTerm.canonicalLabel}</strong>{' '}
          entries come from team logs;{' '}
          <strong className="text-[#202B27]">{estTerm.canonicalLabel}</strong>{' '}
          values cover gaps with rough approximations;{' '}
          <strong className="text-[#202B27]">Awaiting confirmation</strong>{' '}
          entries need supervisor or document verification.
        </p>

        <CollapsiblePanel open={streamsExpanded}>
          <div className="space-y-4 border-t border-[#DDE3DD] pt-4">
            <div className="divide-y divide-[#DDE3DD] overflow-hidden rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/45">
              {readiness.streams.map((stream) => (
                <div
                  key={stream.id}
                  className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={withWorkspaceMode(stream.moduleRoute, isIllustrative)}
                        className="text-xs font-semibold text-[#202B27] hover:text-[#174B3A] hover:underline"
                      >
                        {stream.name}
                      </Link>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#65736C] tabular-nums">
                        {stream.completenessLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#65736C]">{stream.note}</p>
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
                <div className="border-b border-[#DDE3DD] bg-[#F7F6F0]/60 px-4 py-3">
                  <p className="text-xs font-semibold text-[#202B27]">
                    Which Analyses Are Ready vs Waiting on Data or Backend Engines
                  </p>
                  <p className="text-[11px] text-[#65736C]">
                    Opening an operational screen or logging sample records does not compute analytical ratios on the frontend; backend engines remain required.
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
                        <p className="text-[11px] text-[#202B27]">
                          <span className="font-medium">Recorded now:</span>{' '}
                          {item.whatIsRecorded}
                        </p>
                        <p className="text-[11px] text-[#65736C]">
                          {item.whatIsMissingOrPending}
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
      </CardContent>
    </Card>
  );
}
