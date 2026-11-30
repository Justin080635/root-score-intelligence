import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  MOTION_TRANSITION_CARD,
  MOTION_TRANSITION_STORY,
  SECTION_VIEWPORT,
} from '../../theme/motion';

const REALITY_CHAPTERS = [
  {
    id: 'materials',
    number: '01',
    heading: 'You pay for raw harvests—yet part of what you buy never reaches sale.',
    body: 'Peels, husks, moisture loss, and floor spillage mix together during busy shifts. Without separating normal crop parts from preventable waste, it is hard to see how much usable product is actually slipping away.',
    image: '/src/assets/images/editorial_material_harvest_1796001731385.jpg',
    alt: 'Freshly harvested cassava roots and grains beside stainless weighing bowls separating clean flour from crop peelings',
    caption: 'Separating usable product and normal crop peelings from preventable losses',
  },
  {
    id: 'storage',
    number: '02',
    heading: 'Stock waiting in warm storage quietly loses quality and cash.',
    body: 'When perishable raw produce arrives faster than lines can process it, ambient holding takes its toll. Spoiled crates rarely show up in one place until working capital feels tight.',
    image: '/src/assets/images/editorial_storage_warehouse_1796001731320.jpg',
    alt: 'Agricultural warehouse with stacked woven burlap grain sacks and wooden crates beside a stainless cold-storage door',
    caption: 'Tracking how long raw stock sits in ambient rooms versus cold storage',
  },
  {
    id: 'energy',
    number: '03',
    heading: 'Power and diesel costs rise without showing what each batch used.',
    body: 'Utility bills, diesel drums, and dryer fuel receipts sit in separate folders from daily production tallies—leaving owners unsure which equipment or outages are driving up unit costs.',
    image: '/src/assets/images/editorial_energy_solar_1796001731558.jpg',
    alt: 'Commercial food processing warehouse with rooftop solar array and green backup diesel power generator',
    caption: 'Connecting grid power, solar generation, and backup diesel to actual output',
  },
] as const;

export function OperationalRealitySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = REALITY_CHAPTERS[activeIndex];

  return (
    <motion.section
      id="operational-reality"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={MOTION_TRANSITION_STORY}
      className="scroll-mt-20 border-y border-[#DDE3DD] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#174B3A]">
              The business problem
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
              Scattered records hide where materials, stock, and cash are slipping away.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A5851]">
              Every processing business tracks weighbridge slips, stock counts,
              and fuel bills. When those notes live in separate folders, critical
              patterns remain invisible—and deciding whether to buy new
              equipment feels like guesswork.
            </p>
          </div>
        </div>

        {/* Six everyday gaps owners recognise immediately */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Materials enter production without clear visibility into where they end up.',
            'Perishable stock expires or spoils while waiting in warm rooms.',
            'Finished production output falls short of what raw inputs promised.',
            'Electricity and diesel costs climb without showing which line used them.',
            'Unexplained weight differences blur normal peels together with real losses.',
            'Major equipment upgrades are hard to judge without proven savings math.',
          ].map((problem, idx) => (
            <div
              key={problem}
              className="flex items-start gap-3 rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/75 px-4 py-3.5 text-[13px] leading-snug text-[#202B27]"
            >
              <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#347C65] tabular-nums">
                0{idx + 1}
              </span>
              <span>{problem}</span>
            </div>
          ))}
        </div>

        {/* Visual Storytelling Split: Interactive Chapter Narrative + Editorial Frame */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="divide-y divide-[#DDE3DD] border-y border-[#DDE3DD] lg:col-span-5">
            {REALITY_CHAPTERS.map((chapter, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`block min-h-[48px] w-full py-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] ${
                    isActive
                      ? 'rounded-xl bg-[#E9EFE8]/75 px-4'
                      : 'px-2 hover:bg-[#F7F6F0]/80'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#174B3A] tabular-nums">
                      {chapter.number}
                    </span>
                    <h3 className="text-[17px] font-semibold leading-snug text-[#202B27]">
                      {chapter.heading}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#4A5851]">
                    {chapter.body}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[22px] border border-[#DDE3DD] bg-[#F7F6F0] shadow-[0_14px_34px_-18px_rgba(23,75,58,0.16)]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EFE8]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.alt}
                    referrerPolicy="no-referrer"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.75, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: shouldReduceMotion ? 1 : 0.75 }}
                    transition={MOTION_TRANSITION_CARD}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE3DD] bg-white px-5 py-3.5 text-[13px]">
                <span className="font-medium text-[#202B27]">
                  {current.caption}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#4A5851]">
                  {current.number} / 03
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
