import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Lock,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import balanceObjectPhoto from '../assets/images/resource_balance_object_1796031329468.jpg';
import { WorkspaceModeToolbar } from '../components/operational/OperationalUiPrimitives';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { EvidenceBadge } from '../components/ui/EvidenceBadge';
import { PageHeader } from '../components/ui/PageHeader';
import { useBusinessProfile } from '../services/businessProfileService';
import { dashboardService } from '../services/dashboardService';
import type { OperationalWorkspaceMode } from '../services/operationalContracts';
import { useOperationalWorkspace } from '../services/operationalMockService';
import type { DataViewMode } from '../types/dashboard';

type ReportCategory = 'all' | 'operations' | 'investment' | 'evidence';

interface ReportBlueprint {
  id: string;
  category: Exclude<ReportCategory, 'all'>;
  categoryLabel: string;
  title: string;
  audience: string;
  summary: string;
  sections: {
    heading: string;
    demoDetail: string;
    cleanDetail: string;
  }[];
  assumptionsAndLimits: string[];
  readinessRequirement: string;
}

const REPORT_BLUEPRINTS: ReportBlueprint[] = [
  {
    id: 'quarterly-resource-brief',
    category: 'operations',
    categoryLabel: 'Operations & Yield',
    title: 'Quarterly Resource Intelligence Brief',
    audience: 'Business Owners, Plant Managers & Operations Leads',
    summary:
      'Summarises period raw material intake, saleable production yield, avoidable processing losses, storage spoilage, and carrier-separated energy use.',
    sections: [
      {
        heading: '01. Period coverage & operational status',
        demoDetail:
          'Covers Q4 2026 across 8 logged batches, 6 warehouse stock lots, and 7 utility/fuel logs.',
        cleanDetail:
          'Displays actual active logging days and highlights missing weeks without assuming zero activity.',
      },
      {
        heading: '02. Material Balance (inputs, outputs, by-products & gap)',
        demoDetail:
          '42,500 kg raw intake → 31,535 kg finished saleable output (74.2%), 6,120 kg normal peels/bran, and 9.1% avoidable loss intensity.',
        cleanDetail:
          'Populates once batch weighbridge slips and finished output tallies are entered and confirmed.',
      },
      {
        heading: '03. Storage spoilage & holding delays',
        demoDetail:
          'Highlights 2,040 kg ambient spoilage concentrated in raw cassava tubers held >72 hours before peeling.',
        cleanDetail:
          'Separates storage write-offs cleanly from normal warehouse transfers.',
      },
      {
        heading: '04. Energy & backup fuel breakdown (units kept distinct)',
        demoDetail:
          'Grid electricity (kWh), diesel generator litres, and thermal dryer LPG (kg) reported side-by-side without unit blending.',
        cleanDetail:
          'Reports utility bills and diesel refills in their native units until backend calorific analysis runs.',
      },
    ],
    assumptionsAndLimits: [
      'Unexplained weight differences remain flagged separately and are not assumed to be waste.',
      'Supporting receipts and weighbridge slips are classified as documented only when attached by the operator—not externally audited.',
    ],
    readinessRequirement: 'Requires closed period batch, inventory, and utility records.',
  },
  {
    id: 'upgrade-appraisal-case',
    category: 'investment',
    categoryLabel: 'Investment Appraisal',
    title: 'Upgrade Appraisal & Assumption Case',
    audience: 'Management & Participating Equipment Financiers',
    summary:
      'Documents the observed operational loss driver, proposed equipment CapEx, expected net savings, repayment coverage, and slower-season sensitivity.',
    sections: [
      {
        heading: '01. Observed baseline loss or fuel cost',
        demoDetail:
          '2,040 kg ambient tuber spoilage & quality downgrades observed across Q4 2026 ambient storage records.',
        cleanDetail:
          'Requires documented spoilage, line loss, or backup generator fuel records before appraisal.',
      },
      {
        heading: '02. Equipment scope & vendor quote summary',
        demoDetail:
          '15 MT Solar-Assisted Modular Cold Room · Estimated CapEx ₦24.8M including installation scope.',
        cleanDetail:
          'Requires operator-entered vendor CapEx quote and operating maintenance expectations.',
      },
      {
        heading: '03. Base case vs. Cautious (-25% savings) sensitivity',
        demoDetail:
          'Base case: ~₦8.4M net savings/yr (2.9 yr simple payback, 1.42× SCR). Cautious case: ~₦5.9M/yr (4.2 yr payback, 1.04× SCR).',
        cleanDetail:
          'Modeled payback, NPV, and SCR unlock after backend financial engine execution.',
      },
    ],
    assumptionsAndLimits: [
      'Projected savings and payback figures are planning estimates built from explicit assumptions—never guaranteed financial returns.',
      'This report supports decision-making and does not replace a lender credit assessment, credit score, or loan approval.',
    ],
    readinessRequirement: 'Requires verified operational baseline + equipment quote + backend appraisal.',
  },
  {
    id: 'evidence-limitation-register',
    category: 'evidence',
    categoryLabel: 'Evidence Audit',
    title: 'Supporting Evidence & Data Limitation Register',
    audience: 'Internal Finance Audit & External Reviewers',
    summary:
      'Separates documented slips and invoices from team-logged records and rough estimates so reviewers understand data confidence at a glance.',
    sections: [
      {
        heading: '01. Record counts by provenance tier',
        demoDetail:
          'Shows exact breakdown of receipt-backed logs vs. internal tallies vs. estimated entries across all modules.',
        cleanDetail:
          'Updates automatically as you tag evidence status on each batch, stock, or energy entry.',
      },
      {
        heading: '02. Missing coverage & reconciliation gaps',
        demoDetail:
          'Flags partial generator run-hour estimates and batches awaiting final supervisor confirmation.',
        cleanDetail:
          'Lists unconfirmed drafts and missing reporting weeks explicitly.',
      },
      {
        heading: '03. Methodology & boundary disclosures',
        demoDetail:
          'Confirms strict separation of kWh, litres, and kg on frontend inputs and server-side analytical provenance.',
        cleanDetail:
          'Documents frontend accounting safeguards applied during record intake.',
      },
    ],
    assumptionsAndLimits: [
      'Missing reporting intervals are flagged as incomplete rather than treated as zero.',
      'External verification or third-party audit sign-off is outside the scope of self-uploaded documents.',
    ],
    readinessRequirement: 'Updates alongside operational record tagging.',
  },
];

