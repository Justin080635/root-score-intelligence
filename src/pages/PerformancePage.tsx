import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Factory,
  Gauge,
  Package,
  Zap,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { EnergyBalanceDiagram } from '../components/illustrations/EnergyBalanceDiagram';
import { MaterialFlowDiagram } from '../components/illustrations/MaterialFlowDiagram';
import { SpoilagePathwayDiagram } from '../components/illustrations/SpoilagePathwayDiagram';
import { WorkspaceModeToolbar } from '../components/operational/OperationalUiPrimitives';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { InfoTooltip } from '../components/ui/InfoTooltip';
import { CollapsiblePanel } from '../components/ui/MotionPrimitives';
import { PageHeader } from '../components/ui/PageHeader';
import { useBusinessProfile } from '../services/businessProfileService';
import { dashboardService } from '../services/dashboardService';
import type { OperationalWorkspaceMode } from '../services/operationalContracts';
import { useOperationalWorkspace } from '../services/operationalMockService';
import { TERMINOLOGY_DICTIONARY, type TerminologyKey } from '../terminology/dictionary';
import type { DataViewMode } from '../types/dashboard';

type VisualDiagramTab = 'material_flow' | 'spoilage_pathway' | 'energy_balance';

const PILLAR_TERMINOLOGY_KEYS: Record<string, TerminologyKey> = {
  avoidable_loss_rate: 'avoidable_loss_rate',
  production_yield: 'production_yield',
  inventory_spoilage_rate: 'inventory_spoilage_rate',
  energy_intensity: 'energy_intensity',
};

