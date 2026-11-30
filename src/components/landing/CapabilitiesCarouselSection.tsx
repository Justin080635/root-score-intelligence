import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MOTION_TRANSITION_CARD } from '../../theme/motion';
import { EvidenceBriefPreview } from './LandingIllustrations';

interface CapabilitySlide {
  id: string;
  number: string;
  shortTab: string;
  title: string;
  headline: string;
  description: string;
  practicalExample: string;
  image?: string;
  alt?: string;
}

const CAPABILITY_SLIDES: CapabilitySlide[] = [
  {
    id: 'production-materials',
    number: '01',
    shortTab: 'Materials & Output',
    title: 'Production and material tracking',
    headline: 'Know how much purchased crop actually becomes sellable goods',
    description:
      'Log raw crop weights going into processing alongside finished batches coming out, so normal husks or peels never blur together with preventable floor waste.',
    practicalExample:
      'Helpful when batch outputs dip and you want to see whether the cause is crop quality or processing loss.',
    image: '/src/assets/images/sme_processing_facility_1795982530012.jpg',
    alt: 'Stainless steel grain hoppers and woven sacks inside a processing workshop',
  },
  {
    id: 'inventory-spoilage',
    number: '02',
    shortTab: 'Stock & Spoilage',
    title: 'Inventory and spoilage visibility',
    headline: 'Spot stock spoiling before it reaches your lines or customers',
    description:
      'Keep clear track of how long perishable harvests sit in ambient storage rooms, log damaged stock, and see the cash value exposed when queues build up.',
    practicalExample:
      'Helpful when deliveries cluster around harvest peaks and raw roots sit waiting too long.',
    image: '/src/assets/images/editorial_storage_warehouse_1796001731320.jpg',
    alt: 'Stacked agricultural grain sacks and timber crates beside a cold-storage door',
  },
  {
    id: 'energy-monitoring',
    number: '03',
    shortTab: 'Energy Use',
    title: 'Energy-use monitoring',
    headline: 'Match utility bills and generator fuel to what you produced',
    description:
      'Bring grid electricity bills, backup diesel purchases, and thermal dryer fuel receipts together against monthly output so rising power costs have clear context.',
    practicalExample:
      'Helpful when diesel generator hours creep up quietly during grid outages.',
    image: '/src/assets/images/editorial_energy_solar_1796001731558.jpg',
    alt: 'Agro-processing building with rooftop solar panels and backup diesel generator',
  },
  {
    id: 'resource-efficiency',
    number: '04',
    shortTab: 'Efficiency View',
    title: 'Resource-efficiency analysis',
    headline: 'See patterns across materials, storage, and energy together',
    description:
      'Understand how holding delays, moisture changes, and fuel expenses interact across your plant—without needing spreadsheet formulas or engineering background.',
    practicalExample:
      'Helpful for monthly review meetings between owners, plant leads, and quality teams.',
    image: '/src/assets/images/editorial_material_harvest_1796001731385.jpg',
    alt: 'Fresh roots and grains alongside stainless weighing bowls of milled flour and separated peelings',
  },
  {
    id: 'investment-analysis',
    number: '05',
    shortTab: 'Upgrade Checks',
    title: 'Improvement investment analysis',
    headline: 'Test whether upgrades pay for themselves before spending',
    description:
      'Compare proposed cold storage, mechanical dryers, or solar-hybrid upgrades against your actual loss baseline, including slower-business sensitivity checks.',
    practicalExample:
      'Helpful when deciding whether to self-fund an upgrade or explore equipment financing.',
    image: '/src/assets/images/editorial_owner_operations_1796001731183.jpg',
    alt: 'Business owner and plant operations manager reviewing upgrade plans above a processing floor',
  },
  {
    id: 'evidence-reporting',
    number: '06',
    shortTab: 'Business Briefs',
    title: 'Evidence-based business reporting',
    headline: 'Share clear operational briefs that state both facts and limits',
    description:
      'Generate structured summaries showing what is backed by weighbridge slips and receipts, what came from team logs, and where records still remain partial.',
    practicalExample:
      'Helpful when preparing honest documentation for co-owners, advisors, or lenders.',
  },
];

export function CapabilitiesCarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = CAPABILITY_SLIDES.length;
  const activeSlide = CAPABILITY_SLIDES[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) {
      return;
    }
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (delta > 45) {
      goNext();
    } else if (delta < -45) {
      goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      aria-roledescription="carousel"
      aria-label="Core platform capabilities"
      onKeyDown={handleKeyDown}
    >
      {/* Header + Controls */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#347C65]">
            Core capabilities
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
            Six practical tools built around how processing businesses run
          </h2>
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#65736C] tabular-nums">
            {activeSlide.number} / 0{total}
          </span>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous capability"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DDE3DD] bg-white text-[#202B27] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next capability"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DDE3DD] bg-white text-[#202B27] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Chapter Index Bar */}
      <div
        role="tablist"
        aria-label="Choose a capability area"
        className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {CAPABILITY_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] ${
                isActive
                  ? 'border-[#174B3A] bg-[#174B3A] font-semibold text-white'
                  : 'border-[#DDE3DD] bg-white text-[#65736C] hover:border-[#347C65] hover:text-[#202B27]'
              }`}
            >
              <span className="block font-[family-name:var(--font-mono)] text-[10px] opacity-80">
                {slide.number}
              </span>
              <span className="mt-0.5 block whitespace-nowrap font-medium">{slide.shortTab}</span>
            </button>
          );
        })}
      </div>

      {/* Active Editorial Showcase Slide (Consistent Fixed Min-Height + Motion Transition) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="mt-6 overflow-hidden rounded-[20px] border border-[#DDE3DD] bg-white"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={MOTION_TRANSITION_CARD}
            aria-live="polite"
            className="grid grid-cols-1 items-stretch lg:min-h-[420px] lg:grid-cols-12"
          >
            {/* Media / Visual Side */}
            <div className="bg-[#E9EFE8] p-4 sm:p-6 lg:col-span-6">
              {activeSlide.image ? (
                <div className="h-64 w-full overflow-hidden rounded-2xl border border-[#DDE3DD] sm:h-80 lg:h-full">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.alt ?? activeSlide.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-full min-h-[280px]">
                  <EvidenceBriefPreview />
                </div>
              )}
            </div>

            {/* Editorial Copy Side */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#347C65]">
                  {activeSlide.number} · {activeSlide.title}
                </p>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-[#202B27] text-balance sm:text-2xl">
                  {activeSlide.headline}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#65736C] sm:text-base">
                  {activeSlide.description}
                </p>
              </div>

              <div className="mt-8 border-t border-[#DDE3DD] pt-5">
                <p className="text-xs font-semibold text-[#174B3A]">
                  When it helps most
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#65736C]">
                  {activeSlide.practicalExample}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
