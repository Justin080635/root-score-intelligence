import { TERMINOLOGY_DICTIONARY } from '../terminology/dictionary';
import type { EvidenceClassification } from '../types/dashboard';

export function getEvidenceClassificationMeta(
  classification: EvidenceClassification,
): {
  label: string;
  userLabel: string;
  description: string;
  technicalDefinition: string;
  textClass: string;
  surfaceClass: string;
  borderClass: string;
} {
  switch (classification) {
    case 'documented': {
      const term = TERMINOLOGY_DICTIONARY.evidence_documented;
      return {
        label: term.canonicalLabel,
        userLabel: term.userLabel,
        description: term.shortExplanation,
        technicalDefinition: `${term.technicalDetail.formalDefinition} ${term.technicalDetail.assumptionsNote}`,
        textClass: 'text-[#174B3A]',
        surfaceClass: 'bg-[#E9EFE8]',
        borderClass: 'border-[#347C65]/40',
      };
    }
    case 'self_reported': {
      const term = TERMINOLOGY_DICTIONARY.evidence_self_reported;
      return {
        label: term.canonicalLabel,
        userLabel: term.userLabel,
        description: term.shortExplanation,
        technicalDefinition: `${term.technicalDetail.formalDefinition} ${term.technicalDetail.assumptionsNote}`,
        textClass: 'text-[#202B27]',
        surfaceClass: 'bg-[#F7F6F0]',
        borderClass: 'border-[#DDE3DD]',
      };
    }
    case 'estimated': {
      const term = TERMINOLOGY_DICTIONARY.evidence_estimated;
      return {
        label: term.canonicalLabel,
        userLabel: term.userLabel,
        description: term.shortExplanation,
        technicalDefinition: `${term.technicalDetail.formalDefinition} ${term.technicalDetail.assumptionsNote}`,
        textClass: 'text-[#6E4B0A]',
        surfaceClass: 'bg-[#FDF7EA]',
        borderClass: 'border-[#E9D3A3]',
      };
    }
  }
}

export function formatEvidenceCountSummary(counts: {
  documented: number;
  selfReported: number;
  estimated: number;
}): string {
  return `Documented: ${counts.documented} · Self-reported: ${counts.selfReported} · Estimated: ${counts.estimated}`;
}
