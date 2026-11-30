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