export function PerformancePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlDemo = searchParams.get('mode') === 'demo';
  const { snapshot, service } = useOperationalWorkspace(urlDemo);
  const { syncedWorkspaceIdentity } = useBusinessProfile();

  const [diagramTab, setDiagramTab] = useState<VisualDiagramTab>('material_flow');
  const [expandedPillarId, setExpandedPillarId] = useState<string | null>(null);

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

  const isIllustrative = payload.mode === 'illustrative_demo';

  const operationalCounts = {
    production: snapshot.productionRecords.length,
    inventory: snapshot.inventoryItems.length,
    spoilage: snapshot.spoilageRecords.length,
    energy: snapshot.energyRecords.length,
  };

  const modeQuerySuffix = snapshot.mode === 'demo' ? '?mode=demo' : '';

  return (
    <div className="space-y-6">
      <PageHeader
        kicker={`${syncedWorkspaceIdentity.businessName} · Analytical Intelligence`}
        title="Resource Performance"
        description="Inspect material efficiency, yield, storage spoilage, and unit energy intensity across your logged operations."
        metaItems={[
          `Period: ${payload.periodLabel}`,
          isIllustrative
            ? 'Illustrative demo indicators active'
            : operationalCounts.production + operationalCounts.inventory + operationalCounts.energy > 0
              ? 'Operational logs entered · Backend analytical run pending'
              : 'Awaiting operational logs',
        ]}
        secondaryMeta={payload.lastUpdatedDisplay}
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Resource Performance"
        moduleGuidance="Resource indicators below remain cleanly blank until verified operational records are processed by the backend intelligence engine. Switch to Sample SME Demo to inspect the analytical layout with illustrative figures."
      />

      {/* Upstream Operational Readiness Strip (Level 1) */}
      <section aria-label="Upstream operational data feeds">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            to={`/app/operations${modeQuerySuffix}`}
            className="group rounded-2xl border border-[#DDE3DD] bg-white p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#347C65]/60 hover:shadow-[0_10px_28px_rgba(23,75,58,0.08)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#347C65]">Production Input &amp; Output</p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#174B3A] tabular-nums">
                  {operationalCounts.production}{' '}
                  <span className="text-sm font-normal text-[#65736C]">
                    batch{operationalCounts.production === 1 ? '' : 'es'}
                  </span>
                </p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E9EFE8] text-[#174B3A] transition-colors group-hover:bg-[#174B3A] group-hover:text-white">
                <Factory className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2.5 flex items-center justify-between text-xs text-[#65736C]">
              <span>Material intake, saleable goods &amp; by-products</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#347C65]" aria-hidden="true" />
            </p>
          </Link>

          <Link
            to={`/app/inventory${modeQuerySuffix}`}
            className="group rounded-2xl border border-[#DDE3DD] bg-white p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#347C65]/60 hover:shadow-[0_10px_28px_rgba(23,75,58,0.08)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#347C65]">Inventory &amp; Spoilage</p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#174B3A] tabular-nums">
                  {operationalCounts.inventory}{' '}
                  <span className="text-sm font-normal text-[#65736C]">
                    lot{operationalCounts.inventory === 1 ? '' : 's'} · {operationalCounts.spoilage} spoilage
                  </span>
                </p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E9EFE8] text-[#174B3A] transition-colors group-hover:bg-[#174B3A] group-hover:text-white">
                <Package className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2.5 flex items-center justify-between text-xs text-[#65736C]">
              <span>Storage ageing, stock counts &amp; write-offs</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#347C65]" aria-hidden="true" />
            </p>
          </Link>

          <Link
            to={`/app/energy${modeQuerySuffix}`}
            className="group rounded-2xl border border-[#DDE3DD] bg-white p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#347C65]/60 hover:shadow-[0_10px_28px_rgba(23,75,58,0.08)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#347C65]">Power &amp; Thermal Fuel</p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#174B3A] tabular-nums">
                  {operationalCounts.energy}{' '}
                  <span className="text-sm font-normal text-[#65736C]">
                    record{operationalCounts.energy === 1 ? '' : 's'}
                  </span>
                </p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E9EFE8] text-[#174B3A] transition-colors group-hover:bg-[#174B3A] group-hover:text-white">
                <Zap className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2.5 flex items-center justify-between text-xs text-[#65736C]">
              <span>Grid kWh, diesel litres &amp; dryer fuel logs</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#347C65]" aria-hidden="true" />
            </p>
          </Link>
        </div>
      </section>

      {/* Level 2: Four Principal Analytical Pillars */}
      <Card radius="feature">
        <CardHeader
          title="Four Core Resource Pillars"
          description={
            isIllustrative
              ? 'Illustrative static analytical preview showing how verified records translate into efficiency indicators.'
              : 'Indicators await period completion and backend analytical engine execution.'
          }
          action={
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#65736C]">
              <Gauge className="h-3.5 w-3.5 text-[#347C65]" aria-hidden="true" />
              <span>{isIllustrative ? 'Illustrative Demo' : 'Analysis not yet available'}</span>
            </span>
          }
        />
        <CardContent>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {payload.metrics.map((metric) => {
              const termKey = PILLAR_TERMINOLOGY_KEYS[metric.id];
              const term = termKey ? TERMINOLOGY_DICTIONARY[termKey] : undefined;
              const isExpanded = expandedPillarId === metric.id;

              return (
                <article
                  key={metric.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-5 transition-colors hover:border-[#347C65]/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-sm font-semibold text-[#174B3A]">
                            {term?.userLabel ?? metric.name}
                          </h3>
                          {term ? (
                            <InfoTooltip
                              label={`Technical definition for ${metric.name}`}
                              term={term}
                            />
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-xs text-[#65736C]">
                          {metric.name} · {metric.periodLabel}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#65736C] whitespace-nowrap">
                        {isIllustrative ? 'Sample preview' : 'Awaiting backend'}
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-[family-name:var(--font-mono)] text-[28px] leading-none font-semibold text-[#174B3A] tabular-nums">
                        {metric.valueDisplay}
                      </span>
                      <span className="text-xs text-[#65736C]">{metric.unitDisplay}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#202B27]">
                      {metric.explanation}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#DDE3DD] pt-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-[#65736C]">{metric.coverageNote}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPillarId(isExpanded ? null : metric.id)
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65]"
                      >
                        <span>{isExpanded ? 'Hide methodology' : 'How it is calculated'}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <CollapsiblePanel open={isExpanded}>
                      {term ? (
                        <div className="mt-3 space-y-2 rounded-xl border border-[#DDE3DD] bg-white p-3.5 text-xs">
                          <p className="font-semibold text-[#174B3A]">
                            {term.technicalDetail.formalDefinition}
                          </p>
                          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#202B27]">
                            Formula: {term.technicalDetail.calculationBasis}
                          </p>
                          <p className="text-[#65736C]">{term.technicalDetail.assumptionsNote}</p>
                        </div>
                      ) : null}
                    </CollapsiblePanel>
                  </div>
                </article>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Interactive Analytical Diagram Switcher */}
      <Card radius="feature">
        <CardHeader
          title="Operational Pathway & Balance Models"
          description="Explore how raw inputs, storage holding, and utility carriers connect before savings opportunities are appraised."
          action={
            <div
              className="inline-flex rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-1"
              role="tablist"
              aria-label="Analytical diagram view"
            >
              {(
                [
                  { id: 'material_flow', label: 'Material Flow' },
                  { id: 'spoilage_pathway', label: 'Storage & Spoilage' },
                  { id: 'energy_balance', label: 'Energy Mix' },
                ] as const
              ).map((tab) => {
                const active = diagramTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDiagramTab(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#174B3A] text-white'
                        : 'text-[#65736C] hover:text-[#174B3A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          }
        />
        <CardContent>
          {diagramTab === 'material_flow' ? (
            <MaterialFlowDiagram flow={payload.resourceFlow} />
          ) : null}
          {diagramTab === 'spoilage_pathway' ? (
            <SpoilagePathwayDiagram
              isIllustrative={isIllustrative}
              lotCount={operationalCounts.inventory}
              spoilageCount={operationalCounts.spoilage}
            />
          ) : null}
          {diagramTab === 'energy_balance' ? (
            <EnergyBalanceDiagram
              isIllustrative={isIllustrative}
              recordCount={operationalCounts.energy}
            />
          ) : null}
        </CardContent>
      </Card>

      <AlertBanner tone="info" title="Analytical boundary & unit honesty">
        Frontend forms collect clean operational weights and energy carriers in session memory without running yield, thermal conversion, or loss equations locally. Approved backend services compute verified performance indicators once connected.
      </AlertBanner>
    </div>
  );
}
