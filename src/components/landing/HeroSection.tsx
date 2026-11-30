import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Factory,
  Landmark,
  Package,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { DEFAULT_WORKSPACE_IDENTITY } from '../../data/workspacePreview';
import { dashboardService } from '../../services/dashboardService';
import { MOTION_TRANSITION_STORY } from '../../theme/motion';
import { LinkButton } from '../ui/Button';
import { EvidenceBadge } from '../ui/EvidenceBadge';

type HeroLens = 'summary' | 'losses' | 'upgrade';

export function HeroSection() {
  const [lens, setLens] = useState<HeroLens>('summary');
  const shouldReduceMotion = useReducedMotion();

  const sampleSnapshot = useMemo(
    () => dashboardService.getDashboardData('q4-2026', 'illustrative_demo'),
    [],
  );

  const yieldMetric = sampleSnapshot.metrics.find(
    (m) => m.id === 'material_recovery_rate',
  );
  const lossMetric = sampleSnapshot.metrics.find(
    (m) => m.id === 'loss_intensity',
  );
  const spoilageMetric = sampleSnapshot.metrics.find(
    (m) => m.id === 'spoilage_rate',
  );
  const energyMetric = sampleSnapshot.metrics.find(
    (m) => m.id === 'energy_intensity',
  );
  const baseScenario = sampleSnapshot.investment.scenarios[0];

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12 lg:px-8 lg:pt-14">
      {/* Top Editorial Value Proposition */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0.92, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={MOTION_TRANSITION_STORY}
        className="grid grid-cols-1 items-end gap-7 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#174B3A]">
            <span className="h-1.5 w-4 rounded-full bg-[#347C65]" aria-hidden="true" />
            <span>Built for food-processing SMEs</span>
          </p>

          <h1
            className="mt-3 font-bold tracking-tight text-[#202B27] text-balance"
            style={{
              fontSize: 'clamp(2.2rem, 4.4vw, 3.65rem)',
              lineHeight: 1.07,
            }}
          >
            See where your business is losing materials, stock and money.
          </h1>
        </div>

        <div className="flex flex-col justify-end lg:col-span-5">
          <p className="text-base leading-relaxed text-[#4A5851] sm:text-[17px]">
            Root Score helps you understand how efficiently your business uses
            its materials, inventory and energy, identify where losses may be
            occurring, and evaluate whether improvements make financial sense.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkButton to="/app" variant="primary" size="lg">
              <span>Explore the platform</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>

            <a
              href="#how-it-works"
              className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-xl border border-[#DDE3DD] bg-white px-5 py-2.5 text-sm font-semibold text-[#174B3A] shadow-xs transition-all duration-200 hover:border-[#347C65] hover:bg-[#E9EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              See how it works
            </a>
          </div>
        </div>
      </motion.div>

      {/* Realistic Product Showcase Built From Actual Root Score Interface Patterns */}
      <div className="mt-10 overflow-hidden rounded-[24px] border border-[#174B3A]/15 bg-white shadow-[0_24px_60px_-24px_rgba(23,75,58,0.22)] lg:mt-12">
        {/* Honest Illustrative Workspace Frame Header */}
        <div className="flex flex-col gap-3 border-b border-[#DDE3DD] bg-[#F7F6F0]/90 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4A5851]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#174B3A]">
              <span className="h-2 w-2 rounded-full bg-[#347C65]" aria-hidden="true" />
              <span>{DEFAULT_WORKSPACE_IDENTITY.businessName}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#6E4B0A]">
              Illustrative sample facility · Q4 2026
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Preview analytical showcase view"
            className="inline-flex flex-wrap rounded-xl border border-[#DDE3DD] bg-white p-1"
          >
            {(
              [
                { id: 'summary', label: 'Operations overview' },
                { id: 'losses', label: 'Materials & spoilage' },
                { id: 'upgrade', label: 'Upgrade appraisal' },
              ] as const
            ).map((tab) => {
              const active = lens === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLens(tab.id)}
                  className={`min-h-[32px] rounded-lg px-3 py-1 text-xs font-semibold transition-all whitespace-nowrap ${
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

        {/* Asymmetric Hybrid Dark-Forest + Light Analytical Workspace Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 7 cols: Real Production, Materials, Inventory, Energy Cards */}
          <div className="space-y-5 bg-[#F7F6F0]/55 p-5 sm:p-6 lg:col-span-7">
            {/* 4 Core KPI Summary Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-[#DDE3DD] bg-white p-3.5">
                <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#4A5851]">
                  <span>Production yield</span>
                  <Factory className="h-3.5 w-3.5 text-[#174B3A]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#174B3A] tabular-nums">
                  {yieldMetric?.valueDisplay ?? '74.2%'}
                </p>
                <p className="mt-1 text-[11px] text-[#4A5851]">Saleable share</p>
              </div>

              <div className="rounded-xl border border-[#DDE3DD] bg-white p-3.5">
                <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#4A5851]">
                  <span>Process losses</span>
                  <AlertTriangle className="h-3.5 w-3.5 text-[#C96C55]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#8F3824] tabular-nums">
                  {lossMetric?.valueDisplay ?? '9.1%'}
                </p>
                <p className="mt-1 text-[11px] text-[#4A5851]">Avoidable trim/waste</p>
              </div>

              <div className="rounded-xl border border-[#DDE3DD] bg-white p-3.5">
                <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#4A5851]">
                  <span>Stock spoilage</span>
                  <Package className="h-3.5 w-3.5 text-[#D9A441]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#6E4B0A] tabular-nums">
                  {spoilageMetric?.valueDisplay ?? '4.8%'}
                </p>
                <p className="mt-1 text-[11px] text-[#4A5851]">2,040 kg ambient hold</p>
              </div>

              <div className="rounded-xl border border-[#DDE3DD] bg-white p-3.5">
                <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[#4A5851]">
                  <span>Energy intensity</span>
                  <Zap className="h-3.5 w-3.5 text-[#347C65]" aria-hidden="true" />
                </div>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#174B3A] tabular-nums">
                  {energyMetric?.valueDisplay ?? '312'}
                </p>
                <p className="mt-1 text-[11px] text-[#4A5851]">kWh-eq / t output</p>
              </div>
            </div>

            {lens === 'summary' ? (
              /* Material Balance Bar + Separated Energy Carriers */
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#DDE3DD] bg-white p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-semibold text-[#174B3A]">
                        Where 42,500 kg of purchased raw crop went
                      </h2>
                      <p className="text-xs text-[#4A5851]">
                        Normal peels &amp; husks kept separate from avoidable waste and stock spoilage
                      </p>
                    </div>
                    <EvidenceBadge classification="documented" />
                  </div>

                  <div className="mt-3.5 flex h-4 w-full overflow-hidden rounded-full bg-[#E9EFE8] p-0.5">
                    <div
                      style={{ width: '74.2%' }}
                      className="h-full rounded-l-full bg-[#174B3A]"
                      title="Saleable product: 74.2%"
                    />
                    <div
                      style={{ width: '14.4%' }}
                      className="h-full bg-[#347C65]"
                      title="Normal by-products (peels/bran): 14.4%"
                    />
                    <div
                      style={{ width: '6.6%' }}
                      className="h-full bg-[#C96C55]"
                      title="Preventable production loss: 6.6%"
                    />
                    <div
                      style={{ width: '4.8%' }}
                      className="h-full rounded-r-full bg-[#D9A441]"
                      title="Ambient storage spoilage: 4.8%"
                    />
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                    <div>
                      <span className="inline-block h-2 w-2 rounded-xs bg-[#174B3A] mr-1.5" />
                      <span className="text-[#4A5851]">Saleable:</span>{' '}
                      <strong className="font-[family-name:var(--font-mono)] text-[#202B27]">74.2%</strong>
                    </div>
                    <div>
                      <span className="inline-block h-2 w-2 rounded-xs bg-[#347C65] mr-1.5" />
                      <span className="text-[#4A5851]">By-product:</span>{' '}
                      <strong className="font-[family-name:var(--font-mono)] text-[#202B27]">14.4%</strong>
                    </div>
                    <div>
                      <span className="inline-block h-2 w-2 rounded-xs bg-[#C96C55] mr-1.5" />
                      <span className="text-[#4A5851]">Line loss:</span>{' '}
                      <strong className="font-[family-name:var(--font-mono)] text-[#8F3824]">6.6%</strong>
                    </div>
                    <div>
                      <span className="inline-block h-2 w-2 rounded-xs bg-[#D9A441] mr-1.5" />
                      <span className="text-[#4A5851]">Spoiled:</span>{' '}
                      <strong className="font-[family-name:var(--font-mono)] text-[#6E4B0A]">4.8%</strong>
                    </div>
                  </div>
                </div>

                {/* Separated Energy + Human Floor Context */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                  <div className="rounded-2xl border border-[#DDE3DD] bg-white p-4 sm:col-span-7">
                    <p className="text-xs font-semibold text-[#174B3A]">
                      Energy recorded by separate unit
                    </p>
                    <div className="mt-2.5 grid grid-cols-3 gap-2 font-[family-name:var(--font-mono)] text-xs tabular-nums">
                      <div className="rounded-lg bg-[#F7F6F0] px-2.5 py-2">
                        <span className="block text-[11px] font-sans text-[#4A5851]">Grid power</span>
                        <span className="font-semibold text-[#174B3A]">18,400 kWh</span>
                      </div>
                      <div className="rounded-lg bg-[#F7F6F0] px-2.5 py-2">
                        <span className="block text-[11px] font-sans text-[#4A5851]">Diesel gen</span>
                        <span className="font-semibold text-[#6E4B0A]">3,920 L</span>
                      </div>
                      <div className="rounded-lg bg-[#F7F6F0] px-2.5 py-2">
                        <span className="block text-[11px] font-sans text-[#4A5851]">Dryer LPG</span>
                        <span className="font-semibold text-[#202B27]">840 kg</span>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-[#DDE3DD] bg-[#E9EFE8] sm:col-span-5">
                    <img
                      src="/src/assets/images/editorial_hero_processing_1796001731170.jpg"
                      alt="Food processing line team checking finished bottles and raw crates"
                      referrerPolicy="no-referrer"
                      className="h-full min-h-[104px] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ) : lens === 'losses' ? (
              <div className="rounded-2xl border border-[#DDE3DD] bg-white p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[#174B3A]">
                    Where stock and materials are being lost
                  </h2>
                  <span className="text-xs font-medium text-[#4A5851]">
                    Sample logbook detail
                  </span>
                </div>
                <div className="divide-y divide-[#DDE3DD] rounded-xl border border-[#DDE3DD] text-xs">
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="font-semibold text-[#202B27]">
                        Ambient yard tuber holding (&gt;72 hours)
                      </p>
                      <p className="text-[#4A5851]">
                        Fresh cassava roots · Yard overflow before milling
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] font-semibold text-[#8F3824]">
                      -1,380 kg spoiled
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="font-semibold text-[#202B27]">
                        Manual dryer scorching &amp; moisture re-work
                      </p>
                      <p className="text-[#4A5851]">
                        Batch B-2026-104 · Unplanned mid-line rejections
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] font-semibold text-[#8F3824]">
                      -410 kg waste
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="font-semibold text-[#202B27]">
                        Normal peels &amp; fibrous bran (animal feed)
                      </p>
                      <p className="text-[#4A5851]">
                        Tracked separately so normal crop parts do not inflate waste
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] font-semibold text-[#347C65]">
                      6,120 kg recovered
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#DDE3DD] bg-white p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[#174B3A]">
                    Upgrade financial sensitivity (Base vs. Slower Season)
                  </h2>
                  <EvidenceBadge classification="estimated" />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {sampleSnapshot.investment.scenarios.slice(0, 2).map((scen) => (
                    <div
                      key={scen.id}
                      className="rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-3.5 text-xs"
                    >
                      <p className="font-semibold text-[#174B3A]">{scen.scenarioName}</p>
                      <div className="mt-2.5 grid grid-cols-2 gap-2 font-[family-name:var(--font-mono)] tabular-nums">
                        <div>
                          <span className="block font-sans text-[#4A5851]">Net savings/yr</span>
                          <span className="font-semibold text-[#202B27]">
                            {scen.netProjectedSavings}
                          </span>
                        </div>
                        <div>
                          <span className="block font-sans text-[#4A5851]">Payback</span>
                          <span className="font-semibold text-[#174B3A]">
                            {scen.paybackPeriod}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#4A5851]">
                  Projections depend on recorded spoilage baselines and explicit operating assumptions—never guaranteed savings or loan approvals.
                </p>
              </div>
            )}
          </div>

          {/* Right 5 cols: Dark Root Forest Analytical Finding + Financial Implication Panel */}
          <div className="rs-surface-emphasis flex flex-col justify-between border-t border-white/15 p-5 text-white sm:p-6 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#C6D65A]">
                  Highlighted operational finding
                </p>
                <h2 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-white sm:text-xl">
                  Ambient tuber holding &gt;72 hours drives 64% of storage spoilage
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[#E9EFE8]/90">
                  When raw cassava arrivals wait more than three days in the open
                  yard before peeling, quality drops sharply—creating preventable
                  write-offs before production even starts.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#C6D65A]">
                    <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Estimated financial implication</span>
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#E9EFE8]/85">
                    Example only
                  </span>
                </div>

                <p className="mt-2 text-sm font-semibold text-white">
                  {sampleSnapshot.investment.opportunityTitle}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/15 pt-3 text-xs">
                  <div>
                    <p className="text-[#E9EFE8]/75">Est. project cost</p>
                    <p className="mt-0.5 font-[family-name:var(--font-mono)] text-sm font-semibold text-white tabular-nums">
                      {sampleSnapshot.investment.estimatedProjectCost}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#E9EFE8]/75">Est. annual net savings</p>
                    <p className="mt-0.5 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#C6D65A] tabular-nums">
                      {baseScenario?.netProjectedSavings ?? '₦8.4M / yr'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#E9EFE8]/75">Simple payback check</p>
                    <p className="mt-0.5 font-[family-name:var(--font-mono)] text-sm font-semibold text-white tabular-nums">
                      {baseScenario?.paybackPeriod ?? '2.9 yrs'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#E9EFE8]/75">Savings coverage</p>
                    <p className="mt-0.5 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#C6D65A] tabular-nums">
                      {baseScenario?.scrValue ?? '1.42×'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs">
              <div className="inline-flex items-center gap-1.5 text-[#E9EFE8]/85">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#C6D65A]" aria-hidden="true" />
                <span>Planning estimate · not a credit score</span>
              </div>
              <Link
                to="/app?mode=demo"
                className="inline-flex items-center gap-1.5 font-semibold text-[#C6D65A] transition-colors hover:text-white whitespace-nowrap"
              >
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect full demo</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
