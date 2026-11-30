import type { OperationalWorkspaceSnapshot } from '../services/operationalContracts';
import type {
  ExecutiveDashboardPayload,
  ResourceFlowCategory,
  ResourcePerformanceMetric,
  ReadinessStreamItem,
} from '../types/dashboard';
import type { ReportingPeriodOption } from '../types/foundation';
import {
  WORKFLOW_READINESS_LABELS,
  deriveLiveActivityEntries,
  deriveReadinessFromOperationalSnapshot,
} from '../utils/workspaceReadiness';
import { CORE_RECORD_AREA_DEFINITIONS } from './workspacePreview';

const BASE_EMPTY_STREAMS: ReadinessStreamItem[] =
  CORE_RECORD_AREA_DEFINITIONS.map((area) => ({
    id: area.id,
    name: area.streamName,
    moduleRoute: area.route,
    moduleLabel: area.ownerModule,
    status: area.defaultStatus,
    workflowState:
      area.id === 'stream-profile' ? 'incomplete_data' : 'no_data',
    workflowStateLabel:
      area.id === 'stream-profile'
        ? WORKFLOW_READINESS_LABELS.incomplete_data
        : WORKFLOW_READINESS_LABELS.no_data,
    evidenceClass: null,
    completenessLabel: area.emptyCompletenessLabel,
    note: area.requirementNote,
  }));

function buildEmptyMetrics(periodLabel: string): ResourcePerformanceMetric[] {
  return [
    {
      id: 'avoidable_loss_rate',
      name: 'Avoidable Material Loss Rate',
      valueDisplay: '--',
      unitDisplay: '% of defined input',
      periodLabel,
      status: 'awaiting_data',
      evidenceClass: null,
      coverageNote: 'No batch logs submitted',
      explanation:
        'Proportion of defined material input identified as avoidable process waste or spoilage.',
      exploreLabel: 'Explore Operations',
      exploreRoute: '/app/operations',
    },
    {
      id: 'production_yield',
      name: 'Production Yield',
      valueDisplay: '--',
      unitDisplay: '% saleable output',
      periodLabel,
      status: 'awaiting_data',
      evidenceClass: null,
      coverageNote: 'No production outputs logged',
      explanation:
        'Proportion of defined production input converted into saleable finished output.',
      exploreLabel: 'Explore Operations',
      exploreRoute: '/app/operations',
    },
    {
      id: 'inventory_spoilage_rate',
      name: 'Inventory Spoilage Rate',
      valueDisplay: '--',
      unitDisplay: '% of available stock',
      periodLabel,
      status: 'awaiting_data',
      evidenceClass: null,
      coverageNote: 'No inventory records linked',
      explanation:
        'Proportion of available raw and finished inventory recorded as spoiled during storage.',
      exploreLabel: 'Explore Inventory',
      exploreRoute: '/app/inventory',
    },
    {
      id: 'energy_intensity',
      name: 'Energy Intensity',
      valueDisplay: '--',
      unitDisplay: 'kWh / tonne output',
      periodLabel,
      status: 'awaiting_data',
      evidenceClass: null,
      coverageNote: 'No utility or fuel logs connected',
      explanation:
        'Combined grid, generator, and thermal energy consumed per tonne of saleable output.',
      exploreLabel: 'Explore Energy',
      exploreRoute: '/app/energy',
    },
  ];
}

const EMPTY_FLOW_CATEGORIES: ResourceFlowCategory[] = [
  {
    id: 'defined_input',
    label: 'Defined material input',
    group: 'input',
    quantityDisplay: '-- kg',
    shareDisplay: '-- %',
    note: 'Raw agricultural commodity intake weighed at receiving.',
  },
  {
    id: 'added_inputs',
    label: 'Added ingredients & water',
    group: 'input',
    quantityDisplay: '-- kg',
    shareDisplay: '-- %',
    note: 'Process water, packaging, or secondary ingredients added during processing.',
  },
  {
    id: 'saleable_output',
    label: 'Saleable finished output',
    group: 'recoverable',
    quantityDisplay: '-- kg',
    shareDisplay: '-- %',
    note: 'Primary finished food product passing quality checks for sale.',
  },
  {
    id: 'unavoidable_byproducts',
    label: 'Unavoidable by-products',
    group: 'recoverable',
    quantityDisplay: '-- kg',
    shareDisplay: '-- %',
    note: 'Inherent crop fractions (peels, bran, husks) separated from waste.',
  },
  {
    id: 'avoidable_waste',
    label: 'Avoidable process waste',
    group: 'loss',
    quantityDisplay: '-- kg',
    shareDisplay: '-- %',
    note: 'Recoverable spillage, over-trimming, or line rejects.',
  },
  {
    id: 'production_spoilage',
    label: 'Production spoilage',
    group: 'loss',
    quantityDisplay: '-- kg',
    shareDisplay: '-- %',
    note: 'Work-in-progress batches ruined during drying, milling, or cooling.',
  },
  {
    id: 'inventory_spoilage',
    label: 'Inventory spoilage',
    group: 'loss',
    quantityDisplay: '-- kg',
    shareDisplay: '-- %',
    note: 'Stored commodity or finished stock written off before dispatch.',
  },
  {
    id: 'unexplained_difference',
    label: 'Unexplained material differences',
    group: 'unexplained',
    quantityDisplay: '-- kg',
    shareDisplay: '-- %',
    note: 'Unreconciled mass balance gap (moisture loss or unweighed transfers, not confirmed waste).',
  },
];