export function ReportsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlDemo = searchParams.get('mode') === 'demo';
  const { snapshot, service } = useOperationalWorkspace(urlDemo);
  const { syncedWorkspaceIdentity } = useBusinessProfile();

  const [categoryFilter, setCategoryFilter] = useState<ReportCategory>('all');
  const [selectedReportId, setSelectedReportId] = useState<string>(
    'quarterly-resource-brief',
  );
  const [copiedNotice, setCopiedNotice] = useState(false);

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

  const filteredBlueprints = useMemo(() => {
    if (categoryFilter === 'all') return REPORT_BLUEPRINTS;
    return REPORT_BLUEPRINTS.filter((r) => r.category === categoryFilter);
  }, [categoryFilter]);

  const selectedReport = useMemo(() => {
    return (
      filteredBlueprints.find((r) => r.id === selectedReportId) ??
      filteredBlueprints[0] ??
      REPORT_BLUEPRINTS[0]
    );
  }, [filteredBlueprints, selectedReportId]);

  const evidenceSummaryRows = [
    {
      label: 'Documented (receipt / slip attached)',
      count: counts.supportedByEvidence + counts.recorded,
      color: '#174B3A',
      badge: 'documented' as const,
    },
    {
      label: 'Self-reported (team logbook)',
      count: counts.selfReported,
      color: '#347C65',
      badge: 'self_reported' as const,
    },
    {
      label: 'Estimated / awaiting confirmation',
      count: counts.estimated + counts.awaitingConfirmation,
      color: '#D9A441',
      badge: 'estimated' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        kicker={`${syncedWorkspaceIdentity.businessName} · Evidence & Briefs`}
        title="Reports & Evidence Packs"
        description="What can I confidently communicate about my business? Inspect report packs that cleanly distinguish documented slips, team logs, estimates, and assumptions."
        metaItems={[
          `Period: ${payload.periodLabel}`,
          `${totalTaggedRecords} operational records tagged in session`,
          'Non-credit-scoring decision brief',
        ]}
        secondaryMeta={payload.lastUpdatedDisplay}
        visualSrc={balanceObjectPhoto}
        visualAlt="Ceramic vessel, frosted prism, and brass weight representing evidence reconciliation"
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Reports"
        moduleGuidance="Select a report category or pack on the left to inspect its live preview, evidence provenance split, and disclosed limitations on the right."
      />

      {/* Evidence Provenance Strip */}
      <Card tone="glass" radius="feature" className="overflow-hidden">
        <CardHeader
          title="Evidence Coverage & Provenance Split"
          description="Every operational record carries its evidence class into reports so management and advisors see what is documented versus estimated."
        />
        <CardContent className="space-y-4">
          {totalTaggedRecords > 0 ? (
            <>
              <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-[#E9EFE8] p-0.5">
                {evidenceSummaryRows
                  .filter((r) => r.count > 0)
                  .map((row) => (
                    <div
                      key={row.label}
                      style={{
                        width: `${(row.count / totalTaggedRecords) * 100}%`,
                        backgroundColor: row.color,
                      }}
                      title={`${row.label}: ${row.count}`}
                      className="h-full border-r border-white/50 first:rounded-l-full last:rounded-r-full last:border-r-0"
                    />
                  ))}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {evidenceSummaryRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#DDE3DD] bg-white px-4 py-3 text-xs"
                  >
                    <div className="space-y-1">
                      <EvidenceBadge classification={row.badge} />
                      <p className="text-[#4A5851]">{row.label}</p>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-xl font-semibold text-[#174B3A] tabular-nums">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <EmptyState
              variant="boxed"
              icon={FileText}
              title="No operational records tagged for report packaging yet"
              description="Log production batches, inventory counts, or energy bills in Clean Workspace—or toggle Sample SME Demo—to see evidence provenance populate across reports."
            />
          )}
        </CardContent>
      </Card>

      {/* Master-Detail Reports Workspace */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Categories + Selectable Report List */}
        <div className="space-y-4 lg:col-span-5">
          <div
            className="flex flex-wrap gap-1.5 rounded-2xl border border-[#DDE3DD] bg-white p-1.5"
            role="tablist"
            aria-label="Filter report categories"
          >
            {(
              [
                { id: 'all', label: 'All briefs' },
                { id: 'operations', label: 'Operations' },
                { id: 'investment', label: 'Investment' },
                { id: 'evidence', label: 'Evidence audit' },
              ] as const
            ).map((cat) => {
              const active = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`flex-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#174B3A] text-white shadow-xs'
                      : 'text-[#4A5851] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {filteredBlueprints.map((report) => {
              const isSelected = selectedReport.id === report.id;
              const Icon =
                report.id === 'evidence-limitation-register'
                  ? FileSpreadsheet
                  : report.id === 'upgrade-appraisal-case'
                    ? FileCheck2
                    : FileText;

              return (
                <button
                  key={report.id}
                  type="button"
                  onClick={() => setSelectedReportId(report.id)}
                  aria-pressed={isSelected}
                  className={`block w-full rounded-2xl border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'rs-surface-selected border-[#174B3A] ring-1 ring-[#174B3A]/20'
                      : 'border-[#DDE3DD] bg-white hover:border-[#347C65]/50 hover:bg-[#FAF9F5]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isSelected
                          ? 'border-[#174B3A] bg-[#174B3A] text-[#C6D65A]'
                          : 'border-[#C5D5CA] bg-[#E9EFE8] text-[#174B3A]'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#347C65]">
                          {report.categoryLabel}
                        </span>
                        {isSelected ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#174B3A]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Selected</span>
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-0.5 text-sm font-bold text-[#174B3A]">
                        {report.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4A5851]">
                        {report.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Live Selected Report Preview */}
        <div className="lg:col-span-7">
          <Card tone="selected" radius="feature" className="overflow-hidden">
            <div className="border-b border-[#174B3A]/12 bg-[#174B3A] px-5 py-5 text-white sm:px-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#C6D65A]">
                    Selected report preview · {selectedReport.categoryLabel}
                  </p>
                  <h2 className="mt-1 text-xl font-bold tracking-tight text-white">
                    {selectedReport.title}
                  </h2>
                </div>
                <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#E9EFE8]">
                  {isIllustrative ? 'ILLUSTRATIVE PREVIEW' : 'DRAFT STRUCTURE'}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 border-t border-white/15 pt-3.5 text-xs text-[#E9EFE8]/90 sm:grid-cols-3">
                <div>
                  <span className="block text-[11px] text-[#E9EFE8]/70">Business</span>
                  <span className="font-semibold text-white">
                    {syncedWorkspaceIdentity.businessName}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#E9EFE8]/70">Reporting period</span>
                  <span className="font-[family-name:var(--font-mono)] font-semibold text-white">
                    {payload.periodLabel}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#E9EFE8]/70">Intended audience</span>
                  <span className="font-medium text-white">{selectedReport.audience}</span>
                </div>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {/* Data Coverage & Evidence Split Inside Preview */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#C5D5CA] bg-[#E9EFE8]/55 px-4 py-3 text-xs">
                <div className="flex items-center gap-2 text-[#174B3A]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    <strong>Data coverage:</strong>{' '}
                    {isIllustrative
                      ? 'Sample fixture active across Production, Inventory, and Energy.'
                      : `${totalTaggedRecords} tagged records in current session.`}
                  </span>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#4A5851]">
                  {selectedReport.readinessRequirement}
                </span>
              </div>

              {/* Structured Report Sections */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[#4A5851]">
                  Report findings &amp; sections
                </h3>
                {selectedReport.sections.map((sec) => (
                  <div
                    key={sec.heading}
                    className="rounded-xl border border-[#DDE3DD] bg-white p-4"
                  >
                    <p className="text-xs font-semibold text-[#174B3A]">{sec.heading}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#202B27]">
                      {isIllustrative ? sec.demoDetail : sec.cleanDetail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Disclosed Assumptions & Limitations */}
              <div className="rounded-xl border border-[#E9D3A3] bg-[#FDF7EA]/75 p-4 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#6E4B0A]">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Assumptions, limitations &amp; decision boundary</span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[#4A5851]">
                  {selectedReport.assumptionsAndLimits.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE3DD] pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => window.print()}
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Print preview</span>
                  </Button>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      const summaryText = [
                        `${selectedReport.title} (${payload.periodLabel}) — ${syncedWorkspaceIdentity.businessName}`,
                        `Status: ${isIllustrative ? 'Illustrative Preview' : 'Draft Structure'}`,
                        ...selectedReport.sections.map(
                          (s) => `${s.heading}: ${isIllustrative ? s.demoDetail : s.cleanDetail}`,
                        ),
                        `Boundary: ${selectedReport.assumptionsAndLimits.join(' ')}`,
                      ].join('\n\n');
                      navigator.clipboard?.writeText(summaryText).catch(() => {});
                      setCopiedNotice(true);
                      window.setTimeout(() => setCopiedNotice(false), 3000);
                    }}
                  >
                    {copiedNotice ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#347C65]" aria-hidden="true" />
                        <span>Summary copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy summary brief</span>
                      </>
                    )}
                  </Button>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  disabled
                  title="Server-side period close and signed PDF export activate once backend APIs are connected"
                  className="bg-[#F7F6F0] text-[#4A5851]"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Export formal PDF (Backend pending)</span>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <AlertBanner tone="info" title="Server-side period lock & non-guarantee disclosure">
        Downloadable management briefs and lender-ready evidence bundles require confirmed period close and server-side document generation. Reports never imply credit scoring or guaranteed loan eligibility.
      </AlertBanner>
    </div>
  );
}
