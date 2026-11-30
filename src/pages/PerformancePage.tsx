import { useMemo, useState } from 'react';
import {
  ChevronDown,
  Factory,
  Gauge,
  Package,
  Zap,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import claritySculpture from '../assets/images/clarity_stack_sculpture_1796031329639.jpg';
import { EnergyBalanceDiagram } from '../components/illustrations/EnergyBalanceDiagram';
import { MaterialFlowDiagram } from '../components/illustrations/MaterialFlowDiagram';
import { SpoilagePathwayDiagram } from '../components/illustrations/SpoilagePathwayDiagram';
import { WorkspaceModeToolbar } from '../components/operational/OperationalUiPrimitives';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, InteractiveCard } from '../components/ui/Card';
import { InfoTooltip } from '../components/ui/InfoTooltip';
import { AnimatedTabPanel, CollapsiblePanel } from '../components/ui/MotionPrimitives';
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

const PILLAR_ACCENTS: Record<
  string,
  { bar: string; valueText: string; badge: string }
> = {
  production_yield: {
    bar: 'from-[#174B3A] via-[#347C65] to-transparent',
    valueText: 'text-[#174B3A]',
    badge: 'bg-[#E9EFE8] text-[#174B3A]',
  },
  avoidable_loss_rate: {
    bar: 'from-[#C96C55] via-[#C96C55]/50 to-transparent',
    valueText: 'text-[#8F3824]',
    badge: 'bg-[#FBF0ED] text-[#8F3824]',
  },
  inventory_spoilage_rate: {
    bar: 'from-[#D9A441] via-[#D9A441]/50 to-transparent',
    valueText: 'text-[#6E4B0A]',
    badge: 'bg-[#FDF7EA] text-[#6E4B0A]',
  },
  energy_intensity: {
    bar: 'from-[#C6D65A] via-[#347C65] to-transparent',
    valueText: 'text-[#174B3A]',
    badge: 'bg-[#E9EFE8] text-[#174B3A]',
  },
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
        visualSrc={claritySculpture}
        visualAlt="Architectural layered blocks representing material and energy balance"
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Resource Performance"
        moduleGuidance="Resource indicators below remain cleanly blank until verified operational records are processed by the backend intelligence engine. Switch to Sample SME Demo to inspect the analytical layout with illustrative figures."
      />

      {/* Upstream Operational Readiness Strip */}
      <section aria-label="Upstream operational data feeds">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <InteractiveCard
            to={`/app/operations${modeQuerySuffix}`}
            tone="glass"
            eyebrow="Production input & output"
            title={`${operationalCounts.production} ${operationalCounts.production === 1 ? 'batch logged' : 'batches logged'}`}
            description="Material intake, saleable goods & normal by-products"
            icon={<Factory className="h-4.5 w-4.5" aria-hidden="true" />}
            ctaLabel="Open Operations"
          />

          <InteractiveCard
            to={`/app/inventory${modeQuerySuffix}`}
            tone="glass"
            eyebrow="Inventory & spoilage"
            title={`${operationalCounts.inventory} ${operationalCounts.inventory === 1 ? 'lot' : 'lots'} · ${operationalCounts.spoilage} spoilage`}
            description="Storage ageing, stock counts & warehouse write-offs"
            icon={<Package className="h-4.5 w-4.5" aria-hidden="true" />}
            ctaLabel="Open Inventory"
          />

          <InteractiveCard
            to={`/app/energy${modeQuerySuffix}`}
            tone="glass"
            eyebrow="Power & thermal fuel"
            title={`${operationalCounts.energy} ${operationalCounts.energy === 1 ? 'record logged' : 'records logged'}`}
            description="Grid kWh, diesel litres & dryer fuel logs kept distinct"
            icon={<Zap className="h-4.5 w-4.5" aria-hidden="true" />}
            ctaLabel="Open Energy"
          />
        </div>
      </section>

      {/* Four Principal Analytical Pillars */}
      <Card tone="default" radius="feature" className="overflow-hidden">
        <CardHeader
          title="Four Core Resource Pillars"
          description={
            isIllustrative
              ? 'Illustrative static analytical preview showing how verified records translate into efficiency indicators.'
              : 'Indicators await period completion and backend analytical engine execution.'
          }
          action={
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0] px-3 py-1 text-xs font-semibold text-[#174B3A]">
              <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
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
              const accent = PILLAR_ACCENTS[metric.id] ?? {
                bar: 'from-[#347C65] via-[#B9CDC4] to-transparent',
                valueText: 'text-[#174B3A]',
                badge: 'bg-[#E9EFE8] text-[#174B3A]',
              };

              return (
                <article
                  key={metric.id}
                  className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-5 transition-all hover:border-[#347C65]/50 hover:bg-white"
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accent.bar}`}
                    aria-hidden="true"
                  />

                  <div className="pt-0.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-base font-semibold text-[#174B3A]">
                            {term?.userLabel ?? metric.name}
                          </h3>
                          {term ? (
                            <InfoTooltip
                              label={`Technical definition for ${metric.name}`}
                              term={term}
                            />
                          ) : null}
                        </div>
                        <p className="mt-0.5 text-xs text-[#4A5851]">
                          {metric.name} · {metric.periodLabel}
                        </p>
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                          isIllustrative ? accent.badge : 'bg-[#E9EFE8]/60 text-[#4A5851]'
                        }`}
                      >
                        {isIllustrative ? 'Sample preview' : 'Awaiting backend'}
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span
                        className={`font-[family-name:var(--font-mono)] text-[2rem] leading-none font-semibold tabular-nums ${
                          isIllustrative ? accent.valueText : 'text-[#202B27]'
                        }`}
                      >
                        {metric.valueDisplay}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#4A5851]">
                        {metric.unitDisplay}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#202B27]">
                      {metric.explanation}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#DDE3DD] pt-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-[#4A5851]">{metric.coverageNote}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setExpandedPillarId(isExpanded ? null : metric.id)
                        }
                        aria-expanded={isExpanded}
                        className="text-[#174B3A]"
                      >
                        <span>{isExpanded ? 'Hide methodology' : 'How it is calculated'}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </Button>
                    </div>

                    <CollapsiblePanel open={isExpanded}>
                      {term ? (
                        <div className="mt-3 space-y-2 rounded-xl border border-[#DDE3DD] bg-white p-3.5 text-xs">
                          <p className="font-semibold text-[#174B3A]">
                            {term.technicalDetail.formalDefinition}
                          </p>
                          <p className="font-[family-name:var(--font-mono)] text-xs text-[#202B27]">
                            Formula: {term.technicalDetail.calculationBasis}
                          </p>
                          <p className="text-[#4A5851]">{term.technicalDetail.assumptionsNote}</p>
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
      <Card tone="glass" radius="feature" className="overflow-hidden">
        <CardHeader
          title="Operational Pathway & Balance Models"
          description="Explore how raw inputs, storage holding, and utility carriers connect before savings opportunities are appraised."
          action={
            <div
              className="flex flex-wrap rounded-xl border border-[#174B3A]/15 bg-white/90 p-1 sm:inline-flex"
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
                    className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-[#174B3A] text-white shadow-xs'
                        : 'text-[#4A5851] hover:text-[#174B3A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          }
        />
        <CardContent className="bg-white/75">
          <AnimatedTabPanel activeKey={diagramTab}>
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
          </AnimatedTabPanel>
        </CardContent>
      </Card>

      <AlertBanner tone="info" title="Analytical boundary & unit honesty">
        Frontend forms collect clean operational weights and energy carriers in session memory without running yield, thermal conversion, or loss equations locally. Approved backend services compute verified performance indicators once connected.
      </AlertBanner>
    </div>
  );
}
