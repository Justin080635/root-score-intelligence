import { motion } from 'motion/react';
import { MOTION_TRANSITION_STORY, SECTION_VIEWPORT } from '../../theme/motion';

export function InvestmentDecisionsSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={MOTION_TRANSITION_STORY}
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#347C65]">
              Investment &amp; financing readiness
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
              Better-informed equipment and financing decisions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#65736C]">
              Buying cold storage, mechanical dryers, or solar-hybrid power is
              a major commitment. Knowing where losses actually occur lets you
              test whether an upgrade pays for itself—before taking on debt.
            </p>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-[#DDE3DD] bg-white">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#E9EFE8]">
              <img
                src="/src/assets/images/editorial_owner_operations_1796001731183.jpg"
                alt="Plant owner and operations manager reviewing production records and equipment budgets together overlooking the factory floor"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="border-t border-[#DDE3DD] px-5 py-3.5 text-xs leading-relaxed text-[#65736C]">
              Where sufficient operating records exist, compare upfront
              equipment costs against realistic annual savings and loan
              repayment schedules.
            </p>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div className="relative overflow-hidden rounded-[20px] border border-[#DDE3DD] bg-[#E9EFE8]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src="/src/assets/images/solar_coldroom_model_1796031330999.jpg"
                alt="3D architectural cutaway model of a solar-assisted modular cold storage facility for agro-processing operations"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="rs-surface-glass m-4 rounded-xl border p-4 sm:absolute sm:inset-x-4 sm:bottom-4 sm:m-0">
              <p className="text-xs font-semibold text-[#174B3A]">
                Example Upgrade Case · Solar-Assisted Cold Storage
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#202B27]">
                Connects documented ambient storage spoilage directly against equipment CapEx, operating costs, and slower-month sensitivity.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DDE3DD] bg-white p-6">
            <h3 className="text-sm font-semibold text-[#202B27]">
              What Root Score does—and does not—do for financing
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#65736C]">
              <li>
                Helps estimate potential operating savings and payback timelines
                from your own facility records.
              </li>
              <li>
                Shows how expected project savings compare with proposed loan
                repayments in both normal and slower trading months.
              </li>
              <li className="text-[#202B27]">
                Root Score Intelligence never guarantees financial savings,
                scores business credit, grants loans, approves loans, or
                predicts borrower default.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
