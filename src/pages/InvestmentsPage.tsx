import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ClipboardCheck,
  Landmark,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import operatorReviewBackdrop from '../assets/images/operator_decision_review_1796000536667.jpg';
import { InvestmentImpactDiagram } from '../components/illustrations/InvestmentImpactDiagram';
import { WorkspaceModeToolbar } from '../components/operational/OperationalUiPrimitives';
import { AlertBanner } from '../components/ui/AlertBanner';
import { LinkButton } from '../components/ui/Button';
import { Card, CardContent, CardHeader, MetricCard } from '../components/ui/Card';
import { CardCarousel } from '../components/ui/CardCarousel';
import { VisualisationCard } from '../components/ui/ChartFrame';
import { InfoTooltip } from '../components/ui/InfoTooltip';
import { AnimatedTabPanel } from '../components/ui/MotionPrimitives';
import { PageHeader } from '../components/ui/PageHeader';
import { useBusinessProfile } from '../services/businessProfileService';
import { dashboardService } from '../services/dashboardService';
import type { OperationalWorkspaceMode } from '../services/operationalContracts';
import { useOperationalWorkspace } from '../services/operationalMockService';
import { TERMINOLOGY_DICTIONARY } from '../terminology/dictionary';
import type { DataViewMode } from '../types/dashboard';

const UPGRADE_PATHWAYS = [
  {
    id: 'cold_storage',
    title: 'Solar-Assisted Cold Storage Room',
    targetLoss: 'Ambient inventory spoilage & >72h holding decay',
    requiredRecords: 'Inventory lots, ambient hold spoilage logs & cold-room diesel/grid baseline',
  },
  {
    id: 'mechanical_dryer',
    title: 'Controlled Mechanical Drying Line',
    targetLoss: 'Scorched batches, uneven moisture & weather drying delays',
    requiredRecords: 'Production batch intake/output weights, mid-line spoilage & dryer fuel logs',
  },
  {
    id: 'solar_hybrid',
    title: 'Solar-Hybrid Backup Power Transition',
    targetLoss: 'High diesel generator spend per tonne during grid outages',
    requiredRecords: 'Grid electricity (kWh) bills, diesel litres & generator run-hour logs',
  },
] as const;

