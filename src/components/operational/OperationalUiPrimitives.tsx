import { useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Database,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { AlertBanner } from '../ui/AlertBanner';
import { CollapsiblePanel } from '../ui/MotionPrimitives';
import type { OperationalEvidenceStatus } from '../../types/operational';
import type { OperationalWorkspaceMode } from '../../services/operationalContracts';
import { EVIDENCE_STATUS_META } from '../../utils/operationalValidation';

export function OperationalEvidenceBadge({
  status,
  showHint = false,
}: {
  status: OperationalEvidenceStatus;
  showHint?: boolean;
}) {
  const meta = EVIDENCE_STATUS_META[status];
  return (
    <span className="inline-flex flex-col items-start gap-0.5">
      <span
        title={meta.hint}
        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${meta.surfaceClass} ${meta.borderClass} ${meta.textClass}`}
      >
        {meta.label}
      </span>
      {showHint ? (
        <span className="text-[11px] leading-snug text-[#65736C]">{meta.hint}</span>
      ) : null}
    </span>
  );
}

interface WorkspaceModeToolbarProps {
  mode: OperationalWorkspaceMode;
  onChangeMode: (mode: OperationalWorkspaceMode) => void;
  onResetDemo: () => void;
  lastDemoActionNotice: string | null;
  contextLabel: string;
  moduleGuidance?: string;
}

export function WorkspaceModeToolbar({
  mode,
  onChangeMode,
  onResetDemo,
  lastDemoActionNotice,
  contextLabel,
  moduleGuidance,
}: WorkspaceModeToolbarProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <div className="space-y-3">
      <div className="rs-surface-glass-sage rounded-2xl border px-4 py-3 sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#202B27] sm:text-sm">
            <Database className="h-4 w-4 shrink-0 text-[#174B3A]" aria-hidden="true" />
            <span className="font-semibold text-[#174B3A]">{contextLabel}</span>
            <span className="hidden text-[#65736C] sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-xs text-[#65736C]">
              {mode === 'demo'
                ? 'Sample SME Demo (temporary workspace memory, synced with Overview)'
                : 'Clean Workspace · Local entries stay in temporary session memory (not saved to backend)'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {moduleGuidance ? (
              <button
                type="button"
                onClick={() => setGuideOpen((prev) => !prev)}
                aria-expanded={guideOpen}
                className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white/85 px-2.5 text-xs font-medium text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-white whitespace-nowrap"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#347C65]" aria-hidden="true" />
                <span>Workflow guide</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    guideOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            ) : null}

            <div
              className="inline-flex rounded-xl border border-[#DDE3DD] bg-white/90 p-0.5"
              role="group"
              aria-label="Operational workspace data mode"
            >
              <button
                type="button"
                aria-pressed={mode === 'clean'}
                onClick={() => {
                  setConfirmReset(false);
                  onChangeMode('clean');
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'clean'
                    ? 'bg-[#174B3A] text-white'
                    : 'text-[#65736C] hover:text-[#202B27]'
                }`}
              >
                Clean Workspace
              </button>
              <button
                type="button"
                aria-pressed={mode === 'demo'}
                onClick={() => {
                  setConfirmReset(false);
                  onChangeMode('demo');
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'demo'
                    ? 'bg-[#174B3A] text-white'
                    : 'text-[#65736C] hover:text-[#202B27]'
                }`}
              >
                Sample SME Demo
              </button>
            </div>

            {mode === 'demo' ? (
              confirmReset ? (
                <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-2.5 py-1 text-xs">
                  <span className="font-medium text-[#202B27]">Reset sample data?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetDemo();
                      setConfirmReset(false);
                    }}
                    className="font-semibold text-[#174B3A] hover:underline"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="text-[#65736C] hover:text-[#202B27]"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-2.5 text-xs font-medium text-[#202B27] transition-colors hover:border-[#347C65] hover:text-[#174B3A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Demo</span>
                </button>
              )
            ) : null}
          </div>
        </div>

        {moduleGuidance ? (
          <CollapsiblePanel open={guideOpen}>
            <p className="mt-2.5 border-t border-[#C5D5CA] pt-2.5 text-xs leading-relaxed text-[#202B27]">
              {moduleGuidance}
            </p>
          </CollapsiblePanel>
        ) : null}
      </div>

      {lastDemoActionNotice ? (
        <AlertBanner tone="caution" title="Simulated workspace update (not saved to backend)">
          {lastDemoActionNotice}
        </AlertBanner>
      ) : null}
    </div>
  );
}

interface TablePaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (nextPage: number) => void;
}

export function TablePagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
}: TablePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems <= pageSize) {
    return null;
  }

  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(totalItems, page * pageSize);

  return (
    <div className="flex flex-col gap-2 border-t border-[#DDE3DD] bg-[#F7F6F0]/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="font-[family-name:var(--font-mono)] text-xs text-[#65736C] tabular-nums">
        Showing {startItem}–{endItem} of {totalItems} records
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#DDE3DD] bg-white px-3 text-xs font-medium text-[#202B27] transition-colors hover:border-[#347C65] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Previous</span>
        </button>
        <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#202B27] tabular-nums">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#DDE3DD] bg-white px-3 text-xs font-medium text-[#202B27] transition-colors hover:border-[#347C65] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
