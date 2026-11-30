import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AttentionQueueSection } from '../components/dashboard/AttentionQueueSection';
import { DataReadinessSection } from '../components/dashboard/DataReadinessSection';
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
import { VisualisationCard } from '../components/ui/ChartFrame';
import { TrendLineChart } from '../components/ui/InteractiveCharts';
import { useBusinessProfile } from '../services/businessProfileService';
import { dashboardService } from '../services/dashboardService';
import { useOperationalWorkspace } from '../services/operationalMockService';
import { workspaceService } from '../services/workspaceService';
import type { DataViewMode } from '../types/dashboard';
import { deriveAttentionItems } from '../utils/attentionItems';

type OverviewTrendView = 'yield_loss' | 'spoilage_energy';

export function OverviewPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>('q4-2026');
  const [intakeMode, setIntakeMode] = useState<IntakeDialogMode>(null);
  const [trendView, setTrendView] = useState<OverviewTrendView>('yield_loss');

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

  const activeWorkspace = useMemo(
    () => ({
      ...foundation.workspace,
      ...syncedWorkspaceIdentity,
    }),
    [foundation.workspace, syncedWorkspaceIdentity],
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

  const isIllustrative = payload.mode === 'illustrative_demo';

  return (
    <div className="space-y-6">
      {/* TOP: Clear Business Identity, Reporting Period, Data Readiness Context, & ONE Primary Action */}
      <DataReadinessSection
        workspace={activeWorkspace}
        periodId={payload.periodId}
        periods={foundation.periods}
        onPeriodChange={setSelectedPeriodId}
        periodRangeLabel={payload.periodRangeLabel}
        lastUpdatedDisplay={payload.lastUpdatedDisplay}
        viewMode={viewMode}
        onChangeViewMode={handleChangeViewMode}
        readiness={payload.readiness}
        periodLabel={payload.periodLabel}
        isIllustrative={isIllustrative}
        hasLiveOperationalRecords={payload.hasLiveOperationalRecords}
        onAddRecord={() => setIntakeMode('record')}
        onUploadData={() => setIntakeMode('upload')}
      />

      {isIllustrative ? (
        <AlertBanner
          tone="caution"
          title="Sample SME Demo Active — Illustrative Figures"
        >
          Showing pre-loaded sample data across production, storage, energy, and upgrade appraisal. Switch back to Awaiting Data above at any time for a clean starting workspace.
        </AlertBanner>
      ) : null}

      {/* ROW 1: Up to 4 Important Metric Cards */}
      <ResourcePerformanceSection
        metrics={payload.metrics}
        periodLabel={payload.periodLabel}
        isIllustrative={isIllustrative}
        hasLiveOperationalRecords={payload.hasLiveOperationalRecords}
      />

      {/* ROW 1B: Weekly Resource Efficiency & Spoilage Trend Chart */}
      <VisualisationCard
        title="Weekly efficiency & loss trajectory"
        description={
          isIllustrative
            ? 'Sample 6-week progression across cassava & maize runs (select any interval or switch series to inspect).'
            : 'Time-series efficiency trends populate once weekly production, storage, and energy records are verified by the backend.'
        }
        unitLabel={trendView === 'yield_loss' ? '% of input' : 'kg spoiled / kWh-eq per t'}
        periodLabel={payload.periodLabel}
        status={isIllustrative ? 'pending_setup' : 'awaiting_data'}
        legend={
          trendView === 'yield_loss'
            ? [
                { label: 'Production yield (%)', colorHex: '#174B3A' },
                { label: 'Avoidable loss (%)', colorHex: '#C96C55', dashed: true },
              ]
            : [
                { label: 'Storage spoilage (%)', colorHex: '#D9A441' },
                { label: 'Energy intensity (kWh-eq/t)', colorHex: '#347C65', dashed: true },
              ]
        }
        headerAction={
          <div
            className="inline-flex rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-1"
            role="tablist"
            aria-label="Overview trend metric focus"
          >
            <button
              type="button"
              role="tab"
              aria-selected={trendView === 'yield_loss'}
              onClick={() => setTrendView('yield_loss')}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                trendView === 'yield_loss'
                  ? 'bg-[#174B3A] text-white shadow-xs'
                  : 'text-[#4A5851] hover:text-[#174B3A]'
              }`}
            >
              Yield &amp; Loss
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={trendView === 'spoilage_energy'}
              onClick={() => setTrendView('spoilage_energy')}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                trendView === 'spoilage_energy'
                  ? 'bg-[#174B3A] text-white shadow-xs'
                  : 'text-[#4A5851] hover:text-[#174B3A]'
              }`}
            >
              Spoilage &amp; Energy
            </button>
          </div>
        }
        emptyHeadline="Waiting for verified multi-week records"
        emptyDescription="Missing reporting weeks are never padded with zeros. Add production batches, stock checks, and utility bills or switch to Sample Demo to preview time-series trends."
      >
        {isIllustrative ? (
          trendView === 'yield_loss' ? (
            <TrendLineChart
              ariaLabel="Weekly production yield and avoidable loss percentage trend"
              labels={['Oct W3', 'Oct W4', 'Nov W1', 'Nov W2', 'Nov W3', 'Nov W4']}
              yAxisSuffix="%"
              series={[
                {
                  id: 'yield',
                  label: 'Saleable yield',
                  color: '#174B3A',
                  unit: '%',
                  values: [71.4, 72.1, 72.8, 73.1, 73.9, 74.2],
                },
                {
                  id: 'loss',
                  label: 'Avoidable loss',
                  color: '#C96C55',
                  dashed: true,
                  unit: '%',
                  values: [10.4, 10.1, 9.8, 9.5, 9.3, 9.1],
                },
              ]}
            />
          ) : (
            <TrendLineChart
              ariaLabel="Weekly storage spoilage rate and energy intensity trend"
              labels={['Oct W3', 'Oct W4', 'Nov W1', 'Nov W2', 'Nov W3', 'Nov W4']}
              series={[
                {
                  id: 'energy',
                  label: 'Energy intensity',
                  color: '#347C65',
                  dashed: true,
                  unit: 'kWh-eq/t',
                  values: [338, 334, 329, 325, 321, 318],
                },
                {
                  id: 'spoilage',
                  label: 'Stock spoilage (x10 bps)',
                  color: '#D9A441',
                  unit: 'kg lost/10',
                  values: [39, 41, 42, 51, 49, 48],
                },
              ]}
              formatValue={(val, s) =>
                s.id === 'spoilage'
                  ? `${(val / 10).toFixed(1)}%`
                  : `${val} kWh-eq/t`
              }
            />
          )
        ) : undefined}
      </VisualisationCard>

      {/* ROW 2: Visually Engaging Resource-Flow Section + Concise Operational Attention Panel */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <OperationalFlowSection resourceFlow={payload.resourceFlow} />
        </div>
        <div className="lg:col-span-5">
          <AttentionQueueSection
            items={attentionItems}
            isIllustrative={isIllustrative}
            onAddRecord={() => setIntakeMode('record')}
          />
        </div>
      </div>

      {/* ROW 3: Insight Cards + Investment Intelligence Preview + Secondary Recent Activity */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <OperationalInsightsSection
            insights={payload.insights}
            periodLabel={payload.periodLabel}
            isIllustrative={isIllustrative}
            hasLiveOperationalRecords={payload.hasLiveOperationalRecords}
          />
        </div>
        <div className="lg:col-span-5">
          <InvestmentIntelligenceSection investment={payload.investment} />
        </div>
        <div className="lg:col-span-12">
          <RecentActivitySection
            entries={payload.recentActivity}
            periodLabel={payload.periodLabel}
            isIllustrative={isIllustrative}
            layout="horizontal"
          />
        </div>
      </div>

      <RecordIntakeDialog
        mode={intakeMode}
        isDemoActive={isIllustrative}
        onClose={() => setIntakeMode(null)}
        onSwitchMode={(nextMode) => setIntakeMode(nextMode)}
      />
    </div>
  );
}
