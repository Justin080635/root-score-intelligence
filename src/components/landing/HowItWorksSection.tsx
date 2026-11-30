import { useState } from 'react';
import { motion } from 'motion/react';
import { MOTION_TRANSITION_STORY, SECTION_VIEWPORT } from '../../theme/motion';
import { OperationalPathwayVisual } from './LandingIllustrations';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Bring together your business operating records.',
    summary:
      'Enter raw purchase weights, finished batch tallies, storage checks, and electricity or diesel bills into one calm logbook.',
    detail:
      'When part of a month is still missing, Root Score notes the gap clearly instead of filling blanks with optimistic guesses.',
  },
  {
    number: '02',
    title: 'Understand how materials, production and energy are performing.',
    summary:
      'See what share of purchased crop becomes sellable product, what is normal by-product, and how much stock or power is lost.',
    detail:
      'Every figure stays tied to plain language so managers and owners share the same picture without needing technical training.',
  },
  {
    number: '03',
    title: 'Identify opportunities and estimate their financial implications.',
    summary:
      'Pinpoint recurring waste—such as ambient storage spoilage or heavy generator reliance—and check what an upgrade could save.',
    detail:
      'Test realistic payback and slower-month conditions side by side before committing capital.',
  },
  {
    number: '04',
    title: 'Use transparent evidence and reports to support decisions.',
    summary:
      'Export structured operational summaries that clearly distinguish receipt-backed records from team logs and rough estimates.',
    detail:
      'Give co-owners, advisors, and financiers clear facts alongside disclosed assumptions and reporting limits.',
  },
] as const;

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <motion.section
      id="how-it-works"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={MOTION_TRANSITION_STORY}
      className="scroll-mt-20 border-y border-[#DDE3DD] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#347C65]">
              How it works
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
              A steady path from daily operations to clear decisions
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#65736C]">
            Select any stage below to follow how everyday business information
            moves through the platform.
          </p>
        </div>

        {/* Visual Pathway Explanation */}
        <div className="mt-10 rounded-[20px] border border-[#DDE3DD] bg-[#F7F6F0] p-4 sm:p-6">
          <OperationalPathwayVisual activeStep={activeStep} />
        </div>

        {/* Four Editorial Steps */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = index === activeStep;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(index)}
                aria-pressed={isActive}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] ${
                  isActive
                    ? 'border-[#174B3A] bg-[#E9EFE8]/65'
                    : 'border-[#DDE3DD] bg-white hover:border-[#347C65]/60 hover:bg-[#F7F6F0]/60'
                }`}
              >
                <div>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#347C65] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-[#202B27]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#65736C]">
                    {step.summary}
                  </p>
                </div>

                <p className="mt-4 border-t border-[#DDE3DD] pt-3 text-xs leading-relaxed text-[#202B27]">
                  {step.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
