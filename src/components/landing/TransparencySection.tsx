import { motion, useReducedMotion } from 'motion/react';
import { MOTION_TRANSITION_STORY, SECTION_VIEWPORT } from '../../theme/motion';

const TRUST_COMMITMENTS = [
  {
    number: '01',
    title: 'Recorded information is distinguished from estimates',
    description:
      'Every figure keeps its real basis—receipt-backed records, internal team logs, or rough gap fills—so owners and reviewers never mistake an assumption for a measured reading.',
  },
  {
    number: '02',
    title: 'Assumptions are disclosed openly',
    description:
      'Expected savings, equipment running costs, and slower-season scenarios always appear alongside the reasoning used to calculate them.',
  },
  {
    number: '03',
    title: 'Missing information is not automatically treated as zero',
    description:
      'If a week of weighbridge slips or generator hours was not recorded, the platform flags the missing coverage instead of pretending nothing happened.',
  },
  {
    number: '04',
    title: 'Results depend on the quality and coverage of business records',
    description:
      'Insights become stronger as daily batch logs, stock counts, and meter readings become more complete across the reporting period.',
  },
  {
    number: '05',
    title: 'Financial projections are estimates, not guarantees',
    description:
      'Operational forecasts reflect past baselines and stated assumptions. Harvest quality, energy tariffs, and market demand remain outside software guarantees.',
  },
  {
    number: '06',
    title: 'The platform does not make automatic lending decisions',
    description:
      'Root Score Intelligence is an operational and investment clarity tool—it is not a credit-scoring bureau, default model, or automated loan approval engine.',
  },
] as const;

export function TransparencySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="transparency"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={MOTION_TRANSITION_STORY}
      className="scroll-mt-20 border-t border-[#DDE3DD] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#174B3A]">
            Trust and transparency
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
            Honest intelligence that respects how real businesses operate
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4A5851] sm:text-base">
            Credible decisions come from knowing both what your numbers show and
            where records remain incomplete.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#DDE3DD] pt-10 md:grid-cols-2 lg:grid-cols-3">
          {TRUST_COMMITMENTS.map((item) => (
            <div key={item.number} className="space-y-2.5">
              <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#174B3A] tabular-nums">
                {item.number}
              </span>
              <h3 className="text-[17px] font-semibold leading-snug text-[#202B27]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4A5851]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
