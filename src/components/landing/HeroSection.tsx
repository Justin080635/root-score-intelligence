import { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { DEFAULT_WORKSPACE_IDENTITY } from '../../data/workspacePreview';
import { dashboardService } from '../../services/dashboardService';
import { MOTION_TRANSITION_STORY } from '../../theme/motion';
import { LinkButton } from '../ui/Button';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const sampleSnapshot = useMemo(
    () => dashboardService.getDashboardData('q4-2026', 'illustrative_demo'),
    [],
  );

  const yieldMetric = sampleSnapshot.metrics.find(
    (m) => m.id === 'production_yield',
  );
  const lossMetric = sampleSnapshot.metrics.find(
    (m) => m.id === 'avoidable_loss_rate',
  );
  const spoilageMetric = sampleSnapshot.metrics.find(
    (m) => m.id === 'inventory_spoilage_rate',
  );

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pt-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Clear Central Message & Single Primary CTA */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.92, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={MOTION_TRANSITION_STORY}
          className="lg:col-span-5"
        >
          <p className="text-[13px] font-semibold text-[#347C65]">
            Built for food-processing SMEs
          </p>

          <h1
            className="mt-3 font-bold tracking-tight text-[#202B27] text-balance"
            style={{
              fontSize: 'clamp(2.25rem, 4.1vw, 3.45rem)',
              lineHeight: 1.07,
            }}
          >
            Know where your business is losing money.
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[#4A5851] sm:text-[17px]">
            Root Score helps you see where materials, stock and energy are being
            wasted, and understand what those losses mean for your business.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <LinkButton to="/app" variant="primary" size="lg">
              <span>Explore Root Score</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>

            <Link
              to="/app?mode=demo"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#174B3A] underline decoration-[#347C65]/40 underline-offset-4 transition-colors hover:text-[#347C65]"
            >
              View sample facility
            </Link>
          </div>
        </motion.div>

        {/* Right: Focused, Realistic Root Score Interface Demonstration */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.94, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={MOTION_TRANSITION_STORY}
          className="lg:col-span-7"
        >
          <div className="overflow-hidden rounded-[24px] border border-[#174B3A]/15 bg-white shadow-[0_24px_60px_-24px_rgba(23,75,58,0.2)]">
            {/* Honest Sample Workspace Header */}
            <div className="flex flex-col gap-0.5 border-b border-[#DDE3DD] bg-[#F7F6F0]/90 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <span className="text-xs font-semibold text-[#174B3A]">
                {DEFAULT_WORKSPACE_IDENTITY.businessName}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#6E4B0A]">
                Illustrative sample · Q4 2026
              </span>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {/* Primary Visual: Where Raw Crop Actually Went */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[#174B3A]">
                    Where 42,500 kg of purchased cassava &amp; grain went
                  </h2>
                  <span className="text-xs text-[#4A5851]">
                    Normal peels kept separate from waste
                  </span>
                </div>

                <div
                  className="mt-3.5 flex h-5 w-full overflow-hidden rounded-full bg-[#E9EFE8] p-0.5"
                  role="img"
                  aria-label="74.2% finished goods, 14.4% normal peels and bran, 6.6% preventable production waste, 4.8% storage spoilage"
                >
                  <div
                    style={{ width: '74.2%' }}
                    className="h-full rounded-l-full bg-[#174B3A]"
                    title="Finished goods: 74.2%"
                  />
                  <div
                    style={{ width: '14.4%' }}
                    className="h-full bg-[#347C65]"
                    title="Normal peels & bran: 14.4%"
                  />
                  <div
                    style={{ width: '6.6%' }}
                    className="h-full bg-[#C96C55]"
                    title="Preventable line waste: 6.6%"
                  />
                  <div
                    style={{ width: '4.8%' }}
                    className="h-full rounded-r-full bg-[#D9A441]"
                    title="Storage spoilage: 4.8%"
                  />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-xs bg-[#174B3A]" />
                    <span className="text-[#4A5851]">Sold:</span>
                    <strong className="font-[family-name:var(--font-mono)] text-[#202B27] tabular-nums">
                      74.2%
                    </strong>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-xs bg-[#347C65]" />
                    <span className="text-[#4A5851]">Peels/bran:</span>
                    <strong className="font-[family-name:var(--font-mono)] text-[#202B27] tabular-nums">
                      14.4%
                    </strong>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-xs bg-[#C96C55]" />
                    <span className="text-[#4A5851]">Line waste:</span>
                    <strong className="font-[family-name:var(--font-mono)] text-[#8F3824] tabular-nums">
                      6.6%
                    </strong>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-xs bg-[#D9A441]" />
                    <span className="text-[#4A5851]">Spoiled:</span>
                    <strong className="font-[family-name:var(--font-mono)] text-[#6E4B0A] tabular-nums">
                      4.8%
                    </strong>
                  </div>
                </div>
              </div>

              {/* Three Calm Resource Readings */}
              <div className="grid grid-cols-1 gap-3 border-t border-[#DDE3DD] pt-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#F7F6F0] p-3.5">
                  <p className="text-xs font-medium text-[#4A5851]">
                    Production output
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#174B3A] tabular-nums">
                    {yieldMetric?.valueDisplay ?? '74.2%'}
                  </p>
                  <p className="mt-0.5 text-xs text-[#8F3824]">
                    {lossMetric?.valueDisplay ?? '9.1%'} avoidable loss
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F6F0] p-3.5">
                  <p className="text-xs font-medium text-[#4A5851]">
                    Stock spoilage
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#6E4B0A] tabular-nums">
                    2,040 kg
                  </p>
                  <p className="mt-0.5 text-xs text-[#4A5851]">
                    {spoilageMetric?.valueDisplay ?? '4.8%'} · &gt;72h yard hold
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F6F0] p-3.5">
                  <p className="text-xs font-medium text-[#4A5851]">
                    Power &amp; fuel logged
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-xl font-semibold text-[#202B27] tabular-nums whitespace-nowrap">
                    18,400 kWh
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-mono)] text-xs text-[#4A5851] tabular-nums">
                    <span className="whitespace-nowrap">3,920 L diesel</span> ·{' '}
                    <span className="whitespace-nowrap">840 kg LPG</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Highlighted Finding Strip */}
            <div className="rs-surface-emphasis flex flex-col justify-between gap-3 px-5 py-4 text-white sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="text-xs font-semibold text-[#C6D65A]">
                  What the records highlight
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  Holding fresh tubers over 72 hours causes 64% of storage spoilage.
                </p>
              </div>
              <Link
                to="/app?mode=demo"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#C6D65A] transition-colors hover:text-white whitespace-nowrap"
              >
                <span>Inspect sample workspace</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
