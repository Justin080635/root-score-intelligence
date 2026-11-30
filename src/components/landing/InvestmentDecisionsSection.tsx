import { motion, useReducedMotion } from 'motion/react';
import { MOTION_TRANSITION_STORY, SECTION_VIEWPORT } from '../../theme/motion';

const VALUE_STEPS = [
  {
    number: '01',
    title: 'Understand where losses occur',
    description:
      'Pinpoint which production batches, warm storage rooms, or backup fuel runs are quietly draining cash.',
  },
  {
    number: '02',
    title: 'Investigate improvement opportunities',
    description:
      'See whether changing shift schedules, upgrading drying, adding cold storage, or shifting power sources tackles the real cause.',
  },
  {
    number: '03',
    title: 'Evaluate the financial implications of proposed improvements',
    description:
      'Compare upfront equipment costs against realistic annual savings—including cautious slower-season months—before spending or borrowing.',
  },
] as const;

export function InvestmentDecisionsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="the-value"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={MOTION_TRANSITION_STORY}
      className="scroll-mt-20 border-t border-[#DDE3DD] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Plain-Language Decision Progression */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-semibold text-[#347C65]">
              Clearer business decisions
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
              Make your next business decision with better information.
            </h2>

            <ol className="mt-8 divide-y divide-[#DDE3DD] border-y border-[#DDE3DD]">
              {VALUE_STEPS.map((step) => (
                <li key={step.number} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#174B3A] tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="text-base font-bold text-[#202B27]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-[#4A5851]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-4 text-xs leading-relaxed text-[#4A5851]">
              Evaluations always reflect your actual records and clear
              assumptions—never guaranteed returns or automated lending decisions.
            </p>
          </div>

          {/* Right: Human Context + Calm Upgrade Comparison Example */}
          <div className="space-y-5 lg:col-span-6">
            <div className="overflow-hidden rounded-[22px] border border-[#DDE3DD] bg-[#F7F6F0]">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E9EFE8]">
                <img
                  src="/src/assets/images/editorial_owner_operations_1796001731183.jpg"
                  alt="Food-processing business owner and operations lead reviewing production records together"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="border-t border-[#DDE3DD] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#174B3A]">
                    Example: Checking if a cold room pays for itself
                  </p>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#6E4B0A]">
                    Illustrative example
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-[#F7F6F0] p-3.5 text-xs">
                  <div>
                    <span className="block text-[#4A5851]">Logged spoilage</span>
                    <strong className="mt-0.5 block font-[family-name:var(--font-mono)] text-sm text-[#8F3824] tabular-nums">
                      2,040 kg
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[#4A5851]">Cold room cost</span>
                    <strong className="mt-0.5 block font-[family-name:var(--font-mono)] text-sm text-[#202B27] tabular-nums">
                      NGN 18.5M
                    </strong>
                  </div>
                  <div>
                    <span className="block text-[#4A5851]">Est. payback</span>
                    <strong className="mt-0.5 block font-[family-name:var(--font-mono)] text-sm text-[#174B3A] tabular-nums">
                      2.9 – 4.1 yrs
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