export function buildEmptyDashboardPayload(
  period: ReportingPeriodOption,
): ExecutiveDashboardPayload {
  return {
    mode: 'awaiting_data',
    periodId: period.id,
    periodLabel: period.label,
    periodRangeLabel: period.rangeLabel,
    lastUpdatedDisplay: null,
    hasLiveOperationalRecords: false,
    readiness: {
      overallCoverageLabel: 'No data recorded · 0 of 3 operational areas active',
      completenessLabel: 'No operational records entered for this period yet',
      workflowState: 'no_data',
      workflowStateLabel: WORKFLOW_READINESS_LABELS.no_data,
      recommendedNextAction:
        'Start by logging a production batch, warehouse stock lot, or energy bill.',
      documentedCount: 0,
      selfReportedCount: 0,
      estimatedCount: 0,
      operationalEvidenceCounts: {
        supportedByEvidence: 0,
        recorded: 0,
        selfReported: 0,
        estimated: 0,
        awaitingConfirmation: 0,
      },
      validationIssues: [
        'No production batches, storage spoilage logs, or power and fuel bills have been entered for this period yet.',
      ],
      streams: BASE_EMPTY_STREAMS,
      analysisReadiness: [
        {
          id: 'resource_performance',
          label: 'Resource Performance (Yield, Loss & Spoilage Rates)',
          state: 'analysis_not_available',
          statusLabel: WORKFLOW_READINESS_LABELS.analysis_not_available,
          whatIsRecorded: 'No production or inventory records entered yet',
          whatIsMissingOrPending:
            'Requires production batch weights, inventory/spoilage logs, and the backend calculation engine.',
          targetRoute: '/app/performance',
        },
        {
          id: 'energy_intensity',
          label: 'Energy Intensity per Tonne of Output',
          state: 'analysis_not_available',
          statusLabel: WORKFLOW_READINESS_LABELS.analysis_not_available,
          whatIsRecorded: 'No utility or fuel records entered yet',
          whatIsMissingOrPending:
            'Requires finished output weights and energy/fuel logs before backend intensity can be calculated.',
          targetRoute: '/app/energy',
        },
        {
          id: 'investment_analysis',
          label: 'Investment Analysis (Payback, NPV & SCR)',
          state: 'analysis_not_available',
          statusLabel: WORKFLOW_READINESS_LABELS.analysis_not_available,
          whatIsRecorded: 'No operational baseline or upgrade quote data recorded',
          whatIsMissingOrPending:
            'Requires confirmed loss/fuel baselines, equipment quotes, financing terms, and backend appraisal engine.',
          targetRoute: '/app/investments',
        },
        {
          id: 'reports',
          label: 'Management & Financier Reports',
          state: 'analysis_not_available',
          statusLabel: WORKFLOW_READINESS_LABELS.analysis_not_available,
          whatIsRecorded: 'No operational records logged for report packaging',
          whatIsMissingOrPending:
            'Requires confirmed period close and backend report generation.',
          targetRoute: '/app/reports',
        },
      ],
    },
    metrics: buildEmptyMetrics(period.label),
    resourceFlow: {
      isIllustrative: false,
      periodLabel: period.label,
      categories: EMPTY_FLOW_CATEGORIES,
    },
    insights: [],
    investment: {
      hasAnalysis: false,
      isIllustrative: false,
      opportunityTitle: 'Cold Storage & Efficiency Appraisal',
      categoryLabel: 'Cold Storage (supports multi-category upgrades)',
      estimatedProjectCost: '-- NGN',
      eligibleLossCategories: [
        'Inventory spoilage',
        'Pre-processing moisture loss',
      ],
      projectedSavingsAnnual: '-- NGN / yr',
      netProjectedSavings: '-- NGN / yr',
      loanRepaymentSummary: 'Pending financing terms',
      savingsCoverageRatio: '-- x',
      netPresentValue: '-- NGN',
      paybackPeriod: '-- yrs',
      scenarios: [],
    },
    recentActivity: [],
  };
}

