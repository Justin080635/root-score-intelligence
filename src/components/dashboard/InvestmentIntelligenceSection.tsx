import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import coldRoomPhoto from '../../assets/images/solar_coldroom_model_1796031330999.jpg';
import { TERMINOLOGY_DICTIONARY } from '../../terminology/dictionary';
import type {
  InvestmentScenarioRow,
  InvestmentSummary,
} from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';
import { DataTable, type DataTableColumn } from '../ui/DataTable';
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
        <p className="text-xs text-[#4A5851]">{row.assumptionsNote}</p>
      </div>
    ),
  },
  {
    key: 'netProjectedSavings',
    header: 'Net / yr',
    align: 'right',
    numeric: true,
    render: (row) => row.netProjectedSavings,
  },
  {
    key: 'scrValue',
    header: 'SCR',
    align: 'right',
    numeric: true,
    render: (row) => row.scrValue,
  },
  {
    key: 'paybackPeriod',
    header: 'Payback',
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

  return (
    <Card tone="feature" radius="feature" className="flex h-full flex-col overflow-hidden">
      {/* Expressive Spotlight Image Header */}
      <div className="relative h-36 w-full overflow-hidden border-b border-[#DDE3DD]/80 sm:h-40">
        <img
          src={coldRoomPhoto}
          alt={investment.opportunityTitle}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#174B3A]/92 via-[#174B3A]/55 to-[#174B3A]/20"
          aria-hidden="true"
        />
        <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-end justify-between gap-2 sm:inset-x-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#C6D65A]">
              Upgrade spotlight · {investment.categoryLabel}
            </p>
            <h2 className="mt-0.5 truncate text-[20px] font-bold tracking-tight text-white sm:text-[22px]">
              {investment.opportunityTitle}
            </h2>
          </div>
          <Link
            to={withWorkspaceMode('/app/investments', investment.isIllustrative)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#C6D65A] px-3 py-1.5 text-xs font-bold text-[#174B3A] shadow-xs transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#D5E374] whitespace-nowrap"
          >
            <span>Explore upgrade</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col justify-between space-y-4">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-medium text-[#4A5851]">
              Estimated costs and savings based on current operational data
            </p>
            <StatusIndicator
              status={investment.isIllustrative ? 'pending_setup' : 'not_connected'}
              customLabel={
                investment.isIllustrative ? 'Example estimate' : 'Not yet connected'
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#DDE3DD]/90 bg-white/95 p-3.5">
              <div className="flex items-center justify-between gap-1 text-xs font-semibold text-[#4A5851]">
                <span>{costTerm.userLabel}</span>
                <InfoTooltip
                  label={`Technical detail for ${costTerm.canonicalLabel}`}
                  term={costTerm}
                  align="left"
                />
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-base font-semibold text-[#174B3A] tabular-nums sm:text-lg">
                {investment.estimatedProjectCost}
              </p>
            </div>

            <div className="rounded-xl border border-[#DDE3DD]/90 bg-white/95 p-3.5">
              <div className="flex items-center justify-between gap-1 text-xs font-semibold text-[#4A5851]">
                <span>{savingsTerm.userLabel}</span>
                <InfoTooltip
                  label={`Technical detail for ${savingsTerm.canonicalLabel}`}
                  term={savingsTerm}
                  align="right"
                />
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-base font-semibold text-[#174B3A] tabular-nums sm:text-lg">
                {investment.projectedSavingsAnnual}
              </p>
            </div>

            <div className="rounded-xl border border-[#DDE3DD]/90 bg-white/95 p-3.5">
              <div className="flex items-center justify-between gap-1 text-xs font-semibold text-[#4A5851]">
                <span>{scrTerm.userLabel}</span>
                <InfoTooltip
                  label={`Technical detail for ${scrTerm.canonicalLabel}`}
                  term={scrTerm}
                  align="left"
                />
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-base font-semibold text-[#174B3A] tabular-nums sm:text-lg">
                {investment.savingsCoverageRatio}
              </p>
            </div>

            <div className="rounded-xl border border-[#DDE3DD]/90 bg-white/95 p-3.5">
              <div className="flex items-center justify-between gap-1 text-xs font-semibold text-[#4A5851]">
                <span>{npvTerm.userLabel}</span>
                <InfoTooltip
                  label={`Technical detail for ${npvTerm.canonicalLabel}`}
                  term={npvTerm}
                  align="right"
                />
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-base font-semibold text-[#174B3A] tabular-nums sm:text-lg">
                {investment.netPresentValue}
              </p>
            </div>
          </div>

          {investment.scenarios.length > 0 ? (
            <div className="rounded-xl border border-[#DDE3DD]/85 bg-white/90 p-3.5 space-y-2.5">
              <p className="text-xs font-semibold text-[#174B3A]">
                Normal vs cautious savings check
              </p>
              <div className="space-y-2">
                {investment.scenarios.slice(0, 2).map((row, idx) => (
                  <div key={row.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#202B27]">{row.scenarioName}</span>
                      <span className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                        {row.netProjectedSavings} · SCR {row.scrValue}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#E9EFE8]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: idx === 0 ? '88%' : '62%',
                          background:
                            idx === 0
                              ? 'linear-gradient(90deg, #174B3A 0%, #347C65 100%)'
                              : 'linear-gradient(90deg, #D9A441 0%, #E6BD6A 100%)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <p className="rounded-xl border border-[#DDE3DD]/80 bg-[#F7F6F0]/85 px-3.5 py-2.5 text-xs leading-relaxed text-[#4A5851]">
            <strong className="text-[#202B27]">Helpful boundary:</strong>{' '}
            SCR checks whether expected savings cover loan payments—it is not a bank credit score or loan guarantee.
          </p>
        </div>

        <div className="space-y-3 border-t border-[#DDE3DD]/80 pt-3">
          <div className="flex items-center justify-between gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setScenariosExpanded((prev) => !prev)}
              aria-expanded={scenariosExpanded}
            >
              <span>
                {scenariosExpanded ? 'Hide cases' : 'Compare cases'}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  scenariosExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </Button>

            <Link
              to={withWorkspaceMode('/app/reports', investment.isIllustrative)}
              className="text-xs font-semibold text-[#174B3A] hover:text-[#347C65]"
            >
              Reports →
            </Link>
          </div>

          <CollapsiblePanel open={scenariosExpanded}>
            <div className="overflow-hidden rounded-xl border border-[#DDE3DD]">
              <DataTable
                caption="Investment scenario comparison table"
                columns={SCENARIO_COLUMNS}
                rows={investment.scenarios}
                getRowKey={(row) => row.id}
                emptyMessage="No investment cases tested yet"
                emptyDetail="Normal and conservative cases appear once baseline and financing inputs connect."
              />
            </div>
          </CollapsiblePanel>
        </div>
      </CardContent>
    </Card>
  );
}
