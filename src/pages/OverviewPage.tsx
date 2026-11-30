import { useMemo, useState } from 'react';
import { CalendarRange, FileSpreadsheet, PlusCircle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { AttentionQueueSection } from '../components/dashboard/AttentionQueueSection';
import { DataReadinessSection } from '../components/dashboard/DataReadinessSection';
import { ExploreBusinessSection } from '../components/dashboard/ExploreBusinessSection';
import { InvestmentIntelligenceSection } from '../components/dashboard/InvestmentIntelligenceSection';
import { OperationalFlowSection } from '../components/dashboard/OperationalFlowSection';
import { OperationalInsightsSection } from '../components/dashboard/OperationalInsightsSection';
import { RecentActivitySection } from '../components/dashboard/RecentActivitySection';
import {
  type IntakeDialogMode,
  RecordIntakeDialog,
} from '../components/dashboard/RecordIntakeDialog';
import { ResourcePerformanceSection } from '../components/dashboard/ResourcePerformanceSection';
import { AlertBanner } from '../components/ui/AlertBanner';
import { FormField, SelectInput } from '../components/ui/FormElements';
import { PageHeader } from '../components/ui/PageHeader';
import { useBusinessProfile } from '../services/businessProfileService';
import { dashboardService } from '../services/dashboardService';
import { useOperationalWorkspace } from '../services/operationalMockService';
import { workspaceService } from '../services/workspaceService';
import type { DataViewMode } from '../types/dashboard';
import { deriveAttentionItems } from '../utils/attentionItems';

export function OverviewPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>('q4-2026');
  const [intakeMode, setIntakeMode] = useState<IntakeDialogMode>(null);

  const urlDemo = searchParams.get('mode') === 'demo';
  const { snapshot, service } = useOperationalWorkspace(urlDemo);

  const viewMode: DataViewMode =
    urlDemo || snapshot.mode === 'demo' ? 'illustrative_demo' : 'awaiting_data';

  const handleChangeViewMode = (nextMode: DataViewMode) => {
    service.setMode(nextMode === 'illustrative_demo' ? 'demo' : 'clean');
    const nextParams = new URLSearchParams(searchParams);
    if (nextMode === 'illustrative_demo') {
      nextParams.set('mode', 'demo');
    } else {
      nextParams.delete('mode');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const { syncedWorkspaceIdentity } = useBusinessProfile();

  const foundation = useMemo(
    () => workspaceService.getOverviewFoundation(selectedPeriodId),
    [selectedPeriodId],
  );

  const payload = useMemo(
    () =>
      dashboardService.getDashboardData(selectedPeriodId, viewMode, snapshot),
    [selectedPeriodId, viewMode, snapshot],
  );

  const attentionItems = useMemo(
    () => deriveAttentionItems(payload),
    [payload],
  );

  const periodSelectOptions = foundation.periods.map((period) => ({
    value: period.id,
    label: period.label,
  }));

  const isIllustrative = payload.mode === 'illustrative_demo';

  return (
    <div className="space-y-6">
      {/* A. Business Identity & Reporting Period (Concise Level 1 Header) */}
      <PageHeader
        kicker={`${syncedWorkspaceIdentity.businessName} · ${syncedWorkspaceIdentity.workspaceReferenceId}`}
        title="Business Overview"
        description="Track how complete your records are, see where materials and energy go, and spot what needs attention next."
        secondaryMeta={payload.lastUpdatedDisplay}
        actions={
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIntakeMode('record')}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] whitespace-nowrap"
              >
                <PlusCircle className="h-4 w-4" aria-hidden="true" />
                <span>Add Record</span>
              </button>
              <button
                type="button"
                onClick={() => setIntakeMode('upload')}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#DDE3DD] bg-white px-4 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] whitespace-nowrap"
              >
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                <span>Upload Data</span>
              </button>
            </div>

            <div className="w-full min-w-[220px] sm:w-56">
              <FormField
                id="reporting-period-select"
                label="Reporting Period"
              >
                <SelectInput
                  id="reporting-period-select"
                  value={payload.periodId}
                  onChange={(e) => setSelectedPeriodId(e.target.value)}
                  options={periodSelectOptions}
                />
              </FormField>
            </div>
          </div>
        }
      />

      {/* Active Period & View State Bar (Surface B) */}
      <div className="rs-surface-glass-sage flex flex-col gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#202B27]">
          <CalendarRange
            className="h-4 w-4 shrink-0 text-[#174B3A]"
            aria-hidden="true"
          />
          <span className="font-semibold text-[#174B3A]">
            {payload.periodLabel}
          </span>
          <span className="text-[#65736C]" aria-hidden="true">
            ·
          </span>
          <span className="font-[family-name:var(--font-mono)] text-xs text-[#202B27] tabular-nums">
            {payload.periodRangeLabel}
          </span>
        </div>

        <div
          className="inline-flex self-start rounded-xl border border-[#DDE3DD] bg-white/90 p-0.5 sm:self-auto"
          role="group"
          aria-label="Dashboard data display state"
        >
          <button
            type="button"
            aria-pressed={viewMode === 'awaiting_data'}
            onClick={() => handleChangeViewMode('awaiting_data')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              viewMode === 'awaiting_data'
                ? 'bg-[#174B3A] text-white'
                : 'text-[#65736C] hover:text-[#202B27]'
            }`}
          >
            Awaiting Data
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'illustrative_demo'}
            onClick={() => handleChangeViewMode('illustrative_demo')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              viewMode === 'illustrative_demo'
                ? 'bg-[#174B3A] text-white'
                : 'text-[#65736C] hover:text-[#202B27]'
            }`}
          >
            Illustrative Example
          </button>
        </div>
      </div>

      {isIllustrative ? (
        <AlertBanner
          tone="caution"
          title="You are viewing sample example numbers (not your business records)"
        >
          These example figures show how the dashboard looks once real production,
          stock, and power logs are added. Switch back to Awaiting Data to see
          the clean starting workspace.
        </AlertBanner>
      ) : null}

      {/* B. Business Information Status (Unified Readiness + Evidence Limitations) */}
      <DataReadinessSection
        readiness={payload.readiness}
        periodLabel={payload.periodLabel}
        isIllustrative={isIllustrative}
        hasLiveOperationalRecords={payload.hasLiveOperationalRecords}
        onAddRecord={() => setIntakeMode('record')}
      />

      {/* C. Business Performance at a Glance */}
      <ResourcePerformanceSection
        metrics={payload.metrics}
        periodLabel={payload.periodLabel}
        isIllustrative={isIllustrative}
        hasLiveOperationalRecords={payload.hasLiveOperationalRecords}
      />

      {/* D. What Needs Your Attention? (Deduplicated Priority Queue) */}
      <AttentionQueueSection
        items={attentionItems}
        isIllustrative={isIllustrative}
        onAddRecord={() => setIntakeMode('record')}
      />

      {/* E. Explore Your Business (6 Clear Module Pathways) */}
      <ExploreBusinessSection isDemoActive={isIllustrative} />

      {/* F. Deeper Analysis & Records (Level 2 Previews + Expandable Level 3 Detail) */}
      <section aria-labelledby="secondary-analysis-heading" className="space-y-5 pt-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[#DDE3DD] pt-6">
          <h2
            id="secondary-analysis-heading"
            className="text-lg font-semibold tracking-tight text-[#202B27]"
          >
            Deeper Analysis &amp; Records
          </h2>
          <p className="text-xs text-[#65736C]">
            Compact summaries below—expand any section for diagrams, scenario tables, or log entries.
          </p>
        </div>

        <OperationalFlowSection resourceFlow={payload.resourceFlow} />

        <OperationalInsightsSection
          insights={payload.insights}
          periodLabel={payload.periodLabel}
          isIllustrative={isIllustrative}
          hasLiveOperationalRecords={payload.hasLiveOperationalRecords}
        />

        <InvestmentIntelligenceSection investment={payload.investment} />

        <RecentActivitySection
          entries={payload.recentActivity}
          periodLabel={payload.periodLabel}
          isIllustrative={isIllustrative}
        />
      </section>

      <RecordIntakeDialog
        mode={intakeMode}
        isDemoActive={isIllustrative}
        onClose={() => setIntakeMode(null)}
        onSwitchMode={(nextMode) => setIntakeMode(nextMode)}
      />
    </div>
  );
}
