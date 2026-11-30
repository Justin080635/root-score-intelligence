import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../ui/BrandMark';
import { LinkButton } from '../ui/Button';

export function LandingFooter() {
  return (
    <div className="bg-[#F7F6F0]">
      {/* Section 9 — Final Call to Action (Surface C) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="rs-surface-emphasis rounded-[24px] border px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-[13px] font-semibold text-[#C6D65A]">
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
                Open sample workspace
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
                Resource-efficiency and investment intelligence for
                food-processing SMEs. Built around recorded operational
                evidence and honest financial assumptions.
              </p>
            </div>

            <div className="space-y-2.5 md:col-span-3">
              <h3 className="text-[13px] font-semibold text-[#202B27]">Website</h3>
              <ul className="space-y-2 text-[13px] text-[#4A5851]">
                <li>
                  <a href="#operational-reality" className="hover:text-[#174B3A]">
                    The business problem
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="hover:text-[#174B3A]">
                    What Root Score shows
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#174B3A]">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#product-experience" className="hover:text-[#174B3A]">
                    Product demonstration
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
              <h3 className="text-[13px] font-semibold text-[#202B27]">
                Platform workspace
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
            <span>Root Score Intelligence · Resource-efficiency &amp; investment intelligence</span>
            <span>No credit scoring or automated loan approval</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
