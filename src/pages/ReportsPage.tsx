import { useMemo, useState } from 'react';
import {
  ChevronDown,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Lock,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { WorkspaceModeToolbar } from '../components/operational/OperationalUiPrimitives';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { CollapsiblePanel } from '../components/ui/MotionPrimitives';
import { PageHeader } from '../components/ui/PageHeader';
import { useBusinessProfile } from '../services/businessProfileService';
import { dashboardService } from '../services/dashboardService';
import type { OperationalWorkspaceMode } from '../services/operationalContracts';
import { useOperationalWorkspace } from '../services/operationalMockService';
import type { DataViewMode } from '../types/dashboard';

interface ReportBlueprint {
  id: string;
  title: string;
  audience: string;
  summary: string;
  sections: string[];
  readinessRequirement: string;
}

const REPORT_BLUEPRINTS: ReportBlueprint[] = [
  {
    id: 'quarterly-resource-brief',
    title: 'Quarterly Resource Intelligence Brief',
    audience: 'Founders, Plant Managers & Operations Leads',
    summary:
      'Summarises period intake, finished production yield, avoidable processing losses, storage spoilage, and carrier-separated energy spend.',
    sections: [
      '01. Executive period coverage & evidence quality mix',
      '02. Material Balance (intake, saleable output, by-products, unexplained variance)',
      '03. Storage spoilage hotspots & ageing notes',
      '04. Grid electricity vs diesel generator & dryer thermal fuel breakdown',
    ],
    readinessRequirement: 'Requires closed period batch, inventory, and utility records.',
  },
  {
    id: 'upgrade-appraisal-case',
    title: 'Upgrade Appraisal & Assumption Case',
    audience: 'Management & Participating Equipment Financiers',
    summary:
      'Documents the verified baseline loss driver, vendor capital cost, operating savings assumptions, and conservative downside sensitivity.',
    sections: [
      '01. Verified loss or diesel spend baseline',
      '02. Equipment scope & vendor CapEx quote summary',
      '03. Base case vs Conservative (-25% savings) cash-flow table',
      '04. Explicit assumptions, exclusions & non-guarantee disclosure',
    ],
    readinessRequirement: 'Requires verified operational baseline + equipment quote + backend appraisal.',
  },
  {
    id: 'evidence-limitation-register',
    title: 'Supporting Evidence & Data Limitation Register',
    audience: 'Internal Finance Audit & External Reviewers',
    summary:
      'Lists weighbridge slips, DisCo invoices, self-reported estimates, and unconfirmed records with clear audit trail provenance.',
    sections: [
      '01. Record count by evidence class (Supported by evidence vs Estimated)',
      '02. Unreconciled mass balance gaps & missing intermediate weights',
      '03. Meter coverage gaps & estimated generator run-hour assumptions',
    ],
    readinessRequirement: 'Updates alongside operational record tagging.',
  },
];

export function ReportsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlDemo = searchParams.get('mode') === 'demo';
  const { snapshot, service } = useOperationalWorkspace(urlDemo);
  const { syncedWorkspaceIdentity } = useBusinessProfile();

  const [openBlueprintId, setOpenBlueprintId] = useState<string | null>(
    'quarterly-resource-brief',
  );

  const viewMode: DataViewMode =
    urlDemo || snapshot.mode === 'demo' ? 'illustrative_demo' : 'awaiting_data';

  const handleModeChange = (nextMode: OperationalWorkspaceMode) => {
    service.setMode(nextMode);
    const nextParams = new URLSearchParams(searchParams);
    if (nextMode === 'demo') {
      nextParams.set('mode', 'demo');
    } else {
      nextParams.delete('mode');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const payload = useMemo(
    () => dashboardService.getDashboardData('q4-2026', viewMode, snapshot),
    [viewMode, snapshot],
  );

  const counts = payload.readiness.operationalEvidenceCounts ?? {
    supportedByEvidence: 0,
    recorded: 0,
    selfReported: 0,
    estimated: 0,
    awaitingConfirmation: 0,
  };

  const totalTaggedRecords =
    counts.supportedByEvidence +
    counts.recorded +
    counts.selfReported +
    counts.estimated +
    counts.awaitingConfirmation;

  const isIllustrative = payload.mode === 'illustrative_demo';

  return (
    <div className="space-y-6">
      <PageHeader
        kicker={`${syncedWorkspaceIdentity.businessName} · Evidence & Briefs`}
        title="Reports & Evidence Packs"
        description="Prepare structured resource briefs and transparent evidence registers ready for management review or equipment lender discussions."
        metaItems={[
          `Period: ${payload.periodLabel}`,
          `${totalTaggedRecords} operational records tagged in session`,
        ]}
        secondaryMeta={payload.lastUpdatedDisplay}
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Reports"
        moduleGuidance="Report packs reflect actual evidence tagging across your operational logs. Export generation activates once backend period-close and PDF packaging services are connected."
      />

      {/* Evidence Classification Readiness */}
      <Card radius="feature">
        <CardHeader
          title="Evidence Readiness Breakdown"
          description="Every operational record carries its evidence class into final reports so reviewers see clearly what is documented versus estimated."
        />
        <CardContent className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: 'Supported by evidence', value: counts.supportedByEvidence },
              { label: 'Recorded', value: counts.recorded },
              { label: 'Self-reported', value: counts.selfReported },
              { label: 'Estimated', value: counts.estimated },
              { label: 'Awaiting confirmation', value: counts.awaitingConfirmation },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#DDE3DD] bg-[#FAF9F5] p-3.5"
              >
                <p className="text-xs text-[#65736C]">{item.label}</p>
                <p className="mt-1.5 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#174B3A] tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {totalTaggedRecords === 0 && !isIllustrative ? (
            <EmptyState
              visualSrc="/src/assets/images/resource_balance_object_1796031329468.jpg"
              visualAlt="Architectural ceramic vessel, frosted glass prism, and brass balance weight representing verified evidence reconciliation"
              title="No operational records tagged for report packaging yet"
              description="Log production batches, warehouse inventory counts, or utility bills in Clean Workspace—or inspect Sample SME Demo—to preview how evidence provenance flows into reports."
            />
          ) : null}
        </CardContent>
      </Card>

      {/* Executive Report Catalogue */}
      <div className="space-y-4">
        {REPORT_BLUEPRINTS.map((report) => {
          const isOpen = openBlueprintId === report.id;
          return (
            <Card key={report.id}>
              <CardContent className="space-y-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9EFE8] text-[#174B3A]">
                      {report.id === 'evidence-limitation-register' ? (
                        <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
                      ) : report.id === 'upgrade-appraisal-case' ? (
                        <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#347C65]">
                        Audience: {report.audience}
                      </p>
                      <h2 className="mt-0.5 text-base font-semibold text-[#174B3A]">
                        {report.title}
                      </h2>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#65736C]">
                        {report.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenBlueprintId(isOpen ? null : report.id)
                      }
                      aria-expanded={isOpen}
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
                    >
                      <span>{isOpen ? 'Hide outline' : 'Preview outline'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      disabled
                      title="Export activates once backend period-close endpoints are connected"
                      className="inline-flex h-9 cursor-not-allowed items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] px-3 text-xs font-semibold text-[#65736C] opacity-80 whitespace-nowrap"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Export PDF (Backend pending)</span>
                    </button>
                  </div>
                </div>

                <CollapsiblePanel open={isOpen}>
                  <div className="rounded-xl border border-[#DDE3DD] bg-[#FAF9F5] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDE3DD] pb-2.5">
                      <span className="text-xs font-semibold text-[#174B3A]">
                        Included Document Sections
                      </span>
                      <span className="text-xs text-[#65736C]">
                        {report.readinessRequirement}
                      </span>
                    </div>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {report.sections.map((section) => (
                        <li
                          key={section}
                          className="text-xs leading-relaxed text-[#202B27]"
                        >
                          {section}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CollapsiblePanel>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <AlertBanner tone="info" title="Server-side period lock & audit export">
        Downloadable management briefs and lender-ready evidence bundles require confirmed period close and server-side document generation, which are disabled until backend APIs are connected.
      </AlertBanner>
    </div>
  );
}
