import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../ui/BrandMark';

export function LandingFooter() {
  return (
    <div className="bg-[#F7F6F0]">
      {/* Section 9 — Final Call to Action (Surface C) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="rs-surface-emphasis rounded-[20px] border px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wide text-[#C6D65A]">
                Start with clarity
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-4xl">
                Turn everyday operational records into clearer production and investment decisions.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E9EFE8] sm:text-base">
                Step inside the Root Score Intelligence workspace to see how
                materials, storage, energy, and equipment upgrades fit together
                in one calm view.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <Link
                to="/app"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#C6D65A] px-5 py-3 text-sm font-semibold text-[#174B3A] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore the platform</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/app?mode=demo"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Open sample workspace
              </Link>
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
                <span className="text-sm font-bold tracking-tight text-[#174B3A]">
                  Root Score Intelligence
                </span>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-[#65736C]">
                Resource-efficiency and investment intelligence for
                food-processing SMEs. Built around recorded operational
                evidence and honest financial assumptions.
              </p>
            </div>

            <div className="space-y-2.5 md:col-span-3">
              <h3 className="text-xs font-semibold text-[#202B27]">Website</h3>
              <ul className="space-y-2 text-xs text-[#65736C]">
                <li>
                  <a href="#operational-reality" className="hover:text-[#174B3A]">
                    Floor realities
                  </a>
                </li>
                <li>
                  <a href="#clarity-journey" className="hover:text-[#174B3A]">
                    From uncertainty to clarity
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#174B3A]">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="hover:text-[#174B3A]">
                    Core capabilities
                  </a>
                </li>
                <li>
                  <a href="#transparency" className="hover:text-[#174B3A]">
                    Trust &amp; transparency
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5 md:col-span-4">
              <h3 className="text-xs font-semibold text-[#202B27]">
                Platform Workspace
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#65736C]">
                <li>
                  <Link to="/app" className="hover:text-[#174B3A]">
                    Business Overview
                  </Link>
                </li>
                <li>
                  <Link to="/app/operations" className="hover:text-[#174B3A]">
                    Operations
                  </Link>
                </li>
                <li>
                  <Link to="/app/inventory" className="hover:text-[#174B3A]">
                    Inventory &amp; Spoilage
                  </Link>
                </li>
                <li>
                  <Link to="/app/energy" className="hover:text-[#174B3A]">
                    Energy
                  </Link>
                </li>
                <li>
                  <Link to="/app/investments" className="hover:text-[#174B3A]">
                    Investment Analysis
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

          <div className="mt-8 flex flex-col gap-2 border-t border-[#DDE3DD] pt-6 text-[11px] text-[#65736C] sm:flex-row sm:items-center sm:justify-between">
            <span>Root Score Intelligence · Resource-Efficiency &amp; Investment Intelligence</span>
            <span>No credit scoring or automated loan approval</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
