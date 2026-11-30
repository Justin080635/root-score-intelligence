import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { DEFAULT_WORKSPACE_IDENTITY } from '../../data/workspacePreview';
import { dashboardService } from '../../services/dashboardService';
import { MOTION_TRANSITION_CARD } from '../../theme/motion';
import { deriveAttentionItems } from '../../utils/attentionItems';
import { AttentionQueueSection } from '../dashboard/AttentionQueueSection';
import { DataReadinessSection } from '../dashboard/DataReadinessSection';
import { InvestmentIntelligenceSection } from '../dashboard/InvestmentIntelligenceSection';
import { ResourcePerformanceSection } from '../dashboard/ResourcePerformanceSection';

type PreviewView = 'overview' | 'attention' | 'investment';

export function ProductExperienceSection() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<PreviewView>('overview');

  const demoPayload = useMemo(
    () => dashboardService.getDashboardData('q4-2026', 'illustrative_demo'),
    [],
  );
  const attentionItems = useMemo(
    () => deriveAttentionItems(demoPayload),
    [demoPayload],
  );

  const handleEnterDemo = () => {
    navigate('/app?mode=demo');
  };

  return (
    <section
      id="product-experience"
      className="scroll-mt-20 border-y border-[#DDE3DD] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#347C65]">
              Inside the product
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#202B27] text-balance sm:text-4xl">
              Calm, structured visibility when you step inside
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#65736C] sm:text-base">
              Preview the real workspace screens using clearly labelled
              illustrative example data—or launch the clean workspace to add your
              own operational records.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/app?mode=demo"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#174B3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#347C65] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              <span>Open sample workspace</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/app"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] px-4 py-2 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              Start clean workspace
            </Link>
          </div>
        </div>

        {/* Framed Real Application Viewport */}
        <div className="mt-10 overflow-hidden rounded-[20px] border border-[#DDE3DD] bg-[#F7F6F0] shadow-xs">
          <div className="flex flex-col gap-3 border-b border-[#DDE3DD] bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#65736C]">
              <span className="font-semibold text-[#174B3A]">
                Workspace Preview
              </span>
              <span aria-hidden="true">·</span>
              <span>{DEFAULT_WORKSPACE_IDENTITY.businessName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#6E4B0A]">
                Illustrative Example Figures
              </span>
            </div>

            <div
              className="inline-flex self-start rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-1 sm:self-auto"
              role="tablist"
              aria-label="Choose workspace screen to preview"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'overview'}
                onClick={() => setActiveView('overview')}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeView === 'overview'
                    ? 'bg-[#174B3A] text-white'
                    : 'text-[#65736C] hover:text-[#202B27]'
                }`}
              >
                Status &amp; Performance
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'attention'}
                onClick={() => setActiveView('attention')}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeView === 'attention'
                    ? 'bg-[#174B3A] text-white'
                    : 'text-[#65736C] hover:text-[#202B27]'
                }`}
              >
                Attention Priorities
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'investment'}
                onClick={() => setActiveView('investment')}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeView === 'investment'
                    ? 'bg-[#174B3A] text-white'
                    : 'text-[#65736C] hover:text-[#202B27]'
                }`}
              >
                Upgrade Appraisal
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={MOTION_TRANSITION_CARD}
                className="space-y-5"
              >
                {activeView === 'overview' ? (
                  <>
                    <DataReadinessSection
                      readiness={demoPayload.readiness}
                      periodLabel={demoPayload.periodLabel}
                      isIllustrative
                      onAddRecord={handleEnterDemo}
                    />
                    <ResourcePerformanceSection
                      metrics={demoPayload.metrics}
                      periodLabel={demoPayload.periodLabel}
                      isIllustrative
                    />
                  </>
                ) : null}

                {activeView === 'attention' ? (
                  <AttentionQueueSection
                    items={attentionItems}
                    isIllustrative
                    onAddRecord={handleEnterDemo}
                  />
                ) : null}

                {activeView === 'investment' ? (
                  <InvestmentIntelligenceSection investment={demoPayload.investment} />
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
