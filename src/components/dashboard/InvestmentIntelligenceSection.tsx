import { useState } from 'react';
import { ArrowRight, ChevronDown, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TERMINOLOGY_DICTIONARY } from '../../terminology/dictionary';
import type {
  InvestmentScenarioRow,
  InvestmentSummary,
} from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { AlertBanner } from '../ui/AlertBanner';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { DataTable, type DataTableColumn } from '../ui/DataTable';
import { EmptyState } from '../ui/EmptyState';
import { InfoTooltip } from '../ui/InfoTooltip';
import { CollapsiblePanel } from '../ui/MotionPrimitives';
import { StatusIndicator } from '../ui/StatusIndicator';

interface InvestmentIntelligenceSectionProps {
  investment: InvestmentSummary;
}

const SCENARIO_COLUMNS: DataTableColumn<InvestmentScenarioRow>[] = [
  {
    key: 'scenarioName',
    header: 'Assumption Case',
    render: (row) => (
      <div>
        <p className="font-semibold text-[#202B27]">{row.scenarioName}</p>
        <p className="text-[11px] text-[#65736C]">{row.assumptionsNote}</p>
      </div>
    ),
  },
  {
    key: 'projectedSavingsAnnual',
    header: 'Expected Yearly Savings',
    unitLabel: 'gross',
    align: 'right',
    numeric: true,
    render: (row) => row.projectedSavingsAnnual,
  },
  {
    key: 'netProjectedSavings',
    header: 'After Running Costs',
    unitLabel: 'net/yr',
    align: 'right',
    numeric: true,
    render: (row) => row.netProjectedSavings,
  },
  {
    key: 'scrValue',
    header: 'Loan Coverage',
    unitLabel: 'SCR',
    align: 'right',
    numeric: true,
    render: (row) => row.scrValue,
  },
  {
    key: 'npvValue',
    header: 'Value Over Time',
    unitLabel: 'NPV',
    align: 'right',
    numeric: true,
    render: (row) => row.npvValue,
  },
  {
    key: 'paybackPeriod',
    header: 'Years to Repay',
    align: 'right',
    numeric: true,
    render: (row) => row.paybackPeriod,
  },
];

