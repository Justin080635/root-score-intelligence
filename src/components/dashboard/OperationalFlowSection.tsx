import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TERMINOLOGY_DICTIONARY } from '../../terminology/dictionary';
import type { ResourceFlowModel } from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { MaterialFlowDiagram } from '../illustrations/MaterialFlowDiagram';
import { AlertBanner } from '../ui/AlertBanner';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { InfoTooltip } from '../ui/InfoTooltip';
import { CollapsiblePanel } from '../ui/MotionPrimitives';
import { StatusIndicator } from '../ui/StatusIndicator';

interface OperationalFlowSectionProps {
  resourceFlow: ResourceFlowModel;
}

const PREVIEW_CATEGORY_IDS = [
  'defined_input',
  'saleable_output',
  'unavoidable_byproducts',
  'unexplained_difference',
] as const;

export function OperationalFlowSection({
  resourceFlow,
}: OperationalFlowSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const balanceTerm = TERMINOLOGY_DICTIONARY.material_balance;

  const previewCategories = PREVIEW_CATEGORY_IDS.map((id) =>
    resourceFlow.categories.find((cat) => cat.id === id),
  ).filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));

  return (
    <Card>
      <CardHeader
        title={balanceTerm.userLabel}
        description={`Summary of where raw materials go for ${resourceFlow.periodLabel}. Expand for the full 8-category material flow.`}
        action={
          <div className="flex flex-wrap items-center gap-3">
            <InfoTooltip
              label={`Technical detail for ${balanceTerm.canonicalLabel}`}
              term={balanceTerm}
              align="right"
            />
            <StatusIndicator
              status={resourceFlow.isIllustrative ? 'pending_setup' : 'awaiting_data'}
              customLabel={
                resourceFlow.isIllustrative
                  ? 'Example quantities'
                  : 'Layout preview'
              }
            />
            <Link
              to={withWorkspaceMode('/app/operations', resourceFlow.isIllustrative)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#174B3A] hover:text-[#347C65] whitespace-nowrap"
            >
              <span>Explore Operations</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <CardContent className="space-y-4">
        {/* Level 2 Summary Preview Strip */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#DDE3DD] bg-[#DDE3DD] sm:grid-cols-2 lg:grid-cols-4">
          {previewCategories.map((cat) => {
            const term = TERMINOLOGY_DICTIONARY[cat.id];
            const dotColor =
              cat.group === 'input'
                ? 'bg-[#174B3A]'
                : cat.group === 'recoverable'
                  ? 'bg-[#347C65]'
                  : 'bg-[#D9A441]';

            return (
              <div
                key={cat.id}
                className="flex flex-col justify-between bg-white p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <span
                      className={`mt-1 h-2 w-2 shrink-0 rounded-xs ${dotColor}`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold text-[#202B27]">
                      {term.userLabel}
                    </span>
                  </div>
                  <InfoTooltip
                    label={`Technical detail for ${term.canonicalLabel}`}
                    term={term}
                    align="right"
                  />
                </div>
                <p className="mt-1.5 font-[family-name:var(--font-mono)] text-sm font-medium text-[#174B3A] tabular-nums">
                  {cat.quantityDisplay}{' '}
                  <span className="text-xs text-[#65736C]">({cat.shareDisplay})</span>
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-3.5 py-2 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8]"
          >
            <span>
              {expanded
                ? 'Hide flow diagram & 8 categories'
                : 'Expand flow diagram & 8 categories'}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <span className="text-xs text-[#65736C]">
            Includes added inputs, preventable waste, processing spoilage, and storage spoilage.
          </span>
        </div>

        <CollapsiblePanel open={expanded}>
          <div className="space-y-4 border-t border-[#DDE3DD] pt-4">
            <MaterialFlowDiagram flow={resourceFlow} />

            {/* Structured 8-category breakdown mapping simple business labels to canonical technical names */}
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#DDE3DD] bg-[#DDE3DD] sm:grid-cols-2 lg:grid-cols-4">
              {resourceFlow.categories.map((cat) => {
                const term = TERMINOLOGY_DICTIONARY[cat.id];
                const groupDotColor =
                  cat.group === 'input'
                    ? 'bg-[#174B3A]'
                    : cat.group === 'recoverable'
                      ? 'bg-[#347C65]'
                      : cat.group === 'loss'
                        ? 'bg-[#C96C55]'
                        : 'bg-[#D9A441]';

                return (
                  <div
                    key={cat.id}
                    className="flex flex-col justify-between bg-white p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2">
                          <span
                            className={`mt-1 h-2 w-2 shrink-0 rounded-xs ${groupDotColor}`}
                            aria-hidden="true"
                          />
                          <h3 className="text-xs font-semibold text-[#202B27]">
                            {term.userLabel}
                          </h3>
                        </div>
                        <InfoTooltip
                          label={`Technical detail for ${term.canonicalLabel}`}
                          term={term}
                          align="right"
                        />
                      </div>
                      <p className="mt-1.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#174B3A] tabular-nums">
                        {cat.quantityDisplay}{' '}
                        <span className="text-[#65736C]">({cat.shareDisplay})</span>
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#65736C]">
                        {term.shortExplanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CollapsiblePanel>

        <AlertBanner tone="info">
          <strong>Key distinction:</strong> Normal crop parts like peels, husks,
          and bran are tracked separately from preventable factory waste. Any
          materials we cannot yet account for may simply reflect drying moisture
          loss or unweighed transfers—they are not assumed to be waste.
        </AlertBanner>
      </CardContent>
    </Card>
  );
}