export function InvestmentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlDemo = searchParams.get('mode') === 'demo';
  const { snapshot, service } = useOperationalWorkspace(urlDemo);
  const { syncedWorkspaceIdentity } = useBusinessProfile();

  const [selectedPathwayId, setSelectedPathwayId] =
    useState<(typeof UPGRADE_PATHWAYS)[number]['id']>('cold_storage');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('scen-base');

  const viewMode: DataViewMode =
    urlDemo || snapshot.mode === 'demo' ? 'illustrative_demo' : 'awaiting_data';

  const handleModeChange = (nextMode: OperationalWorkspaceMode) => {
    service.setMode(nextMode);
    const nextParams = new URLSearchParams(searchParams);
    if (nextMode === 'demo') {
      nextParams.set('mode', 'demo');
    } else {
      nextParams.delete('mode');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const payload = useMemo(
    () => dashboardService.getDashboardData('q4-2026', viewMode, snapshot),
    [viewMode, snapshot],
  );

  const investment = payload.investment;
  const isIllustrative = Boolean(investment.isIllustrative);
  const activeScenario =
    investment.scenarios.find((s) => s.id === selectedScenarioId) ??
    investment.scenarios[0];

  const selectedPathway =
    UPGRADE_PATHWAYS.find((p) => p.id === selectedPathwayId) ?? UPGRADE_PATHWAYS[0];

  const modeQuerySuffix = snapshot.mode === 'demo' ? '?mode=demo' : '';

  return (
    <div className="space-y-6">
      <PageHeader
        kicker={`${syncedWorkspaceIdentity.businessName} · Capital Appraisal`}
        title="Investments & Upgrade Scenarios"
        description="Evaluate resource-saving equipment upgrades grounded in documented operational losses, clear cost assumptions, and sensitivity checks."
        metaItems={[
          `Period: ${payload.periodLabel}`,
          isIllustrative
            ? 'Illustrative appraisal fixture'
            : 'Requires verified baseline & vendor CapEx quote',
        ]}
        secondaryMeta={payload.lastUpdatedDisplay}
        visualSrc={operatorReviewBackdrop}
        visualAlt="Operations team reviewing capital equipment appraisal"
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Investments"
        moduleGuidance="Upgrade scenarios only appraise documented losses against real equipment quotes. Toggle Sample SME Demo to inspect an illustrative Solar-Assisted Cold Storage appraisal."
      />

      {/* Deep Forest Showcase + 3D Cold Storage Architectural Model */}
      <Card tone="emphasis" radius="feature" className="overflow-hidden">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#C6D65A]">
                Equipment Upgrade Appraisal
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-[1.75rem]">
                {investment.hasAnalysis
                  ? investment.opportunityTitle
                  : 'Connect operational baselines before sizing capital upgrades'}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E9EFE8]/90 sm:text-[15px]">
                {investment.hasAnalysis
                  ? 'Explore how reducing ambient tuber spoilage translates into projected annual savings, simple payback, and debt service coverage under both base and conservative harvest months.'
                  : 'Once your production losses, storage spoilage, and energy baselines are recorded and vendor quotes are attached, the backend appraisal engine compares equipment payback and cash-flow sensitivity.'}
              </p>

              {/* Interactive pathway selector */}
              <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Select equipment upgrade focus">
                {UPGRADE_PATHWAYS.map((pathway) => {
                  const active = pathway.id === selectedPathwayId;
                  return (
                    <button
                      key={pathway.id}
                      type="button"
                      onClick={() => setSelectedPathwayId(pathway.id)}
                      aria-pressed={active}
                      className={`min-h-[40px] max-w-full rounded-xl px-3.5 py-2 text-left text-xs font-semibold transition-all sm:whitespace-nowrap ${
                        active
                          ? 'bg-[#C6D65A] text-[#174B3A] shadow-sm'
                          : 'border border-white/25 bg-white/10 text-white hover:bg-white/15'
                      }`}
                    >
                      {pathway.title}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-white/15 bg-white/10 p-4 text-[13px] text-[#E9EFE8] backdrop-blur-sm">
                <p className="font-semibold text-white">Target loss driver: {selectedPathway.targetLoss}</p>
                <p className="mt-1 text-[#E9EFE8]/90">
                  Required logs: {selectedPathway.requiredRecords}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <LinkButton
                to={`/app/inventory${modeQuerySuffix}`}
                variant="citrus"
                size="md"
              >
                <span>Review Spoilage &amp; Stock Logs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                to={`/app/energy${modeQuerySuffix}`}
                variant="ghost"
                size="md"
                className="!border !border-white/30 !bg-white/10 !text-white hover:!bg-white/20"
              >
                <span>Check Power &amp; Diesel Records</span>
              </LinkButton>
            </div>
          </div>

          <div className="relative flex min-h-[260px] flex-col justify-end border-t border-white/15 bg-[#123A2D] lg:col-span-5 lg:border-t-0 lg:border-l">
            <img
              src="/src/assets/images/solar_coldroom_model_1796031330999.jpg"
              alt="Architectural 3D cutaway render of a solar-assisted modular cold storage unit for agricultural SMEs"
              referrerPolicy="no-referrer"
              className="h-64 w-full object-cover lg:absolute lg:inset-0 lg:h-full"
            />
            <div className="rs-surface-glass relative m-4 rounded-xl border p-3.5 sm:m-5">
              <p className="text-xs font-semibold text-[#174B3A]">
                15 MT Solar-Assisted Cold Room Reference
              </p>
              <p className="mt-0.5 text-xs text-[#4A5851]">
                {investment.hasAnalysis
                  ? `Estimated CapEx: ${investment.estimatedProjectCost} · ${investment.loanRepaymentSummary}`
                  : 'Appraisal metrics unlock once operational baseline and equipment quote are provided.'}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Browseable Upgrade Focus Carousel */}
      <Card tone="warm" radius="feature" className="p-5 sm:p-6">
        <CardCarousel
          items={[...UPGRADE_PATHWAYS]}
          getKey={(p) => p.id}
          ariaLabel="Equipment upgrade pathways carousel"
          slideClassName="basis-[88%] sm:basis-[56%] lg:basis-[44%]"
          headerLeft={
            <div>
              <h2 className="text-[18px] font-bold tracking-tight text-[#174B3A]">
                Common equipment upgrade options
              </h2>
              <p className="text-[13px] text-[#4A5851]">
                Select any option to inspect which business records substantiate the case.
              </p>
            </div>
          }
          renderItem={(pathway) => {
            const active = pathway.id === selectedPathwayId;
            return (
              <button
                type="button"
                onClick={() => setSelectedPathwayId(pathway.id)}
                className={`flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                  active
                    ? 'rs-surface-feature border-[#174B3A] shadow-sm'
                    : 'border-[#DDE3DD] bg-white/85 hover:border-[#347C65]/45'
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-md px-2.5 py-0.5 text-xs font-semibold ${
                      active ? 'bg-[#174B3A] text-[#C6D65A]' : 'bg-[#E9EFE8] text-[#174B3A]'
                    }`}
                  >
                    {active ? 'Selected focus' : 'Upgrade option'}
                  </span>
                  <h3 className="mt-2.5 text-base font-semibold text-[#174B3A]">
                    {pathway.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#4A5851]">
                    <strong className="text-[#202B27]">Addresses:</strong> {pathway.targetLoss}
                  </p>
                </div>
                <p className="mt-3 border-t border-[#E9EFE8] pt-3 text-xs text-[#4A5851]">
                  <strong className="text-[#174B3A]">Backed by:</strong> {pathway.requiredRecords}
                </p>
              </button>
            );
          }}
        />
      </Card>

      {/* Scenario Comparison or Honest Baseline Prerequisites */}
      {investment.hasAnalysis && activeScenario ? (
        <Card tone="default" radius="feature" className="overflow-hidden">
          <CardHeader
            title="Scenario & Sensitivity Appraisal (Illustrative Fixture)"
            description="Compare Base Case assumptions against a Slower Business Case (-25% savings) before discussing equipment financing."
            action={
              <div
                className="flex flex-wrap rounded-xl border border-[#DDE3DD] bg-[#E9EFE8]/60 p-1 sm:inline-flex"
                role="tablist"
                aria-label="Investment sensitivity scenario"
              >
                {investment.scenarios.map((scen) => {
                  const active = scen.id === activeScenario.id;
                  return (
                    <button
                      key={scen.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedScenarioId(scen.id)}
                      className={`min-h-[34px] rounded-lg px-3 py-1.5 text-left text-xs font-semibold transition-all sm:whitespace-nowrap ${
                        active
                          ? 'bg-[#174B3A] text-white shadow-xs'
                          : 'text-[#4A5851] hover:text-[#174B3A]'
                      }`}
                    >
                      {scen.scenarioName}
                    </button>
                  );
                })}
              </div>
            }
          />
          <CardContent className="space-y-5">
            <AnimatedTabPanel activeKey={activeScenario.id}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                  label="Gross Annual Savings"
                  value={activeScenario.projectedSavingsAnnual}
                  tone="warm"
                  accentColor="forest"
                />
                <MetricCard
                  label="Net Operating Savings"
                  value={activeScenario.netProjectedSavings}
                  tone="warm"
                  accentColor="citrus"
                />
                <MetricCard
                  label="Savings Coverage Ratio"
                  value={activeScenario.scrValue}
                  tone="warm"
                  accentColor="forest"
                  headerRight={
                    <InfoTooltip
                      label="Savings Coverage Ratio definition"
                      term={TERMINOLOGY_DICTIONARY.savings_coverage_ratio}
                    />
                  }
                />
                <MetricCard
                  label="Simple Payback · NPV"
                  value={activeScenario.paybackPeriod}
                  context={`NPV: ${activeScenario.npvValue}`}
                  tone="warm"
                  accentColor="harvest"
                  headerRight={
                    <InfoTooltip
                      label="Simple payback and NPV definition"
                      term={TERMINOLOGY_DICTIONARY.net_present_value}
                    />
                  }
                />
              </div>
            </AnimatedTabPanel>

            {investment.scenarios.length > 1 ? (
              <VisualisationCard
                title="Normal vs cautious savings comparison"
                description="Side-by-side comparison of expected net annual savings and loan payment coverage across operating scenarios."
                unitLabel="NGN / yr & SCR"
                periodLabel={payload.periodLabel}
                legend={[
                  { label: 'Base case', colorHex: '#174B3A' },
                  { label: 'Conservative case', colorHex: '#D9A441' },
                ]}
              >
                <div className="space-y-4">
                  {investment.scenarios.map((scen, idx) => {
                    const isCurrent = scen.id === activeScenario.id;
                    return (
                      <button
                        key={scen.id}
                        type="button"
                        onClick={() => setSelectedScenarioId(scen.id)}
                        className={`block w-full rounded-xl border p-4 text-left transition-all ${
                          isCurrent
                            ? 'border-[#174B3A] bg-[#E9EFE8]/65 shadow-xs'
                            : 'border-[#DDE3DD] bg-[#FAF9F5] hover:border-[#347C65]/40'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#174B3A]">
                            {scen.scenarioName}
                          </span>
                          <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#174B3A] tabular-nums">
                            Net {scen.netProjectedSavings} · SCR {scen.scrValue} · {scen.paybackPeriod}
                          </span>
                        </div>
                        <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#E9EFE8]">
                          <div
                            className="h-full rounded-full transition-[width] duration-300"
                            style={{
                              width: idx === 0 ? '88%' : '62%',
                              background:
                                idx === 0
                                  ? 'linear-gradient(90deg, #174B3A 0%, #347C65 100%)'
                                  : 'linear-gradient(90deg, #D9A441 0%, #E7BE6A 100%)',
                            }}
                          />
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#4A5851]">
                          {scen.assumptionsNote}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </VisualisationCard>
            ) : null}

            <div className="rounded-xl border border-[#C5D5CA] bg-[#E9EFE8]/60 px-4 py-3 text-[13px] text-[#174B3A]">
              <span className="font-semibold">Active case assumption:</span> {activeScenario.assumptionsNote}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card tone="default" radius="feature" className="overflow-hidden">
          <CardHeader
            title="Required Inputs Before Running an Upgrade Appraisal"
            description="Root Score only evaluates equipment investments when backed by real facility records and vendor costs."
          />
          <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#174B3A]">
                  <ClipboardCheck className="h-4 w-4 text-[#174B3A]" aria-hidden="true" />
                  <span>01. Confirmed Loss Baseline</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#4A5851]">
                  {snapshot.spoilageRecords.length > 0 || snapshot.energyRecords.length > 0
                    ? `${snapshot.spoilageRecords.length} spoilage ${snapshot.spoilageRecords.length === 1 ? 'record' : 'records'} and ${snapshot.energyRecords.length} energy ${snapshot.energyRecords.length === 1 ? 'record' : 'records'} entered in session. Backend verification pending.`
                    : 'Log storage spoilage, production losses, or backup generator diesel spend for the active period.'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#174B3A]">
                  <TrendingUp className="h-4 w-4 text-[#174B3A]" aria-hidden="true" />
                  <span>02. Vendor Quote &amp; CapEx</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5851]">
                  Attach equipment capital cost, installation scope, and expected operating maintenance from a qualified vendor.
                </p>
              </div>

              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#174B3A]">
                  <Landmark className="h-4 w-4 text-[#174B3A]" aria-hidden="true" />
                  <span>03. Proposed Financing Terms</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5851]">
                  Add expected debt share, tenor, and interest rate so Savings Coverage Ratio reflects realistic debt service.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Investment Impact Pathway Diagram */}
      <Card tone="glass" radius="feature" className="overflow-hidden">
        <CardHeader
          title="Investment-to-Impact Pathway"
          description="How avoidable baseline losses, capital costs, sensitivity assumptions, and financing fit relate."
        />
        <CardContent className="bg-white/75">
          <InvestmentImpactDiagram
            isIllustrative={isIllustrative}
            capexDisplay={investment.hasAnalysis ? investment.estimatedProjectCost : undefined}
            savingsDisplay={
              investment.hasAnalysis && activeScenario
                ? activeScenario.netProjectedSavings
                : undefined
            }
            paybackDisplay={
              investment.hasAnalysis && activeScenario
                ? `Payback: ${activeScenario.paybackPeriod}`
                : undefined
            }
          />
        </CardContent>
      </Card>

      <AlertBanner tone="caution" title="Important financial appraisal boundary">
        <span className="inline-flex items-start gap-2">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B47E19]" aria-hidden="true" />
          <span>
            Modeled payback, NPV, and Savings Coverage Ratio (SCR) are decision-support estimates derived from explicit assumptions. They are never guaranteed financial returns, formal lender Debt Service Coverage Ratios (DSCR), credit scores, or loan approvals.
          </span>
        </span>
      </AlertBanner>
    </div>
  );
}
