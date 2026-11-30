import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TERMINOLOGY_DICTIONARY } from '../../terminology/dictionary';
import type { ResourceFlowModel } from '../../types/dashboard';
import { withWorkspaceMode } from '../../utils/navigation';
import { MaterialFlowDiagram } from '../illustrations/MaterialFlowDiagram';
import { Button } from '../ui/Button';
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

const FLOW_BAR_CATEGORIES = [
  {
    id: 'saleable_output',
    color: '#174B3A',
    gradient: 'linear-gradient(90deg, #174B3A 0%, #266450 100%)',
    label: 'Saleable product',
    plainMeaning: 'Finished goods ready to sell.',
  },
  {
    id: 'unavoidable_byproducts',
    color: '#347C65',
    gradient: 'linear-gradient(90deg, #347C65 0%, #589A84 100%)',
    label: 'Byproducts',
    plainMeaning: 'Expected peels, husks, or bran separated from production.',
  },
  {
    id: 'added_inputs',
    color: '#C6D65A',
    gradient: 'linear-gradient(90deg, #B8C94D 0%, #C6D65A 100%)',
    label: 'Added inputs',
    plainMeaning: 'Water or minor ingredients added during processing.',
  },
  {
    id: 'preventable_loss',
    color: '#C96C55',
    gradient: 'linear-gradient(90deg, #C96C55 0%, #DC856F 100%)',
    label: 'Preventable waste',
    plainMeaning: 'Trimming or handling losses that operational fixes can reduce.',
  },
  {
    id: 'processing_spoilage',
    color: '#D9A441',
    gradient: 'linear-gradient(90deg, #D9A441 0%, #E7BA61 100%)',
    label: 'Processing spoilage',
    plainMeaning: 'Materials spoiled mid-batch during processing.',
  },
  {
    id: 'storage_spoilage',
    color: '#B55741',
    gradient: 'linear-gradient(90deg, #9F4632 0%, #C96C55 100%)',
    label: 'Storage spoilage',
    plainMeaning: 'Stock lost in warehouse holding before production.',
  },
  {
    id: 'unexplained_difference',
    color: '#8A9690',
    gradient: 'linear-gradient(90deg, #74817B 0%, #99A59F 100%)',
    label: 'Unaccounted',
    plainMeaning: 'Weight gap that still needs measurement or batch verification.',
  },
] as const;

