import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DEMO_ENERGY_RECORDS, DEMO_INVENTORY_ITEMS, DEMO_PRODUCTION_RECORDS } from '../../data/operationalDemo';
import { DEFAULT_WORKSPACE_IDENTITY } from '../../data/workspacePreview';
import { dashboardService } from '../../services/dashboardService';
import { STORAGE_LOCATION_LABELS } from '../../utils/operationalValidation';
import { OperationalFlowSection } from '../dashboard/OperationalFlowSection';
import { ResourcePerformanceSection } from '../dashboard/ResourcePerformanceSection';
import { LinkButton } from '../ui/Button';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { ComparisonBarChart, TrendLineChart } from '../ui/InteractiveCharts';
import { AnimatedTabPanel } from '../ui/MotionPrimitives';

type ProductTab = 'performance' | 'production' | 'inventory' | 'energy';

export function ProductExperienceSection() {
  const [activeTab, setActiveTab] = useState<ProductTab>('performance');

  const demoPayload = useMemo(
    () => dashboardService.getDashboardData('q4-2026', 'illustrative_demo'),
    [],
  );

  const energyTotals = useMemo(() => {
    let kwh = 0;
    let kwhSpend = 0;
    let litres = 0;
    let litresSpend = 0;
    let kg = 0;
    let kgSpend = 0;

    for (const rec of DEMO_ENERGY_RECORDS) {
      const qty = rec.quantity ?? 0;
      if (rec.unit === 'kWh') {
        kwh += qty;
        kwhSpend += rec.costNgn ?? 0;
      } else if (rec.unit === 'litres') {
        litres += qty;
        litresSpend += rec.costNgn ?? 0;
      } else {
        kg += qty;
        kgSpend += rec.costNgn ?? 0;
      }
    }

    return { kwh, kwhSpend, litres, litresSpend, kg, kgSpend };
  }, []);

  const storageRooms = useMemo(() => {
    const map = new Map<string, { kg: number; lots: number; hasRisk: boolean }>();
    for (const item of DEMO_INVENTORY_ITEMS) {
      if (item.unit !== 'kg' || item.quantityOnHand === null) continue;
      const prev = map.get(item.location) ?? { kg: 0, lots: 0, hasRisk: false };
      prev.kg += item.quantityOnHand;
      prev.lots += 1;
      if (item.stockStatus !== 'healthy') prev.hasRisk = true;
      map.set(item.location, prev);
    }
    return Array.from(map.entries()).map(([room, stats]) => ({
      id: room,
      label: STORAGE_LOCATION_LABELS[room as keyof typeof STORAGE_LOCATION_LABELS] ?? room,
      sublabel: `${stats.lots} ${stats.lots === 1 ? 'lot' : 'lots'}`,
      value: stats.kg,
      displayValue: `${stats.kg.toLocaleString('en-NG')} kg`,
      color: stats.hasRisk ? '#C96C55' : '#174B3A',
    }));
  }, []);

  return (
    <section
      id="the-product"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#347C65]">
              Inside Root Score
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
              See what&apos;s happening inside your business.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5851]">
              Bring daily production, inventory, energy, and overall performance
              together in one calm workspace—with illustrative sample records
              shown below.
            </p>
          </div>

          <LinkButton to="/app?mode=demo" variant="secondary" size="md" className="self-start lg:self-auto">
            <span>Open interactive demo</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>

        {/* One Strong Product Showcase Using Actual Application Components */}
        <div className="mt-10 overflow-hidden rounded-[24px] border border-[#DDE3DD] bg-white shadow-[0_20px_48px_-22px_rgba(23,75,58,0.16)]">
          {/* Workspace Frame Header */}
          <div className="flex flex-col gap-3 border-b border-[#DDE3DD] bg-[#F7F6F0] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-col gap-0.5 text-xs sm:flex-row sm:items-center sm:gap-2.5">
              <span className="font-semibold text-[#174B3A]">
                {DEFAULT_WORKSPACE_IDENTITY.businessName}
              </span>
              <span className="hidden text-[#B9CDC4] sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-[#6E4B0A]">
                Illustrative sample data · Q4 2026
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Choose business area to inspect"
              className="flex flex-wrap rounded-xl border border-[#DDE3DD] bg-white p-1"
            >
              {(
                [
                  { id: 'performance', label: 'Business performance' },
                  { id: 'production', label: 'Production' },
                  { id: 'inventory', label: 'Inventory' },
                  { id: 'energy', label: 'Energy' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[34px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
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
          </div>

          {/* Showcase Canvas Reusing Real Dashboard & Chart Components */}
          <div className="bg-[#F7F6F0]/45 p-4 sm:p-6 lg:p-8">
            <AnimatedTabPanel activeKey={activeTab}>
              {activeTab === 'performance' ? (
                <div className="space-y-6">
                  <ResourcePerformanceSection
                    metrics={demoPayload.metrics}
                    periodLabel={demoPayload.periodLabel}
                    isIllustrative
                  />

                  <div className="rounded-2xl border border-[#DDE3DD] bg-white p-5">
                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[#174B3A]">
                          Weekly finished output vs avoidable loss (%)
                        </h3>
                        <p className="text-xs text-[#4A5851]">
                          Select or hover any week to read exact sample figures.
                        </p>
                      </div>
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#4A5851]">
                        Illustrative trend
                      </span>
                    </div>
                    <TrendLineChart
                      ariaLabel="Sample 6-week production yield and avoidable loss trajectory"
                      labels={['Oct W3', 'Oct W4', 'Nov W1', 'Nov W2', 'Nov W3', 'Nov W4']}
                      yAxisSuffix="%"
                      height={195}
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
                  </div>
                </div>
              ) : null}

              {activeTab === 'production' ? (
                <div className="space-y-6">
                  <OperationalFlowSection resourceFlow={demoPayload.resourceFlow} />

                  <div className="rounded-2xl border border-[#DDE3DD] bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE3DD] pb-3">
                      <h3 className="text-sm font-semibold text-[#174B3A]">
                        Sample production batch logbook
                      </h3>
                      <span className="text-xs text-[#4A5851]">
                        3 of {DEMO_PRODUCTION_RECORDS.length} sample batches
                      </span>
                    </div>
                    <div className="mt-2 divide-y divide-[#E9EFE8] text-xs">
                      {DEMO_PRODUCTION_RECORDS.slice(0, 3).map((batch) => (
                        <div
                          key={batch.id}
                          className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div>
                            <p className="font-semibold text-[#202B27]">
                              <span className="mr-2 font-[family-name:var(--font-mono)] text-[#174B3A]">
                                {batch.batchReference}
                              </span>
                              {batch.productName}
                            </p>
                            <p className="mt-0.5 text-[#4A5851]">
                              {batch.materialsUsed
                                .map((m) => `${m.quantity?.toLocaleString('en-NG') ?? '—'} kg ${m.materialName}`)
                                .join(' + ')}{' '}
                              →{' '}
                              <strong className="text-[#174B3A]">
                                {batch.saleableOutput.quantity?.toLocaleString('en-NG') ?? '—'} kg output
                              </strong>
                            </p>
                          </div>
                          <EvidenceBadge
                            classification={
                              batch.evidenceStatus === 'supported_by_evidence'
                                ? 'documented'
                                : 'self_reported'
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === 'inventory' ? (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="rounded-2xl border border-[#DDE3DD] bg-white p-5 lg:col-span-7">
                    <h3 className="text-sm font-semibold text-[#174B3A]">
                      Where current stock is held (kg on hand)
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5851]">
                      Warm yard rooms with ageing stock stand out immediately from cool storage.
                    </p>
                    <div className="mt-4">
                      <ComparisonBarChart
                        ariaLabel="Illustrative warehouse stock by room"
                        items={storageRooms}
                      />
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-[#DDE3DD] bg-white p-5 lg:col-span-5">
                    <h3 className="text-sm font-semibold text-[#174B3A]">
                      Spoilage &amp; ageing watch
                    </h3>
                    <div className="rounded-xl border border-[#E9C2B8] bg-[#FBF0ED]/70 p-4 text-xs">
                      <p className="font-semibold text-[#8F3824]">
                        Raw cassava holding &gt;72 hours in open yard
                      </p>
                      <p className="mt-1 leading-relaxed text-[#4A5851]">
                        2,040 kg spoiled before peeling across ambient yard holding queues.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#C5D5CA] bg-[#E9EFE8]/65 p-4 text-xs">
                      <p className="font-semibold text-[#174B3A]">
                        Dry warehouse &amp; cold room lots healthy
                      </p>
                      <p className="mt-1 leading-relaxed text-[#4A5851]">
                        Bagged flour, garri, and chilled plantain lots remain within safe storage age.
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {activeTab === 'energy' ? (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[#DDE3DD] bg-white p-4">
                      <p className="text-xs font-medium text-[#4A5851]">
                        Grid &amp; generator power
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#174B3A] tabular-nums">
                        {energyTotals.kwh.toLocaleString('en-NG')} kWh
                      </p>
                      <p className="mt-1 text-xs text-[#4A5851]">
                        NGN {energyTotals.kwhSpend.toLocaleString('en-NG')} logged
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#DDE3DD] bg-white p-4">
                      <p className="text-xs font-medium text-[#4A5851]">
                        Diesel &amp; petrol fuel
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#6E4B0A] tabular-nums">
                        {energyTotals.litres.toLocaleString('en-NG')} litres
                      </p>
                      <p className="mt-1 text-xs text-[#4A5851]">
                        NGN {energyTotals.litresSpend.toLocaleString('en-NG')} logged
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#DDE3DD] bg-white p-4">
                      <p className="text-xs font-medium text-[#4A5851]">
                        Dryer LPG gas
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#202B27] tabular-nums">
                        {energyTotals.kg.toLocaleString('en-NG')} kg
                      </p>
                      <p className="mt-1 text-xs text-[#4A5851]">
                        NGN {energyTotals.kgSpend.toLocaleString('en-NG')} logged
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#DDE3DD] bg-white p-5">
                    <h3 className="text-sm font-semibold text-[#174B3A]">
                      Energy spend by source (units never blended)
                    </h3>
                    <div className="mt-3">
                      <ComparisonBarChart
                        ariaLabel="Illustrative energy spend by source"
                        items={[
                          {
                            id: 'diesel',
                            label: 'Diesel',
                            sublabel: 'Backup generators & cold storage',
                            value: 775750,
                            displayValue: 'NGN 775,750',
                            color: '#D9A441',
                          },
                          {
                            id: 'grid',
                            label: 'Grid electricity',
                            sublabel: 'Main milling line & facility',
                            value: 472500,
                            displayValue: 'NGN 472,500',
                            color: '#174B3A',
                          },
                          {
                            id: 'lpg',
                            label: 'Dryer LPG',
                            sublabel: 'Flash drying & roasting',
                            value: 378000,
                            displayValue: 'NGN 378,000',
                            color: '#347C65',
                          },
                        ]}
                      />
                    </div>
                  </div>
                </div>
              ) : null}
            </AnimatedTabPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
