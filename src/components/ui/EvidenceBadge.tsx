import { TERMINOLOGY_DICTIONARY } from '../../terminology/dictionary';
import type { EvidenceClassification } from '../../types/dashboard';
import { getEvidenceClassificationMeta } from '../../utils/dashboardHelpers';
import { InfoTooltip } from './InfoTooltip';

interface EvidenceBadgeProps {
  classification: EvidenceClassification;
  showTooltip?: boolean;
}

const EVIDENCE_TERM_MAP = {
  documented: TERMINOLOGY_DICTIONARY.evidence_documented,
  self_reported: TERMINOLOGY_DICTIONARY.evidence_self_reported,
  estimated: TERMINOLOGY_DICTIONARY.evidence_estimated,
} as const;

export function EvidenceBadge({
  classification,
  showTooltip = false,
}: EvidenceBadgeProps) {
  const meta = getEvidenceClassificationMeta(classification);
  const term = EVIDENCE_TERM_MAP[classification];

  return (
    <span className="inline-flex items-center gap-1">
      <span
        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${meta.surfaceClass} ${meta.borderClass} ${meta.textClass}`}
      >
        {meta.label}
      </span>
      {showTooltip ? (
        <InfoTooltip
          label={`Technical detail for ${meta.label}`}
          term={term}
          align="right"
        />
      ) : null}
    </span>
  );
}
