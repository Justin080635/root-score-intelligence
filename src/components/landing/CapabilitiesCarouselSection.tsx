import { useState } from 'react';
import { CardCarousel } from '../ui/CardCarousel';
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
    shortTab: 'Materials & output',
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
    shortTab: 'Stock & spoilage',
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
    shortTab: 'Energy use',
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
    shortTab: 'Efficiency view',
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
    shortTab: 'Upgrade checks',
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
    shortTab: 'Business briefs',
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

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="text-[13px] font-semibold text-[#174B3A]">
          What Root Score helps you understand
        </p>
        <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
          Six practical lenses built around how processing businesses operate
        </h2>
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
              className={`min-h-[50px] rounded-2xl border px-3.5 py-2.5 text-left text-[13px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] ${
                isActive
                  ? 'border-[#174B3A] bg-[#174B3A] font-semibold text-white shadow-xs'
                  : 'border-[#DDE3DD] bg-white text-[#4A5851] hover:border-[#347C65] hover:text-[#202B27]'
              }`}
            >
              <span className="block font-[family-name:var(--font-mono)] text-xs opacity-85">
                {slide.number}
              </span>
              <span className="mt-0.5 block leading-tight font-medium">
                {slide.shortTab}
              </span>
            </button>
          );
        })}
      </div>

      {/* Horizontal Snap-Scroll Showcase Carousel with Next-Card Peek */}
      <CardCarousel
        items={CAPABILITY_SLIDES}
        getKey={(slide) => slide.id}
        ariaLabel="Core platform capabilities"
        slideClassName="basis-[94%] sm:basis-[88%] lg:basis-[86%]"
        controlledIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        className="mt-6"
        headerLeft={
          <p className="text-[13px] text-[#4A5851]">
            Swipe, use arrow keys, or select any capability above to explore.
          </p>
        }
        renderItem={(slide, _idx, isActive) => (
          <article
            className={`grid h-full grid-cols-1 items-stretch overflow-hidden rounded-[22px] border bg-white transition-all duration-200 lg:min-h-[410px] lg:grid-cols-12 ${
              isActive
                ? 'border-[#347C65]/45 shadow-[0_14px_34px_-16px_rgba(23,75,58,0.18)]'
                : 'border-[#DDE3DD] opacity-90'
            }`}
          >
            {/* Media / Visual Side */}
            <div className="bg-[#E9EFE8] p-4 sm:p-6 lg:col-span-6">
              {slide.image ? (
                <div className="h-60 w-full overflow-hidden rounded-2xl border border-[#DDE3DD] sm:h-72 lg:h-full">
                  <img
                    src={slide.image}
                    alt={slide.alt ?? slide.title}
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
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-9">
              <div>
                <p className="text-[13px] font-semibold text-[#174B3A]">
                  <span className="font-[family-name:var(--font-mono)] mr-1.5">
                    {slide.number}
                  </span>
                  · {slide.title}
                </p>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-[#202B27] text-balance sm:text-[26px] sm:leading-snug">
                  {slide.headline}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#4A5851] sm:text-base">
                  {slide.description}
                </p>
              </div>

              <div className="mt-7 border-t border-[#DDE3DD] pt-5">
                <p className="text-[13px] font-semibold text-[#174B3A]">
                  When it helps most
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A5851]">
                  {slide.practicalExample}
                </p>
              </div>
            </div>
          </article>
        )}
      />
    </section>
  );
}
