import {
  ArrowRight,
  Boxes,
  Factory,
  FileBarChart2,
  Landmark,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { withWorkspaceMode } from '../../utils/navigation';

const EXPLORE_PATHWAYS = [
  {
    id: 'performance',
    label: 'Resource Performance',
    summary: 'Compare yield, losses, spoilage, and energy trends in detail.',
    route: '/app/performance',
    Icon: TrendingUp,
  },
  {
    id: 'operations',
    label: 'Production & Materials',
    summary: 'Inspect batch weights, finished output, and processing losses.',
    route: '/app/operations',
    Icon: Factory,
  },
  {
    id: 'inventory',
    label: 'Inventory & Spoilage',
    summary: 'Review warehouse holding times and storage spoilage logs.',
    route: '/app/inventory',
    Icon: Boxes,
  },
  {
    id: 'energy',
    label: 'Energy Usage',
    summary: 'Check grid electricity, diesel generator fuel, and dryer costs.',
    route: '/app/energy',
    Icon: Zap,
  },
  {
    id: 'investments',
    label: 'Investment Options',
    summary: 'Test equipment upgrades, payback years, and loan coverage.',
    route: '/app/investments',
    Icon: Landmark,
  },
  {
    id: 'reports',
    label: 'Business Reports',
    summary: 'Open formal briefs, data limitations, and evidence notes.',
    route: '/app/reports',
    Icon: FileBarChart2,
  },
] as const;

export function ExploreBusinessSection({
  isDemoActive = false,
}: {
  isDemoActive?: boolean;
}) {
  return (
    <section aria-labelledby="explore-business-heading" className="space-y-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="explore-business-heading"
          className="text-lg font-semibold tracking-tight text-[#202B27]"
        >
          Explore Your Business
        </h2>
        <p className="text-xs text-[#4A5851]">
          Go deeper into any part of your operations or investment planning.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {EXPLORE_PATHWAYS.map(({ id, label, summary, route, Icon }) => (
          <Link
            key={id}
            to={withWorkspaceMode(route, isDemoActive)}
            className="group flex items-start justify-between gap-3 rounded-2xl border border-[#DDE3DD] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#347C65]/60 hover:shadow-[0_10px_28px_rgba(23,75,58,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9EFE8] text-[#174B3A] transition-colors duration-200 group-hover:bg-[#174B3A] group-hover:text-white">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#202B27] group-hover:text-[#174B3A]">
                  {label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A5851]">
                  {summary}
                </p>
              </div>
            </div>
            <ArrowRight
              className="mt-1 h-4 w-4 shrink-0 text-[#4A5851] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#174B3A]"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