/**
 * Reflects actual records entered in Clean Workspace memory on the Overview dashboard
 * without fabricating backend analytical ratios, yield percentages, or investment scores.
 */
export function buildLiveWorkspaceDashboardPayload(
  period: ReportingPeriodOption,
  snapshot: OperationalWorkspaceSnapshot,
): ExecutiveDashboardPayload {
  const totalCount =
    snapshot.productionRecords.length +
    snapshot.inventoryItems.length +
    snapshot.inventoryMovements.length +
    snapshot.spoilageRecords.length +
    snapshot.energyRecords.length;

  if (totalCount === 0) {
    return buildEmptyDashboardPayload(period);
  }

  const readiness = deriveReadinessFromOperationalSnapshot(snapshot, period.label);
  const recentActivity = deriveLiveActivityEntries(snapshot);
  const metrics = buildEmptyMetrics(period.label).map((metric) => {
    if (metric.id === 'avoidable_loss_rate' || metric.id === 'production_yield') {
      return {
        ...metric,
        coverageNote:
          snapshot.productionRecords.length > 0
            ? `${snapshot.productionRecords.length} batch(es) logged locally · Backend calculates metric`
            : 'No batch logs submitted',
      };
    }
    if (metric.id === 'inventory_spoilage_rate') {
      return {
        ...metric,
        coverageNote:
          snapshot.inventoryItems.length > 0 || snapshot.spoilageRecords.length > 0
            ? `${snapshot.inventoryItems.length} stock lot(s), ${snapshot.spoilageRecords.length} spoilage log(s) · Backend calculates rate`
            : 'No inventory records linked',
      };
    }
    return {
      ...metric,
      coverageNote:
        snapshot.energyRecords.length > 0
          ? `${snapshot.energyRecords.length} energy log(s) · Backend converts units & intensity`
          : 'No utility or fuel logs connected',
    };
  });

  return {
    ...buildEmptyDashboardPayload(period),
    lastUpdatedDisplay:
      'Local workspace memory · Records added in session (not saved to backend)',
    hasLiveOperationalRecords: true,
    readiness,
    metrics,
    recentActivity,
  };
}

/**
 * Explicitly labelled synthetic demo data for interface inspection only.
 * Figures are static pre-formatted fixtures and do not represent real business records
 * or frontend-computed backend outputs.
 */
