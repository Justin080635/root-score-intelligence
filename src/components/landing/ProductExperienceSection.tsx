import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Factory,
  Landmark,
  Package,
  Zap,
} from 'lucide-react';
import { DEFAULT_WORKSPACE_IDENTITY } from '../../data/workspacePreview';
import { dashboardService } from '../../services/dashboardService';
import { deriveAttentionItems } from '../../utils/attentionItems';
import { MaterialFlowDiagram } from '../illustrations/MaterialFlowDiagram';
import { LinkButton } from '../ui/Button';
import { AnimatedTabPanel } from '../ui/MotionPrimitives';

type PreviewView = 'overview' | 'flow' | 'investment';

export function ProductExperienceSection() {
  const [activeView, setActiveView] = useState<PreviewView>('overview');

  const demoPayload = useMemo(
    () => dashboardService.getDashboardData('q4-2026', 'illustrative_demo'),
    [],
  );
  const attentionItems = useMemo(
    () => deriveAttentionItems(demoPayload),
    [demoPayload],
  );

  const baseScenario = demoPayload.investment.scenarios[0];
  const conservativeScenario = demoPayload.investment.scenarios[1];

  return (
    <section
      id="product-experience"
      className="scroll-mt-20 border-y border-[#DDE3DD] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#174B3A]">
              Inside the product
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
              Calm, structured visibility when you step inside
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5851] sm:text-base">
              Preview the interactive workspace screens using clearly labelled
              example data—or open a clean workspace to enter your own business
              records.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LinkButton to="/app?mode=demo" variant="primary" size="md">
              <span>Open sample workspace</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton to="/app" variant="secondary" size="md" className="bg-[#F7F6F0]">
              Start clean workspace
            </LinkButton>
          </div>
        </div>

        {/* Curated Editorial Product Walkthrough Frame */}
        <div className="mt-10 overflow-hidden rounded-[24px] border border-[#DDE3DD] bg-[#F7F6F0] shadow-[0_18px_42px_-16px_rgba(23,75,58,0.12)]">
          {/* Top Workspace Frame Header */}
          <div className="flex flex-col gap-3 border-b border-[#DDE3DD] bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#4A5851]">
              <span className="font-semibold text-[#174B3A]">
                Workspace preview
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#202B27]">
                {DEFAULT_WORKSPACE_IDENTITY.businessName}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#6E4B0A]">
                Sample demonstration figures
              </span>
            </div>

            <div
              className="flex flex-wrap self-start rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-1 sm:inline-flex sm:self-auto"
              role="tablist"
              aria-label="Choose workspace screen to preview"
            >
              {(
                [
                  { id: 'overview', label: 'Overview & KPIs' },
                  { id: 'flow', label: 'Material flow' },
                  { id: 'investment', label: 'Upgrade check' },
                ] as const
              ).map((tab) => {
                const isActive = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveView(tab.id)}
                    className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap ${
                      isActive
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

          <div className="p-4 sm:p-6 lg:p-8">
            <AnimatedTabPanel activeKey={activeView}>
              {activeView === 'overview' ? (
                <div className="space-y-6">
                  {/* Readiness & Coverage Row */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {[
                      {
                        icon: Factory,
                        area: 'Production batches',
                        count: '8 batches',
                        detail: 'Raw intake, finished flour & garri, normal peels & waste',
                      },
                      {
                        icon: Package,
                        area: 'Inventory & spoilage',
                        count: '6 lots · 3 spoilage logs',
                        detail: 'Ambient yard holding durations & warehouse counts',
                      },
                      {
                        icon: Zap,
                        area: 'Power & thermal fuel',
                        count: '7 energy records',
                        detail: 'Grid electricity (kWh), diesel (litres) & LPG separated',
                      },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.area}
                          className="rounded-2xl border border-[#DDE3DD] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#347C65]/45 hover:shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[13px] font-semibold text-[#174B3A]">
                                {item.area}
                              </p>
                              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#202B27] tabular-nums">
                                {item.count}
                              </p>
                            </div>
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9EFE8] text-[#174B3A]">
                              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                            </span>
                          </div>
                          <p className="mt-2.5 text-[13px] leading-relaxed text-[#4A5851]">
                            {item.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Four Core Indicators + Attention Highlights */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
                      {demoPayload.metrics.map((m) => (
                        <div
                          key={m.id}
                          className="rounded-2xl border border-[#DDE3DD] bg-white p-4 transition-all duration-200 hover:border-[#347C65]/45"
                        >
                          <p className="text-[13px] font-semibold text-[#4A5851]">{m.name}</p>
                          <div className="mt-2 flex items-baseline gap-2">
                            <span className="font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#174B3A] tabular-nums">
                              {m.valueDisplay}
                            </span>
                            <span className="text-[13px] text-[#4A5851]">{m.unitDisplay}</span>
                          </div>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-[#4A5851]">
                            {m.coverageNote}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-2xl border border-[#DDE3DD] bg-white p-5 lg:col-span-5">
                      <div className="flex items-center justify-between gap-2 border-b border-[#DDE3DD] pb-3">
                        <h3 className="text-base font-semibold text-[#202B27]">
                          Needs your attention
                        </h3>
                        <span className="font-[family-name:var(--font-mono)] text-xs text-[#4A5851]">
                          {attentionItems.length} signals
                        </span>
                      </div>
                      <ul className="mt-3.5 divide-y divide-[#E9EFE8]">
                        {attentionItems.slice(0, 3).map((sig) => (
                          <li key={sig.id} className="py-2.5 first:pt-0 last:pb-0">
                            <div className="flex items-start gap-2.5">
                              {sig.severity === 'action_required' || sig.severity === 'caution' ? (
                                <AlertTriangle
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B47E19]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]"
                                  aria-hidden="true"
                                />
                              )}
                              <div>
                                <p className="text-[13px] font-semibold text-[#202B27]">
                                  {sig.title}
                                </p>
                                <p className="mt-0.5 text-[13px] leading-relaxed text-[#4A5851]">
                                  {sig.whyItMatters}
                                </p>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : null}

              {activeView === 'flow' ? (
                <div className="rounded-2xl border border-[#DDE3DD] bg-white p-4 sm:p-6">
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-[#202B27]">
                        Material balance &amp; loss breakdown
                      </h3>
                      <p className="mt-1 text-[13px] text-[#4A5851]">
                        Interactive diagram separating finished goods and normal crop by-products from avoidable waste and unexplained gaps.
                      </p>
                    </div>
                    <span className="text-[13px] font-medium text-[#174B3A]">
                      Select any stream to inspect
                    </span>
                  </div>
                  <MaterialFlowDiagram flow={demoPayload.resourceFlow} />
                </div>
              ) : null}

              {activeView === 'investment' ? (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="rs-surface-emphasis rounded-2xl border p-6 text-white lg:col-span-5">
                    <p className="text-[13px] font-semibold text-[#C6D65A]">
                      Example equipment upgrade
                    </p>
                    <h3 className="mt-2 text-xl font-bold tracking-tight">
                      {demoPayload.investment.opportunityTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#E9EFE8]/90">
                      Grounded in 2,040 kg of recorded ambient spoilage across perishable raw tuber lots before upgrading to solar-assisted cold storage.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 text-[13px]">
                      <div>
                        <p className="text-[#E9EFE8]/80">Upfront equipment cost</p>
                        <p className="mt-1 font-[family-name:var(--font-mono)] text-base font-semibold text-white tabular-nums">
                          {demoPayload.investment.estimatedProjectCost}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#E9EFE8]/80">Repayment check</p>
                        <p className="mt-1 font-medium text-[#C6D65A]">
                          {demoPayload.investment.loanRepaymentSummary}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 rounded-2xl border border-[#DDE3DD] bg-white p-6 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE3DD] pb-3">
                      <div className="flex items-center gap-2">
                        <Landmark className="h-4 w-4 text-[#174B3A]" aria-hidden="true" />
                        <h3 className="text-base font-semibold text-[#202B27]">
                          Normal vs. cautious season check
                        </h3>
                      </div>
                      <span className="text-xs font-medium text-[#4A5851]">
                        Planning estimate · not a credit score
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {[baseScenario, conservativeScenario]
                        .filter(Boolean)
                        .map((scen) => (
                          <div
                            key={scen.id}
                            className="rounded-xl border border-[#DDE3DD] bg-[#FAF9F5] p-4"
                          >
                            <p className="text-[13px] font-semibold text-[#174B3A]">
                              {scen.scenarioName}
                            </p>
                            <div className="mt-3 grid grid-cols-2 gap-3 text-[13px]">
                              <div>
                                <p className="text-[#4A5851]">Net savings / yr</p>
                                <p className="mt-0.5 font-[family-name:var(--font-mono)] font-semibold text-[#202B27] tabular-nums">
                                  {scen.netProjectedSavings}
                                </p>
                              </div>
                              <div>
                                <p className="text-[#4A5851]">Simple payback</p>
                                <p className="mt-0.5 font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                                  {scen.paybackPeriod}
                                </p>
                              </div>
                              <div>
                                <p className="text-[#4A5851]">Savings coverage</p>
                                <p className="mt-0.5 font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                                  {scen.scrValue}
                                </p>
                              </div>
                              <div>
                                <p className="text-[#4A5851]">Long-term value</p>
                                <p className="mt-0.5 font-[family-name:var(--font-mono)] font-semibold text-[#202B27] tabular-nums">
                                  {scen.npvValue}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>

                    <p className="text-[13px] leading-relaxed text-[#4A5851]">
                      Estimates depend on your recorded facility baselines and open operating assumptions—never guaranteed financial returns or lender approvals.
                    </p>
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