export function OperationalFlowSection({
  resourceFlow,
}: OperationalFlowSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeSegId, setActiveSegId] = useState<string | null>(null);
  const balanceTerm = TERMINOLOGY_DICTIONARY.material_balance;

  const previewCategories = PREVIEW_CATEGORY_IDS.map((id) =>
    resourceFlow.categories.find((cat) => cat.id === id),
  ).filter((cat): cat is NonNullable<typeof cat> => Boolean(cat));

  const barSegments = FLOW_BAR_CATEGORIES.map((seg) => {
    const cat = resourceFlow.categories.find((c) => c.id === seg.id);
    const pctNum = cat ? parseFloat(cat.shareDisplay.replace('%', '')) || 0 : 0;
    return {
      ...seg,
      pct: Math.max(0, pctNum),
      shareDisplay: cat?.shareDisplay ?? '—',
      quantityDisplay: cat?.quantityDisplay ?? '—',
    };
  }).filter((seg) => seg.pct > 0);

  const hoveredSeg =
    barSegments.find((s) => s.id === activeSegId) ?? barSegments[0] ?? null;

  return (
    <Card tone="glass" radius="feature" className="flex h-full flex-col overflow-hidden">
      <CardHeader
        title={balanceTerm.userLabel}
        description={`Where raw materials go across receiving, processing, and storage (${resourceFlow.periodLabel})`}
        action={
          <div className="flex flex-wrap items-center gap-2.5">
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
              <span>Operations</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <CardContent className="flex flex-1 flex-col justify-between space-y-5">
        <div className="space-y-4">
          {/* Interactive Material Balance Distribution Bar */}
          <div className="rounded-xl border border-[#174B3A]/10 bg-white/85 p-4 shadow-xs">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#174B3A]">
                Material pathway breakdown
              </span>
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#4A5851] tabular-nums">
                {resourceFlow.isIllustrative ? 'Hover or select a segment' : 'Awaiting batch weights'}
              </span>
            </div>

            {barSegments.length > 0 ? (
              <>
                <div className="flex h-4 w-full overflow-hidden rounded-full bg-[#E9EFE8] p-0.5">
                  {barSegments.map((seg) => {
                    const isFocused = hoveredSeg?.id === seg.id;
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        onMouseEnter={() => setActiveSegId(seg.id)}
                        onFocus={() => setActiveSegId(seg.id)}
                        onClick={() => setActiveSegId(seg.id)}
                        style={{ width: `${seg.pct}%`, background: seg.gradient }}
                        aria-label={`${seg.label}: ${seg.quantityDisplay} (${seg.shareDisplay})`}
                        className={`h-full border-r border-white/50 transition-opacity duration-150 first:rounded-l-full last:rounded-r-full last:border-r-0 ${
                          isFocused ? 'opacity-100 ring-1 ring-[#174B3A]/30' : 'opacity-90 hover:opacity-100'
                        }`}
                      />
                    );
                  })}
                </div>

                {hoveredSeg ? (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E9EFE8] bg-[#F7F6F0]/80 px-3 py-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-xs"
                        style={{ backgroundColor: hoveredSeg.color }}
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-[#174B3A]">
                        {hoveredSeg.label}
                      </span>
                      <span className="hidden text-[#4A5851] sm:inline">
                        — {hoveredSeg.plainMeaning}
                      </span>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#202B27] tabular-nums">
                      {hoveredSeg.quantityDisplay} · {hoveredSeg.shareDisplay}
                    </span>
                  </div>
                ) : null}

                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#4A5851]">
                  {barSegments.map((seg) => (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => setActiveSegId(seg.id)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 transition-colors ${
                        hoveredSeg?.id === seg.id
                          ? 'bg-[#E9EFE8]/80 font-semibold text-[#174B3A]'
                          : 'hover:text-[#174B3A]'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-xs"
                        style={{ backgroundColor: seg.color }}
                        aria-hidden="true"
                      />
                      <span>{seg.label}</span>
                      <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#202B27] tabular-nums">
                        {seg.shareDisplay}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex h-4 w-full items-center justify-center rounded-full bg-[#E9EFE8] text-xs font-medium text-[#4A5851]" />
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {previewCategories.map((cat) => {
              const term = TERMINOLOGY_DICTIONARY[cat.id];
              const accentText =
                cat.group === 'input'
                  ? 'text-[#174B3A]'
                  : cat.group === 'recoverable'
                    ? 'text-[#347C65]'
                    : 'text-[#6E4B0A]';

              return (
                <div
                  key={cat.id}
                  className="flex flex-col justify-between rounded-xl border border-[#DDE3DD]/90 bg-white/95 p-3.5 transition-shadow duration-150 hover:shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[13px] font-semibold text-[#202B27]">
                      {term.userLabel}
                    </span>
                    <InfoTooltip
                      label={`Technical detail for ${term.canonicalLabel}`}
                      term={term}
                      align="right"
                    />
                  </div>
                  <p className={`mt-2 font-[family-name:var(--font-mono)] text-base font-semibold tabular-nums ${accentText}`}>
                    {cat.quantityDisplay}{' '}
                    <span className="text-xs font-normal text-[#4A5851]">
                      ({cat.shareDisplay})
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 border-t border-[#DDE3DD]/80 pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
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
            </Button>
            <span className="text-xs text-[#4A5851]">
              Natural byproducts separated from preventable waste.
            </span>
          </div>

          <CollapsiblePanel open={expanded}>
            <div className="space-y-4 border-t border-[#DDE3DD] pt-4">
              <MaterialFlowDiagram flow={resourceFlow} />

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {resourceFlow.categories.map((cat) => {
                  const term = TERMINOLOGY_DICTIONARY[cat.id];
                  const groupLabelColor =
                    cat.group === 'input'
                      ? 'text-[#174B3A]'
                      : cat.group === 'recoverable'
                        ? 'text-[#347C65]'
                        : cat.group === 'loss'
                          ? 'text-[#8F3824]'
                          : 'text-[#6E4B0A]';

                  return (
                    <div
                      key={cat.id}
                      className="flex flex-col justify-between rounded-xl border border-[#DDE3DD] bg-white p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className={`text-[13px] font-semibold ${groupLabelColor}`}>
                          {term.userLabel}
                        </h3>
                        <InfoTooltip
                          label={`Technical detail for ${term.canonicalLabel}`}
                          term={term}
                          align="right"
                        />
                      </div>
                      <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#202B27] tabular-nums">
                        {cat.quantityDisplay}{' '}
                        <span className="text-xs font-normal text-[#4A5851]">
                          ({cat.shareDisplay})
                        </span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A5851]">
                        {term.shortExplanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </CollapsiblePanel>
        </div>
      </CardContent>
    </Card>
  );
}
