import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../ui/BrandMark';
import { LinkButton } from '../ui/Button';

export function LandingFooter() {
  return (
    <div className="bg-[#F7F6F0]">
      {/* Section 5 — Final CTA */}
      <section
        id="final-cta"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="rs-surface-emphasis rounded-[24px] border px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-bold tracking-tight text-balance sm:text-4xl">
                Your business has more to tell you.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E9EFE8]">
                Start understanding what your business resources are really
                producing.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <LinkButton
                to="/app"
                variant="emphasis-light"
                size="lg"
                className="!bg-[#C6D65A] !border-[#C6D65A] !text-[#174B3A] hover:!bg-white hover:!border-white"
              >
                <span>Explore the platform</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                to="/app?mode=demo"
                variant="ghost"
                size="lg"
                className="!border !border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
              >
                View sample facility
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Structured Footer */}
      <footer className="border-t border-[#DDE3DD] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <div className="flex items-center gap-2.5">
                <BrandMark className="h-7 w-7 shrink-0" />
                <span className="text-[15px] font-bold tracking-tight text-[#174B3A]">
                  Root Score Intelligence
                </span>
              </div>
              <p className="max-w-sm text-[13px] leading-relaxed text-[#4A5851]">
                Helping food-processing SMEs understand where materials, stock,
                and energy are lost—and whether operational improvements pay off.
              </p>
            </div>

            <div className="space-y-2.5 md:col-span-3">
              <h3 className="text-[13px] font-semibold text-[#202B27]">Overview</h3>
              <ul className="space-y-2 text-[13px] text-[#4A5851]">
                <li>
                  <a href="#the-problem" className="hover:text-[#174B3A]">
                    The problem
                  </a>
                </li>
                <li>
                  <a href="#the-product" className="hover:text-[#174B3A]">
                    Inside Root Score
                  </a>
                </li>
                <li>
                  <a href="#the-value" className="hover:text-[#174B3A]">
                    Better decisions
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 md:col-span-4">
              <h3 className="text-[13px] font-semibold text-[#202B27]">
                Workspace
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] text-[#4A5851]">
                <li>
                  <Link to="/app" className="hover:text-[#174B3A]">
                    Business overview
                  </Link>
                </li>
                <li>
                  <Link to="/app/operations" className="hover:text-[#174B3A]">
                    Operations
                  </Link>
                </li>
                <li>
                  <Link to="/app/inventory" className="hover:text-[#174B3A]">
                    Inventory &amp; spoilage
                  </Link>
                </li>
                <li>
                  <Link to="/app/energy" className="hover:text-[#174B3A]">
                    Energy
                  </Link>
                </li>
                <li>
                  <Link to="/app/investments" className="hover:text-[#174B3A]">
                    Investment analysis
                  </Link>
                </li>
                <li>
                  <Link to="/app/reports" className="hover:text-[#174B3A]">
                    Reports
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-[#DDE3DD] pt-6 text-[13px] text-[#4A5851] sm:flex-row sm:items-center sm:justify-between">
            <span>Root Score Intelligence</span>
            <span>Operational clarity tool · Not a credit score</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
