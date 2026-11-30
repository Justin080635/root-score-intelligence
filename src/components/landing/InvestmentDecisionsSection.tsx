import { motion, useReducedMotion } from 'motion/react';
import { MOTION_TRANSITION_STORY, SECTION_VIEWPORT } from '../../theme/motion';

export function InvestmentDecisionsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={MOTION_TRANSITION_STORY}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-6">
          <div>
            <p className="text-[13px] font-semibold text-[#174B3A]">
              Investment &amp; financing readiness
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
              Better-informed equipment and financing decisions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5851]">
              Buying cold storage, mechanical dryers, or solar-hybrid power is
              a major commitment. Knowing where losses actually occur lets you
              test whether an upgrade pays for itself—before taking on debt.
            </p>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-[#DDE3DD] bg-white shadow-xs">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#E9EFE8]">
              <img
                src="/src/assets/images/editorial_owner_operations_1796001731183.jpg"
                alt="Plant owner and operations manager reviewing production records and equipment budgets together overlooking the factory floor"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="border-t border-[#DDE3DD] px-5 py-4 text-[13px] leading-relaxed text-[#4A5851]">
              Where sufficient operating records exist, compare upfront
              equipment costs against realistic annual savings and loan
              repayment schedules.
            </p>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div className="relative overflow-hidden rounded-[22px] border border-[#DDE3DD] bg-[#E9EFE8] shadow-xs">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src="/src/assets/images/solar_coldroom_model_1796031330999.jpg"
                alt="3D architectural cutaway model of a solar-assisted modular cold storage facility for agro-processing operations"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="rs-surface-glass m-4 rounded-xl border p-4 sm:absolute sm:inset-x-4 sm:bottom-4 sm:m-0">
              <p className="text-[13px] font-semibold text-[#174B3A]">
                Example upgrade case · Solar-assisted cold storage
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[#202B27]">
                Connects documented ambient storage spoilage directly against equipment upfront cost, running expenses, and slower-month sensitivity.
              </p>
            </div>
          </div>

          <div className="rounded-[20px] border border-[#DDE3DD] bg-white p-6 shadow-xs">
            <h3 className="text-base font-semibold text-[#202B27]">
              Clear financial metrics—without hiding assumptions
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg bg-[#F7F6F0] px-3 py-2">
                <span className="font-semibold text-[#174B3A]">Investment cost</span>
                <p className="mt-0.5 text-[#4A5851]">Upfront quote &amp; running cost</p>
              </div>
              <div className="rounded-lg bg-[#F7F6F0] px-3 py-2">
                <span className="font-semibold text-[#174B3A]">Estimated savings</span>
                <p className="mt-0.5 text-[#4A5851]">Tied to logged losses &amp; fuel</p>
              </div>
              <div className="rounded-lg bg-[#F7F6F0] px-3 py-2">
                <span className="font-semibold text-[#174B3A]">Payback &amp; scenarios</span>
                <p className="mt-0.5 text-[#4A5851]">Normal vs. slower harvest tests</p>
              </div>
              <div className="rounded-lg bg-[#F7F6F0] px-3 py-2">
                <span className="font-semibold text-[#174B3A]">Repayment coverage</span>
                <p className="mt-0.5 text-[#4A5851]">Compare savings to loan terms</p>
              </div>
            </div>
            <p className="mt-3.5 border-t border-[#DDE3DD] pt-3 text-xs leading-relaxed text-[#4A5851]">
              Results always depend on the quality and completeness of your
              available records. Root Score Intelligence never guarantees
              financial savings, scores business credit, grants loans, or
              predicts borrower default.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
