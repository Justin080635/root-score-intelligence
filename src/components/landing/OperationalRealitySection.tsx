import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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
  const current = REALITY_CHAPTERS[activeIndex];

  return (
    <motion.section
      id="operational-reality"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={MOTION_TRANSITION_STORY}
      className="scroll-mt-20 border-y border-[#DDE3DD] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#347C65]">
            The reality on the floor
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
            Most businesses already work hard. Scattered records hide where value is leaking.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#65736C]">
            Every processing plant tracks weights, storage, and fuel every week.
            When those notes live apart, critical links stay invisible—and
            deciding where to invest next feels like guesswork.
          </p>
        </div>

        {/* Visual Storytelling Split: Interactive Chapter Narrative + Editorial Frame */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="divide-y divide-[#DDE3DD] border-y border-[#DDE3DD] lg:col-span-5">
            {REALITY_CHAPTERS.map((chapter, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`block w-full py-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] ${
                    isActive ? 'bg-[#E9EFE8]/55 px-4' : 'px-2 hover:bg-[#F7F6F0]/70'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#347C65] tabular-nums">
                      {chapter.number}
                    </span>
                    <h3 className="text-base font-semibold leading-snug text-[#202B27]">
                      {chapter.heading}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#65736C]">
                    {chapter.body}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[20px] border border-[#DDE3DD] bg-[#F7F6F0]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EFE8]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.alt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.7, scale: 1.01 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.7 }}
                    transition={MOTION_TRANSITION_CARD}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE3DD] bg-white px-5 py-3.5 text-xs">
                <span className="font-medium text-[#202B27]">
                  {current.caption}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#65736C]">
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