export function InvestmentIntelligenceSection({
  investment,
}: InvestmentIntelligenceSectionProps) {
  const [scenariosExpanded, setScenariosExpanded] = useState(false);

  const costTerm = TERMINOLOGY_DICTIONARY.project_cost;
  const savingsTerm = TERMINOLOGY_DICTIONARY.projected_savings;
  const scrTerm = TERMINOLOGY_DICTIONARY.savings_coverage_ratio;
  const npvTerm = TERMINOLOGY_DICTIONARY.net_present_value;
  const paybackTerm = TERMINOLOGY_DICTIONARY.payback_period;

  return (
    <Card>
      <CardHeader
        title="Could an Equipment Upgrade Pay for Itself?"
        description={`${investment.opportunityTitle} · ${investment.categoryLabel}`}
        action={
          <div className="flex flex-wrap items-center gap-3">
            <StatusIndicator
              status={investment.isIllustrative ? 'pending_setup' : 'not_connected'}
              customLabel={
                investment.isIllustrative
                  ? 'Example estimate'
                  : 'Analysis not yet available'
              }
            />
            <Link
              to={withWorkspaceMode('/app/investments', investment.isIllustrative)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65] whitespace-nowrap"
            >
              <span>Explore Investment Options</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to={withWorkspaceMode('/app/reports', investment.isIllustrative)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65] whitespace-nowrap"
            >
              <span>Reports</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <CardContent className="space-y-4">
        {!investment.hasAnalysis ? (
          <EmptyState
            variant="plain"
            icon={Landmark}
            title="Investment analysis not yet available"
            description="Once your spoilage, waste, or energy baselines, capital quotes, and proposed loan terms are connected to the backend appraisal engine, this section estimates whether upgrades such as cold storage can pay for themselves and cover loan repayments."
            actionLabel="Open Investment Analysis"
            actionTo={withWorkspaceMode('/app/investments', investment.isIllustrative)}
          />
        ) : null}

        {/* Level 2 Financial Summary + Level 3 Technical Disclosures */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#DDE3DD] bg-[#DDE3DD] sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col justify-between bg-white p-4">
            <div>
              <div className="flex items-start justify-between gap-1.5 text-xs font-medium text-[#65736C]">
                <span>{costTerm.userLabel}</span>
                <InfoTooltip
                  label={`Technical detail for ${costTerm.canonicalLabel}`}
                  term={costTerm}
                  align="left"
                />
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-lg font-medium text-[#174B3A] tabular-nums">
                {investment.estimatedProjectCost}
              </p>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[#65736C]">
              Targets: {investment.eligibleLossCategories.join(', ')}
            </p>
          </div>

          <div className="flex flex-col justify-between bg-white p-4 sm:rounded-tr-lg lg:rounded-none">
            <div>
              <div className="flex items-start justify-between gap-1.5 text-xs font-medium text-[#65736C]">
                <span>{savingsTerm.userLabel}</span>
                <InfoTooltip
                  label={`Technical detail for ${savingsTerm.canonicalLabel}`}
                  term={savingsTerm}
                  align="center"
                />
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-lg font-medium text-[#174B3A] tabular-nums">
                {investment.projectedSavingsAnnual}
              </p>
            </div>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#65736C] tabular-nums">
              After running costs: {investment.netProjectedSavings}
            </p>
          </div>

          <div className="flex flex-col justify-between bg-white p-4 sm:rounded-bl-lg lg:rounded-none">
            <div>
              <div className="flex items-start justify-between gap-1.5 text-xs font-medium text-[#65736C]">
                <span>{scrTerm.userLabel}</span>
                <InfoTooltip
                  label={`Technical detail for ${scrTerm.canonicalLabel}`}
                  term={scrTerm}
                  align="center"
                />
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-lg font-medium text-[#174B3A] tabular-nums">
                {investment.savingsCoverageRatio}
              </p>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[#65736C]">
              {investment.loanRepaymentSummary}
            </p>
          </div>

          <div className="flex flex-col justify-between bg-white p-4">
            <div>
              <div className="flex items-start justify-between gap-1.5 text-xs font-medium text-[#65736C]">
                <span>{npvTerm.userLabel}</span>
                <InfoTooltip
                  label={`Technical detail for ${npvTerm.canonicalLabel}`}
                  term={npvTerm}
                  align="right"
                />
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-lg font-medium text-[#174B3A] tabular-nums">
                {investment.netPresentValue}
              </p>
            </div>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#65736C] tabular-nums">
              {paybackTerm.userLabel}: {investment.paybackPeriod}
            </p>
          </div>
        </div>

        {/* Progressive disclosure toggle for Scenario Comparison Table */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setScenariosExpanded((prev) => !prev)}
            aria-expanded={scenariosExpanded}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-3.5 py-2 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8]"
          >
            <span>
              {scenariosExpanded
                ? 'Hide scenarios & assumptions'
                : 'Compare scenarios & assumptions'}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                scenariosExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <span className="text-xs text-[#65736C]">
            {investment.scenarios.length > 0
              ? `Compare ${investment.scenarios.length} example assumption cases (normal vs slower conditions).`
              : 'Scenario comparisons appear once baseline and financing inputs exist.'}
          </span>
        </div>

        <CollapsiblePanel open={scenariosExpanded}>
          <div className="overflow-hidden rounded-xl border border-[#DDE3DD]">
            <div className="border-b border-[#DDE3DD] bg-[#F7F6F0] px-4 py-2.5 sm:px-5">
              <h3 className="text-xs font-semibold text-[#202B27]">
                What Happens Under Normal vs Slower Business Conditions
                {investment.isIllustrative
                  ? ' (Example Figures — Not Verified Outputs)'
                  : ''}
              </h3>
            </div>
            <DataTable
              caption="Investment scenario comparison table"
              columns={SCENARIO_COLUMNS}
              rows={investment.scenarios}
              getRowKey={(row) => row.id}
              emptyMessage="No investment cases tested yet"
              emptyDetail="Normal and conservative downside cases will appear here once your operational baseline and financing terms are connected."
            />
          </div>
        </CollapsiblePanel>

        {/* Mandatory financial & credit scope boundary in plain business terms + canonical acronyms */}
        <AlertBanner tone="info">
          <strong>Important boundary:</strong> These projections estimate
          potential savings based on assumptions—they are{' '}
          <strong>not guaranteed savings</strong>. Savings Coverage Ratio (SCR)
          only checks whether expected project savings cover project loan
          payments; it is <strong>not DSCR</strong> (whole-business Debt Service
          Coverage Ratio). Root Score is not a credit score, default predictor,
          or automatic loan approval tool.
        </AlertBanner>
      </CardContent>
    </Card>
  );
}
