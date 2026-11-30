import { motion, useReducedMotion } from 'motion/react';
import { MOTION_TRANSITION_STORY, SECTION_VIEWPORT } from '../../theme/motion';

export function OperationalRealitySection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="the-problem"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={MOTION_TRANSITION_STORY}
      className="scroll-mt-20 border-y border-[#DDE3DD] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[13px] font-semibold text-[#347C65]">
            Where money slips away
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
            Materials go in. Products come out. But what happens in between?
          </h2>
        </div>

        {/* Three Visually Distinct, Concise Problem Presentations */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 1. Materials lost during production — Proportional Split Visual */}
          <article className="flex flex-col justify-between rounded-[22px] border border-[#DDE3DD] bg-[#F7F6F0]/75 p-6">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#174B3A] tabular-nums">
                01
              </span>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-[#202B27]">
                Materials lost during production
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A5851]">
                Raw harvests enter the floor, yet finished bags fall short. When
                normal peels mix with spillage and scorching, real waste stays
                invisible.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-[#DDE3DD] bg-white p-4">
              <p className="text-xs font-medium text-[#4A5851]">
                What happens to raw intake
              </p>
              <div className="mt-2.5 flex h-3.5 w-full overflow-hidden rounded-full bg-[#E9EFE8]">
                <div className="h-full w-[68%] bg-[#174B3A]" />
                <div className="h-full w-[16%] bg-[#347C65]" />
                <div className="h-full w-[16%] bg-[#C96C55]" />
              </div>
              <div className="mt-2.5 flex flex-wrap justify-between gap-2 text-[11px] font-medium">
                <span className="text-[#174B3A]">Sold bags</span>
                <span className="text-[#347C65]">Normal peels</span>
                <span className="text-[#8F3824]">Unseen floor loss</span>
              </div>
            </div>
          </article>

          {/* 2. Stock that spoils or goes unused — Editorial Storage Photo */}
          <article className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#DDE3DD] bg-white">
            <div className="p-6 pb-5">
              <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#6E4B0A] tabular-nums">
                02
              </span>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-[#202B27]">
                Stock that spoils or goes unused
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A5851]">
                Perishable crops and packed goods lose quality fast when
                deliveries wait too long in warm rooms or sit overlooked in the
                store.
              </p>
            </div>

            <div className="border-t border-[#DDE3DD] bg-[#F7F6F0]">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E9EFE8]">
                <img
                  src="/src/assets/images/editorial_storage_warehouse_1796001731320.jpg"
                  alt="Stacked sacks and wooden crates waiting beside a cold storage door in an agro-processing warehouse"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="px-5 py-3 text-xs font-medium text-[#6E4B0A]">
                Warm holding queues turn fresh stock into quiet write-offs
              </p>
            </div>
          </article>

          {/* 3. Energy consumed without clear visibility — Disconnected Fuel Ledger Visual */}
          <article className="flex flex-col justify-between rounded-[22px] border border-[#DDE3DD] bg-[#F7F6F0]/75 p-6">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#174B3A] tabular-nums">
                03
              </span>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-[#202B27]">
                Energy consumed without clear visibility
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A5851]">
                Electricity bills, diesel drums, and dryer gas receipts stack up
                in separate folders—without showing what each shift actually
                cost to run.
              </p>
            </div>

            <div className="mt-6 space-y-2 rounded-xl border border-[#DDE3DD] bg-white p-4 text-xs">
              <div className="flex items-center justify-between border-b border-[#E9EFE8] pb-2">
                <span className="font-medium text-[#202B27]">Grid power bill</span>
                <span className="font-[family-name:var(--font-mono)] text-[#4A5851]">
                  kWh · Separate sheet
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#E9EFE8] pb-2">
                <span className="font-medium text-[#202B27]">Generator diesel</span>
                <span className="font-[family-name:var(--font-mono)] text-[#6E4B0A]">
                  Litres · Paper receipt
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#202B27]">Dryer cooking gas</span>
                <span className="font-[family-name:var(--font-mono)] text-[#4A5851]">
                  kg · No batch link
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </motion.section>
  );
}
