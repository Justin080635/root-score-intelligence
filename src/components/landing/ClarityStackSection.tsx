import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';

interface StackStage {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  takeaway: string;
  surfaceClass: string;
  isDark?: boolean;
}

const STACK_STAGES: StackStage[] = [
  {
    id: 'records',
    number: '01',
    title: 'Business records',
    subtitle: 'Everyday floor notes brought into one structure',
    description:
      'Start with the weighbridge slips, batch tallies, warehouse stock counts, and electricity or diesel receipts your team already keeps—without inventing missing numbers.',
    takeaway: 'Every figure keeps its real source: receipt-backed, team log, or rough estimate.',
    surfaceClass: 'bg-white border-[#DDE3DD] text-[#202B27]',
  },
  {
    id: 'understanding',
    number: '02',
    title: 'Operational understanding',
    subtitle: 'See clearly where materials, stock, and power go',
    description:
      'Separate normal crop fractions like peels and husks from preventable waste, spot stock spoiling in warm holding rooms, and match power expenses to finished output.',
    takeaway: 'Know what is truly normal for your crop and what is costing you margin.',
    surfaceClass: 'bg-[#F7F6F0] border-[#DDE3DD] text-[#202B27]',
  },
  {
    id: 'opportunities',
    number: '03',
    title: 'Identified improvement opportunities',
    subtitle: 'Pinpoint practical fixes backed by real numbers',
    description:
      'Instead of guessing whether a cold room, mechanical dryer, or solar-hybrid system is worth the spend, focus on the exact losses and fuel expenses each upgrade targets.',
    takeaway: 'Prioritise changes where operational waste is proven—not assumed.',
    surfaceClass: 'bg-[#E9EFE8] border-[#C5D5CA] text-[#202B27]',
  },
  {
    id: 'decisions',
    number: '04',
    title: 'Better-informed investment decisions',
    subtitle: 'Evaluate costs, payback, and repayment fit honestly',
    description:
      'Test upfront equipment cost against expected annual savings in both normal and slower seasons, and prepare transparent briefs when talking with partners or lenders.',
    takeaway: 'Clear assumptions and honest limits—never guaranteed returns or credit scores.',
    surfaceClass: 'rs-surface-emphasis text-white',
    isDark: true,
  },
];

interface StackedCardProps {
  stage: StackStage;
  index: number;
  total: number;
  progress: MotionValue<number>;
  shouldReduceMotion: boolean;
  isHighlighted: boolean;
  onSelect: () => void;
  articleRef: (el: HTMLElement | null) => void;
}

function StackedStoryCard({
  stage,
  index,
  total,
  progress,
  shouldReduceMotion,
  isHighlighted,
  onSelect,
  articleRef,
}: StackedCardProps) {
  const start = index / total;
  const end = Math.min(1, (index + 1.2) / total);
  const scaleTransform = useTransform(progress, [start, end], [1, 0.96 - (total - 1 - index) * 0.005]);
  const scale = shouldReduceMotion ? 1 : scaleTransform;

  return (
    <motion.article
      ref={articleRef}
      style={{
        scale,
        top: `${96 + index * 18}px`,
      }}
      className={`lg:sticky rounded-[20px] border p-6 shadow-xs transition-colors duration-200 sm:p-8 ${
        stage.surfaceClass
      } ${isHighlighted ? 'ring-2 ring-[#347C65] ring-offset-2 ring-offset-[#F7F6F0]' : ''}`}
      onClick={onSelect}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span
          className={`font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums ${
            stage.isDark ? 'text-[#C6D65A]' : 'text-[#174B3A]'
          }`}
        >
          Stage {stage.number} of 0{total}
        </span>
        <span
          className={`text-[13px] font-medium ${
            stage.isDark ? 'text-[#E9EFE8]/90' : 'text-[#4A5851]'
          }`}
        >
          {stage.subtitle}
        </span>
      </div>

      <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-[24px]">
        {stage.title}
      </h3>

      <p
        className={`mt-3 text-sm leading-relaxed sm:text-base ${
          stage.isDark ? 'text-[#E9EFE8]' : 'text-[#4A5851]'
        }`}
      >
        {stage.description}
      </p>

      <div
        className={`mt-5 border-t pt-4 text-[13px] font-medium leading-relaxed ${
          stage.isDark
            ? 'border-[#E9EFE8]/20 text-[#C6D65A]'
            : 'border-[#DDE3DD] text-[#174B3A]'
        }`}
      >
        {stage.takeaway}
      </div>
    </motion.article>
  );
}

export function ClarityStackSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [selectedStage, setSelectedStage] = useState(0);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end end'],
  });

  const handleSelectStage = (idx: number) => {
    setSelectedStage(idx);
    cardRefs.current[idx]?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  return (
    <section
      id="clarity-journey"
      ref={containerRef}
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Sticky Editorial Anchor + 3D Clarity Stack Visual on Desktop */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <p className="text-[13px] font-semibold text-[#174B3A]">
            From uncertainty to clarity
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
            How daily operations turn into confident business decisions
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4A5851] sm:text-base">
            Root Score connects four natural steps—moving from scattered
            shop-floor records to practical investment judgement without hiding
            gaps or assumptions.
          </p>

          <div className="mt-6 overflow-hidden rounded-[20px] border border-[#DDE3DD] bg-white shadow-xs">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F6F0]">
              <img
                src="/src/assets/images/clarity_stack_sculpture_1796031329639.jpg"
                alt="Four-tier architectural sculpture representing the progression from raw floor records to operational understanding, upgrade opportunities, and confident capital decisions"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Interactive Stage Navigator */}
          <div className="mt-6 space-y-2 border-t border-[#DDE3DD] pt-5">
            {STACK_STAGES.map((stage, idx) => {
              const active = selectedStage === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2 text-left text-[13px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] ${
                    active
                      ? 'bg-[#174B3A] font-semibold text-white shadow-xs'
                      : 'text-[#4A5851] hover:bg-[#E9EFE8] hover:text-[#174B3A]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums">
                      {stage.number}
                    </span>
                    <span>{stage.title}</span>
                  </span>
                  <span className="text-xs opacity-85">
                    {active ? 'Focused' : 'Inspect'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stacked Storytelling Deck */}
        <div className="space-y-6 lg:col-span-7">
          {STACK_STAGES.map((stage, index) => (
            <StackedStoryCard
              key={stage.id}
              stage={stage}
              index={index}
              total={STACK_STAGES.length}
              progress={scrollYProgress}
              shouldReduceMotion={shouldReduceMotion}
              isHighlighted={selectedStage === index}
              onSelect={() => setSelectedStage(index)}
              articleRef={(el) => {
                cardRefs.current[index] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
