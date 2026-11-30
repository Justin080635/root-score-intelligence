import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Landmark,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { InvestmentImpactDiagram } from '../components/illustrations/InvestmentImpactDiagram';
import { WorkspaceModeToolbar } from '../components/operational/OperationalUiPrimitives';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { InfoTooltip } from '../components/ui/InfoTooltip';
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
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Investments"
        moduleGuidance="Upgrade scenarios only appraise documented losses against real equipment quotes. Toggle Sample SME Demo to inspect an illustrative Solar-Assisted Cold Storage appraisal."
      />

      {/* Surface C Showcase + 3D Cold Storage Architectural Model */}
      <Card tone="emphasis" radius="feature">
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
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E9EFE8]/90">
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
                      className={`max-w-full rounded-xl px-3.5 py-2 text-left text-xs font-semibold transition-colors sm:whitespace-nowrap ${
                        active
                          ? 'bg-[#C6D65A] text-[#174B3A]'
                          : 'border border-white/20 bg-white/10 text-white hover:bg-white/15'
                      }`}
                    >
                      {pathway.title}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl border border-white/15 bg-white/10 p-4 text-xs text-[#E9EFE8]">
                <p className="font-semibold text-white">Target loss driver: {selectedPathway.targetLoss}</p>
                <p className="mt-1 text-[#E9EFE8]/85">
                  Required logs: {selectedPathway.requiredRecords}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={`/app/inventory${modeQuerySuffix}`}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C6D65A] px-4 text-xs font-semibold text-[#174B3A] transition-colors hover:bg-[#d2e16e] whitespace-nowrap"
              >
                <span>Review Spoilage &amp; Stock Logs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={`/app/energy${modeQuerySuffix}`}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap"
              >
                <span>Check Power &amp; Diesel Records</span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[260px] border-t border-white/15 bg-[#123A2D] lg:col-span-5 lg:border-t-0 lg:border-l">
            <img
              src="/src/assets/images/solar_coldroom_model_1796031330999.jpg"
              alt="Architectural 3D cutaway render of a solar-assisted modular cold storage unit for agricultural SMEs"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="rs-surface-glass m-4 rounded-xl border p-3.5 sm:absolute sm:inset-x-4 sm:bottom-4 sm:m-0">
              <p className="text-[11px] font-semibold text-[#174B3A]">
                15 MT Solar-Assisted Cold Room Reference
              </p>
              <p className="mt-0.5 text-xs text-[#65736C]">
                {investment.hasAnalysis
                  ? `Estimated CapEx: ${investment.estimatedProjectCost} · ${investment.loanRepaymentSummary}`
                  : 'Appraisal metrics unlock once operational baseline and equipment quote are provided.'}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Scenario Comparison or Honest Baseline Prerequisites */}
      {investment.hasAnalysis && activeScenario ? (
        <Card radius="feature">
          <CardHeader
            title="Scenario & Sensitivity Appraisal (Illustrative Fixture)"
            description="Compare Base Case assumptions against a Slower Business Case (-25% savings) before discussing equipment financing."
            action={
              <div
                className="flex flex-wrap rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-1 sm:inline-flex"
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
                      className={`rounded-lg px-3 py-1.5 text-left text-xs font-semibold transition-colors sm:whitespace-nowrap ${
                        active
                          ? 'bg-[#174B3A] text-white'
                          : 'text-[#65736C] hover:text-[#174B3A]'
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-4">
                <p className="text-xs font-medium text-[#65736C]">Gross Annual Savings</p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#174B3A] tabular-nums">
                  {activeScenario.projectedSavingsAnnual}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-4">
                <p className="text-xs font-medium text-[#65736C]">Net Operating Savings</p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#174B3A] tabular-nums">
                  {activeScenario.netProjectedSavings}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-4">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-medium text-[#65736C]">Savings Coverage Ratio</p>
                  <InfoTooltip
                    label="Savings Coverage Ratio definition"
                    term={TERMINOLOGY_DICTIONARY.savings_coverage_ratio}
                  />
                </div>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#174B3A] tabular-nums">
                  {activeScenario.scrValue}
                </p>
              </div>
              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-4">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-medium text-[#65736C]">Simple Payback · NPV</p>
                  <InfoTooltip
                    label="Simple payback and NPV definition"
                    term={TERMINOLOGY_DICTIONARY.net_present_value}
                  />
                </div>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#174B3A] tabular-nums">
                  {activeScenario.paybackPeriod}
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-mono)] text-xs text-[#65736C] tabular-nums">
                  NPV: {activeScenario.npvValue}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#C5D5CA] bg-[#E9EFE8]/60 px-4 py-3 text-xs text-[#174B3A]">
              <span className="font-semibold">Scenario assumption:</span> {activeScenario.assumptionsNote}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card radius="feature">
          <CardHeader
            title="Required Inputs Before Running an Upgrade Appraisal"
            description="Root Score only evaluates equipment investments when backed by real facility records and vendor costs."
          />
          <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#174B3A]">
                  <ClipboardCheck className="h-4 w-4 text-[#347C65]" aria-hidden="true" />
                  <span>01. Confirmed Loss Baseline</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#65736C]">
                  {snapshot.spoilageRecords.length > 0 || snapshot.energyRecords.length > 0
                    ? `${snapshot.spoilageRecords.length} spoilage log(s) and ${snapshot.energyRecords.length} energy log(s) entered in session. Backend verification pending.`
                    : 'Log storage spoilage, production losses, or backup generator diesel spend for the active period.'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#174B3A]">
                  <TrendingUp className="h-4 w-4 text-[#347C65]" aria-hidden="true" />
                  <span>02. Vendor Quote &amp; CapEx</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#65736C]">
                  Attach equipment capital cost, installation scope, and expected operating maintenance from a qualified vendor.
                </p>
              </div>

              <div className="rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#174B3A]">
                  <Landmark className="h-4 w-4 text-[#347C65]" aria-hidden="true" />
                  <span>03. Proposed Financing Terms</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#65736C]">
                  Add expected debt share, tenor, and interest rate so Savings Coverage Ratio reflects realistic debt service.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upgraded Investment Impact Diagram */}
      <Card radius="feature">
        <CardHeader
          title="Investment-to-Impact Pathway"
          description="How avoidable baseline losses, capital costs, sensitivity assumptions, and financing fit relate."
        />
        <CardContent>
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