export function buildIllustrativeDemoPayload(
  period: ReportingPeriodOption,
  snapshot?: OperationalWorkspaceSnapshot,
): ExecutiveDashboardPayload {
  const liveReadiness = snapshot
    ? deriveReadinessFromOperationalSnapshot(snapshot, period.label)
    : null;
  const liveActivity = snapshot ? deriveLiveActivityEntries(snapshot) : null;

  const hasLiveRecords = Boolean(
    snapshot &&
      snapshot.mode === 'clean' &&
      snapshot.productionRecords.length +
        snapshot.inventoryItems.length +
        snapshot.spoilageRecords.length +
        snapshot.energyRecords.length >
        0,
  );

  return {
    mode: 'illustrative_demo',
    periodId: period.id,
    periodLabel: period.label,
    periodRangeLabel: period.rangeLabel,
    lastUpdatedDisplay:
      'Illustrative snapshot · 28 Nov 2026, 16:30 WAT (Synthetic demo)',
    hasLiveOperationalRecords: hasLiveRecords,
    readiness: liveReadiness
      ? {
          ...liveReadiness,
          overallCoverageLabel: `${liveReadiness.overallCoverageLabel} · Illustrative analytical preview`,
          completenessLabel: `${liveReadiness.completenessLabel}. Analytical KPIs below are pre-formatted illustrative fixtures (not calculated live from demo forms).`,
          analysisReadiness: liveReadiness.analysisReadiness?.map((item) => ({
            ...item,
            state: 'illustrative_preview',
            statusLabel: 'Illustrative preview only · Backend engine pending',
          })),
        }
      : {
          overallCoverageLabel:
            'Illustrative example · 3 of 3 operational areas populated in sample dataset',
          completenessLabel:
            'Partial period example — October complete, final week of November incomplete (Illustrative fixture)',
          workflowState: 'incomplete_data',
          workflowStateLabel: WORKFLOW_READINESS_LABELS.incomplete_data,
          recommendedNextAction:
            'Confirm draft batches and replace estimated diesel entries with daily generator logs.',
          documentedCount: 2,
          selfReportedCount: 1,
          estimatedCount: 1,
          validationIssues: [
            '11 days of generator runtime are estimated from diesel purchase receipts rather than direct daily logs.',
            '2,685 kg of materials between what came in and what left is not accounted for yet — check drying moisture or transfer weights.',
          ],
          streams: [
            {
              id: 'stream-operations',
              name: 'Production & Material Balance',
              moduleRoute: '/app/operations',
              moduleLabel: 'Operations',
              status: 'pending_setup',
              workflowState: 'incomplete_data',
              workflowStateLabel: WORKFLOW_READINESS_LABELS.incomplete_data,
              evidenceClass: 'documented',
              completenessLabel: '8 batches in sample logbook (Illustrative)',
              note: 'Sample cassava & grain batches with weighbridge slips; 1 draft batch awaiting output.',
            },
            {
              id: 'stream-inventory',
              name: 'Inventory & Spoilage Ledger',
              moduleRoute: '/app/inventory',
              moduleLabel: 'Inventory & Spoilage',
              status: 'pending_setup',
              workflowState: 'some_data',
              workflowStateLabel: WORKFLOW_READINESS_LABELS.some_data,
              evidenceClass: 'self_reported',
              completenessLabel: '6 stock lots · 3 spoilage logs (Illustrative)',
              note: 'Supervisor stock count sheets without third-party audit slips (illustrative).',
            },
            {
              id: 'stream-energy',
              name: 'Power & Thermal Fuel Logs',
              moduleRoute: '/app/energy',
              moduleLabel: 'Energy',
              status: 'awaiting_data',
              workflowState: 'incomplete_data',
              workflowStateLabel: WORKFLOW_READINESS_LABELS.incomplete_data,
              evidenceClass: 'estimated',
              completenessLabel: '7 energy records · 1 estimated (Illustrative)',
              note: 'Grid bills documented; backup cold-room diesel estimated (illustrative).',
            },
            {
              id: 'stream-profile',
              name: 'Facility & Financial Baseline',
              moduleRoute: '/app/profile',
              moduleLabel: 'Business Profile',
              status: 'pending_setup',
              workflowState: 'incomplete_data',
              workflowStateLabel: WORKFLOW_READINESS_LABELS.incomplete_data,
              evidenceClass: 'documented',
              completenessLabel: 'Preview baseline (Illustrative)',
              note: 'Sample Ogun Valley facility profile defaults.',
            },
          ],
        },
    metrics: [
      {
        id: 'avoidable_loss_rate',
        name: 'Avoidable Material Loss Rate',
        valueDisplay: '9.1%',
        unitDisplay: 'of defined input (Demo)',
        periodLabel: period.label,
        status: 'loss_alert',
        evidenceClass: 'self_reported',
        coverageNote: '86% batch coverage · Self-reported losses',
        explanation:
          'Combines avoidable process waste (6.4%) and production spoilage (2.7%) against defined intake.',
        exploreLabel: 'Explore Operations',
        exploreRoute: '/app/operations',
      },
      {
        id: 'production_yield',
        name: 'Production Yield',
        valueDisplay: '74.2%',
        unitDisplay: 'saleable output (Demo)',
        periodLabel: period.label,
        status: 'configured',
        evidenceClass: 'documented',
        coverageNote: '86% batch coverage · Weighbridge slips',
        explanation:
          'Saleable finished flour & grits relative to defined cassava and grain intake.',
        exploreLabel: 'Explore Operations',
        exploreRoute: '/app/operations',
      },
      {
        id: 'inventory_spoilage_rate',
        name: 'Inventory Spoilage Rate',
        valueDisplay: '4.8%',
        unitDisplay: 'of available stock (Demo)',
        periodLabel: period.label,
        status: 'awaiting_data',
        evidenceClass: 'self_reported',
        coverageNote: '78% count coverage · Self-reported',
        explanation:
          'Raw tubers and intermediate stock written off due to ambient heat and moisture build-up.',
        exploreLabel: 'Explore Inventory',
        exploreRoute: '/app/inventory',
      },
      {
        id: 'energy_intensity',
        name: 'Energy Intensity',
        valueDisplay: '318',
        unitDisplay: 'kWh / tonne (Demo)',
        periodLabel: period.label,
        status: 'awaiting_data',
        evidenceClass: 'estimated',
        coverageNote: '54% meter coverage · Partially estimated',
        explanation:
          'Combined grid electricity and estimated diesel generation per tonne of finished output.',
        exploreLabel: 'Explore Energy',
        exploreRoute: '/app/energy',
      },
    ],
    resourceFlow: {
      isIllustrative: true,
      periodLabel: period.label,
      categories: [
        {
          id: 'defined_input',
          label: 'Defined material input',
          group: 'input',
          quantityDisplay: '42,500 kg',
          shareDisplay: '86.2%',
          note: 'Raw cassava tubers and maize lots weighed on intake.',
        },
        {
          id: 'added_inputs',
          label: 'Added ingredients & water',
          group: 'input',
          quantityDisplay: '6,800 kg',
          shareDisplay: '13.8%',
          note: 'Process wash water and conditioning additives.',
        },
        {
          id: 'saleable_output',
          label: 'Saleable finished output',
          group: 'recoverable',
          quantityDisplay: '31,535 kg',
          shareDisplay: '64.0%',
          note: 'Finished packaged flour and processed grits.',
        },
        {
          id: 'unavoidable_byproducts',
          label: 'Unavoidable by-products',
          group: 'recoverable',
          quantityDisplay: '9,180 kg',
          shareDisplay: '18.6%',
          note: 'Peels and fibrous chaff sold as animal feed (not waste).',
        },
        {
          id: 'avoidable_waste',
          label: 'Avoidable process waste',
          group: 'loss',
          quantityDisplay: '2,720 kg',
          shareDisplay: '5.5%',
          note: 'Milling spillage and over-trimming during peeling.',
        },
        {
          id: 'production_spoilage',
          label: 'Production spoilage',
          group: 'loss',
          quantityDisplay: '1,140 kg',
          shareDisplay: '2.3%',
          note: 'Scorched or under-dried batches rejected mid-line.',
        },
        {
          id: 'inventory_spoilage',
          label: 'Inventory spoilage',
          group: 'loss',
          quantityDisplay: '2,040 kg',
          shareDisplay: '4.1%',
          note: 'Tubers spoiled after >72h ambient holding delay.',
        },
        {
          id: 'unexplained_difference',
          label: 'Unexplained material differences',
          group: 'unexplained',
          quantityDisplay: '2,685 kg',
          shareDisplay: '5.4%',
          note: 'Moisture evaporation & unweighed transfers — requires meter/scale check.',
        },
      ],
    },
    insights: [
      {
        id: 'ins-1',
        category: 'Spoilage trends',
        title:
          'Holding raw cassava longer than 2 days before processing leads to higher spoilage',
        observed:
          '2,040 kg of raw cassava tubers spoiled in storage before peeling across 5 busy harvest weeks.',
        recordsInvolved: `${period.label} · Storage counts (Self-reported)`,
        whyItMatters:
          'Every spoiled tuber loses money you already paid for raw crop without producing anything you can sell—even as animal feed.',
        nextInvestigation:
          'Check whether intake deliveries can be timed closer to milling days, or review whether a cold storage room pays back the lost stock.',
        evidenceClass: 'self_reported',
        isIllustrative: true,
      },
      {
        id: 'ins-2',
        category: 'Incomplete operational records',
        title:
          '2,685 kg of materials are not yet accounted for across recent batches',
        observed:
          'About 5.4% of total weight cannot yet be split between normal water evaporation during drying and unweighed floor spillage.',
        recordsInvolved: `${period.label} · 18 Production Batches (Weighbridge receipts, partial drying logs)`,
        whyItMatters:
          'If missing drying weights are mistaken for factory waste, an equipment upgrade could look more profitable on paper than it really is.',
        nextInvestigation:
          'Weigh batches right after drying and at intermediate hoppers across your next 5 runs.',
        evidenceClass: 'documented',
        isIllustrative: true,
      },
      {
        id: 'ins-3',
        category: 'Energy consumption patterns',
        title:
          'Heavy backup generator use is driving up power cost per tonne of product',
        observed:
          'Estimated backup diesel makes up a large share of the 318 kWh per tonne energy figure during grid outages.',
        recordsInvolved: `${period.label} · Power bills + 11 estimated diesel days`,
        whyItMatters:
          'High diesel prices make electricity-heavy equipment much costlier to run when grid supply drops.',
        nextInvestigation:
          'Write down daily generator hours before locking in solar-cold-room sizing or loan numbers.',
        evidenceClass: 'estimated',
        isIllustrative: true,
      },
    ],
    investment: {
      hasAnalysis: true,
      isIllustrative: true,
      opportunityTitle: 'Solar-Assisted Cold Storage Room (15 MT Capacity)',
      categoryLabel: 'Cold Storage · Illustrative Appraisal',
      estimatedProjectCost: 'NGN 18,500,000',
      eligibleLossCategories: [
        'Inventory spoilage (ambient holding)',
        'Pre-processing quality degradation',
      ],
      projectedSavingsAnnual: 'NGN 7,420,000 / yr',
      netProjectedSavings: 'NGN 6,180,000 / yr',
      loanRepaymentSummary:
        'NGN 14,800,000 debt · 36-month tenor · NGN 525,000 / mo estimated repayment',
      savingsCoverageRatio: '1.18x',
      netPresentValue: 'NGN 4,940,000',
      paybackPeriod: '2.9 years',
      scenarios: [
        {
          id: 'scen-base',
          scenarioName: 'Base Case (Example)',
          projectedSavingsAnnual: 'NGN 7,420,000',
          netProjectedSavings: 'NGN 6,180,000',
          scrValue: '1.18x',
          npvValue: 'NGN 4,940,000',
          paybackPeriod: '2.9 yrs',
          assumptionsNote: 'Assumes cold storage prevents 65% of current storage spoilage.',
        },
        {
          id: 'scen-conservative',
          scenarioName: 'Slower Business Case (-25% savings)',
          projectedSavingsAnnual: 'NGN 5,565,000',
          netProjectedSavings: 'NGN 4,325,000',
          scrValue: '0.89x',
          npvValue: 'NGN 1,120,000',
          paybackPeriod: '4.1 yrs',
          assumptionsNote:
            'Tests slower harvest months when less stock sits in cold storage.',
        },
      ],
    },
    recentActivity:
      liveActivity && liveActivity.length > 0
        ? [
            {
              id: 'act-1',
              timestamp: '28 Nov 2026 · 16:30',
              eventType: 'Investment assessment',
              summary:
                'Cold storage appraisal scenario previewed against sample baseline (Illustrative fixture)',
              evidenceClass: 'estimated',
              statusLabel: 'Illustrative',
              isIllustrative: true,
            },
            ...liveActivity,
          ]
        : [
            {
              id: 'act-1',
              timestamp: '28 Nov 2026 · 16:30',
              eventType: 'Investment assessment',
              summary:
                'Cold storage appraisal scenario reviewed against Nov spoilage baseline (Demo)',
              evidenceClass: 'estimated',
              statusLabel: 'Illustrative',
              isIllustrative: true,
            },
            {
              id: 'act-2',
              timestamp: '26 Nov 2026 · 14:15',
              eventType: 'Validation',
              summary:
                'Flagged 2,685 kg unexplained mass-balance variance on sample Batch Runs (Demo)',
              evidenceClass: 'documented',
              statusLabel: 'Review needed',
              isIllustrative: true,
            },
            {
              id: 'act-3',
              timestamp: '24 Nov 2026 · 10:05',
              eventType: 'Inventory update',
              summary:
                'Weekly warehouse stock & spoilage count entered by supervisor (Demo)',
              evidenceClass: 'self_reported',
              statusLabel: 'Recorded',
              isIllustrative: true,
            },
            {
              id: 'act-4',
              timestamp: '20 Nov 2026 · 09:20',
              eventType: 'Energy record',
              summary:
                'Diesel fuel purchase invoice uploaded; backup run estimated (Demo)',
              evidenceClass: 'estimated',
              statusLabel: 'Partial',
              isIllustrative: true,
            },
            {
              id: 'act-5',
              timestamp: '15 Nov 2026 · 17:40',
              eventType: 'Production record',
              summary:
                'Cassava milling & drying batch logs linked with weighbridge slips (Demo)',
              evidenceClass: 'documented',
              statusLabel: 'Recorded',
              isIllustrative: true,
            },
          ],
  };
}
