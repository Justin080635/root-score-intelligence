import { useMemo, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { DEFAULT_WORKSPACE_IDENTITY } from '../../data/workspacePreview';
import { dashboardService } from '../../services/dashboardService';
import { MOTION_TRANSITION_STORY } from '../../theme/motion';

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  const previewY = useTransform(scrollYProgress, [0, 1], [10, -18]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.035]);

  const illustrativeSnapshot = useMemo(
    () => dashboardService.getDashboardData('q4-2026', 'illustrative_demo'),
    [],
  );

  const outputMetric = illustrativeSnapshot.metrics.find(
    (m) => m.id === 'production_yield',
  );
  const lossMetric = illustrativeSnapshot.metrics.find(
    (m) => m.id === 'avoidable_loss_rate',
  );

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pt-16">
      {/* Editorial Top Spread: Confident Typographic Authority */}
      <motion.div
        initial={{ opacity: 0.92, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={MOTION_TRANSITION_STORY}
        className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-wide text-[#347C65]">
            Operational &amp; investment intelligence for food-processing SMEs
          </p>

          <h1
            className="mt-3.5 font-bold tracking-tight text-[#202B27] text-balance"
            style={{
              fontSize: 'clamp(2.5rem, 4.8vw, 4.1rem)',
              lineHeight: 1.05,
            }}
          >
            See what your resources are really producing.
          </h1>
        </div>

        <div className="flex flex-col justify-end lg:col-span-5">
          <p className="text-base leading-relaxed text-[#65736C] sm:text-[17px]">
            Understand how your business uses materials, manages production and
            consumes energy. Find opportunities to reduce avoidable losses and
            make better-informed investment decisions.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/app"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#174B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#347C65] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              <span>Explore the platform</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="#how-it-works"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl border border-[#DDE3DD] bg-white px-5 py-2.5 text-sm font-semibold text-[#174B3A] transition-colors duration-150 hover:border-[#347C65] hover:bg-[#E9EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              See how it works
            </a>
          </div>
        </div>
      </motion.div>

      {/* Layered Focal Composition: Documentary Photography + Surface B Frosted Workspace Snapshot */}
      <div ref={stageRef} className="relative mt-10 lg:mt-12">
        <div className="overflow-hidden rounded-[20px] border border-[#DDE3DD] bg-[#E9EFE8]">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <motion.img
              style={{ scale: photoScale }}
              src="/src/assets/images/editorial_hero_processing_1796001731170.jpg"
              alt="Food and beverage processing operators inspecting filled bottles alongside stainless steel tanks and fresh agricultural produce crates"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202B27]/55 via-transparent to-transparent"
            />

            {/* Editorial photo caption on desktop */}
            <div className="pointer-events-none absolute bottom-5 left-6 hidden max-w-md text-white lg:block">
              <p className="text-xs font-medium text-[#E9EFE8]">
                Connecting daily factory floor activity to measurable financial clarity
              </p>
            </div>
          </div>
        </div>

        {/* Layered Surface B Frosted Glass Workspace Snapshot Card overlapping bottom-right */}
        <motion.div
          style={{ y: previewY }}
          className="rs-surface-glass relative z-10 mt-4 rounded-[20px] border p-5 lg:ml-auto lg:-mt-24 lg:mr-6 lg:max-w-xl lg:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE3DD]/80 pb-3 text-xs">
            <span className="font-semibold text-[#174B3A]">
              Inside Root Score Workspace
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#65736C]">
              Example snapshot · {DEFAULT_WORKSPACE_IDENTITY.businessName}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[#65736C]">Sellable output share</p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#174B3A] tabular-nums">
                {outputMetric?.valueDisplay ?? '74.2%'}
              </p>
              <p className="mt-0.5 text-[11px] text-[#65736C]">
                From weighbridge slips
              </p>
            </div>

            <div>
              <p className="text-xs text-[#65736C]">Avoidable material loss</p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#8F3824] tabular-nums">
                {lossMetric?.valueDisplay ?? '9.1%'}
              </p>
              <p className="mt-0.5 text-[11px] text-[#65736C]">
                Separated from normal peels
              </p>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#65736C]">Sample baseline</p>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#202B27] tabular-nums">
                  3 / 3
                </p>
                <p className="mt-0.5 text-[11px] text-[#65736C]">
                  Operational areas active
                </p>
              </div>
              <Link
                to="/app?mode=demo"
                className="mt-3 inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#174B3A] hover:text-[#347C65] hover:underline"
              >
                <span>Open sample workspace</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
