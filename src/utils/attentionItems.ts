import type { ExecutiveDashboardPayload } from '../types/dashboard';

export interface AttentionItem {
  id: string;
  severity: 'action_required' | 'caution' | 'info';
  title: string;
  whyItMatters: string;
  actionLabel: string;
  actionType: 'open_record_dialog' | 'navigate';
  actionRoute?: string;
  isIllustrative: boolean;
}

/**
 * Derives a deduplicated, prioritized list of actionable attention items
 * directly from the active dashboard payload without inventing imaginary issues.
 */
export function deriveAttentionItems(
  payload: ExecutiveDashboardPayload,
): AttentionItem[] {
  const isIllustrative = payload.mode === 'illustrative_demo';

  if (!isIllustrative) {
    if (!payload.hasLiveOperationalRecords) {
      return [
        {
          id: 'att-empty-records',
          severity: 'action_required',
          title: `No production or storage records entered for ${payload.periodLabel}`,
          whyItMatters:
            'Starting material weights, finished output, and spoilage counts are needed before Root Score can measure where materials are going.',
          actionLabel: 'Add first record',
          actionType: 'open_record_dialog',
          isIllustrative: false,
        },
        {
          id: 'att-empty-energy',
          severity: 'caution',
          title: 'Power and generator fuel bills are not connected yet',
          whyItMatters:
            'Energy used per tonne of finished food and equipment payback rely on real electricity and diesel records.',
          actionLabel: 'Open Energy',
          actionType: 'navigate',
          actionRoute: '/app/energy',
          isIllustrative: false,
        },
        {
          id: 'att-empty-investment',
          severity: 'info',
          title: 'Upgrade savings analysis is waiting for operational baselines',
          whyItMatters:
            'Confirmed spoilage or fuel baselines must exist before checking whether cold storage or other upgrades can repay a loan.',
          actionLabel: 'Open Investment Analysis',
          actionType: 'navigate',
          actionRoute: '/app/investments',
          isIllustrative: false,
        },
      ];
    }

    const liveItems: AttentionItem[] = [];
    payload.readiness.validationIssues.slice(0, 3).forEach((issue, idx) => {
      const lower = issue.toLowerCase();
      let route = '/app/operations';
      let label = 'Review Operations';
      if (lower.includes('inventory') || lower.includes('spoilage') || lower.includes('stock')) {
        route = '/app/inventory';
        label = 'Review Inventory & Spoilage';
      } else if (lower.includes('energy') || lower.includes('electricity') || lower.includes('fuel')) {
        route = '/app/energy';
        label = 'Open Energy';
      }
      liveItems.push({
        id: `att-live-${idx}`,
        severity:
          lower.includes('awaiting confirmation') || lower.includes('draft') || lower.includes('needs review')
            ? 'action_required'
            : 'caution',
        title: issue,
        whyItMatters:
          'Complete and confirmed operational records ensure future backend metrics reflect true plant performance without mixing estimates or incomplete batches.',
        actionLabel: label,
        actionType: 'navigate',
        actionRoute: route,
        isIllustrative: false,
      });
    });

    if (liveItems.length < 3) {
      liveItems.push({
        id: 'att-live-backend-pending',
        severity: 'info',
        title: 'Backend calculation engine not yet connected to compute metrics',
        whyItMatters:
          'Your local operational records are captured in workspace memory; yield, energy intensity, and investment appraisal outputs require backend engine integration.',
        actionLabel: 'Review Resource Performance',
        actionType: 'navigate',
        actionRoute: '/app/performance',
        isIllustrative: false,
      });
    }

    return liveItems;
  }

  // In illustrative_demo mode, consolidate readiness gaps and key operational findings without repeating them.
  const items: AttentionItem[] = [];

  const unaccountedInsight = payload.insights.find(
    (item) => item.category === 'Incomplete operational records',
  );
  if (unaccountedInsight) {
    items.push({
      id: 'att-demo-unaccounted',
      severity: 'caution',
      title: unaccountedInsight.title,
      whyItMatters: unaccountedInsight.whyItMatters,
      actionLabel: 'Check Operations logs',
      actionType: 'navigate',
      actionRoute: '/app/operations',
      isIllustrative: true,
    });
  }

  const energyIssue = payload.readiness.validationIssues.find((issue) =>
    issue.toLowerCase().includes('generator'),
  );
  if (energyIssue) {
    items.push({
      id: 'att-demo-energy',
      severity: 'caution',
      title: energyIssue,
      whyItMatters:
        'Estimated diesel numbers create uncertainty in your unit energy cost and cold-storage running expenses.',
      actionLabel: 'Complete Energy logs',
      actionType: 'navigate',
      actionRoute: '/app/energy',
      isIllustrative: true,
    });
  }

  const spoilageInsight = payload.insights.find(
    (item) => item.category === 'Spoilage trends',
  );
  if (spoilageInsight) {
    items.push({
      id: 'att-demo-spoilage',
      severity: 'action_required',
      title: spoilageInsight.title,
      whyItMatters: spoilageInsight.whyItMatters,
      actionLabel: 'Explore Inventory & Cold Storage',
      actionType: 'navigate',
      actionRoute: '/app/inventory',
      isIllustrative: true,
    });
  }

  return items;
}
