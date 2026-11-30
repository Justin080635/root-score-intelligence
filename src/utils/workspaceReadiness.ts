import { CORE_RECORD_AREA_DEFINITIONS } from '../data/workspacePreview';
import type { OperationalWorkspaceSnapshot } from '../services/operationalContracts';
import type {
  AnalysisReadinessSummaryItem,
  DataReadinessSummary,
  EvidenceClassification,
  OperationalEvidenceCounts,
  ReadinessStreamItem,
  RecentActivityEntry,
  WorkflowReadinessState,
} from '../types/dashboard';
import type { OperationalEvidenceStatus } from '../types/operational';
import {
  ENERGY_CARRIER_META,
  ENERGY_UNIT_LABELS,
  MASS_UNIT_LABELS,
} from './operationalValidation';

export const WORKFLOW_READINESS_LABELS: Record<WorkflowReadinessState, string> = {
  no_data: 'No data recorded',
  some_data: 'Some data recorded',
  incomplete_data: 'Incomplete data',
  awaiting_confirmation: 'Data awaiting confirmation',
  sufficient_for_analysis: 'Sufficient information for a particular analysis',
  analysis_not_available: 'Analysis not yet available',
};

export function mapOperationalEvidenceToDashboardClass(
  status: OperationalEvidenceStatus,
): EvidenceClassification {
  if (status === 'supported_by_evidence' || status === 'recorded') {
    return 'documented';
  }
  if (status === 'self_reported') {
    return 'self_reported';
  }
  return 'estimated';
}

export function summarizeOperationalEvidenceCounts(
  snapshot: OperationalWorkspaceSnapshot,
): OperationalEvidenceCounts {
  const counts: OperationalEvidenceCounts = {
    supportedByEvidence: 0,
    recorded: 0,
    selfReported: 0,
    estimated: 0,
    awaitingConfirmation: 0,
  };

  const tally = (status: OperationalEvidenceStatus) => {
    switch (status) {
      case 'supported_by_evidence':
        counts.supportedByEvidence += 1;
        break;
      case 'recorded':
        counts.recorded += 1;
        break;
      case 'self_reported':
        counts.selfReported += 1;
        break;
      case 'estimated':
        counts.estimated += 1;
        break;
      case 'awaiting_confirmation':
        counts.awaitingConfirmation += 1;
        break;
    }
  };

  snapshot.productionRecords.forEach((r) => tally(r.evidenceStatus));
  snapshot.inventoryItems.forEach((i) => tally(i.evidenceStatus));
  snapshot.spoilageRecords.forEach((s) => tally(s.evidenceStatus));
  snapshot.energyRecords.forEach((e) => tally(e.evidenceStatus));

  return counts;
}

function pickDominantEvidenceClass(
  statuses: OperationalEvidenceStatus[],
): EvidenceClassification | null {
  if (statuses.length === 0) return null;
  if (statuses.some((s) => s === 'estimated' || s === 'awaiting_confirmation')) {
    return 'estimated';
  }
  if (statuses.some((s) => s === 'self_reported')) {
    return 'self_reported';
  }
  return 'documented';
}

function formatShortTimestamp(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return iso;
  }
  return parsed.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function deriveLiveActivityEntries(
  snapshot: OperationalWorkspaceSnapshot,
): RecentActivityEntry[] {
  const isDemo = snapshot.mode === 'demo';
  const events: Array<RecentActivityEntry & { sortTime: number }> = [];

  for (const batch of snapshot.productionRecords) {
    const sortTime = new Date(batch.updatedAt).getTime() || 0;
    const statusLabel =
      batch.evidenceStatus === 'awaiting_confirmation'
        ? 'Awaiting confirmation'
        : batch.status === 'draft'
          ? 'Draft (incomplete)'
          : batch.status === 'needs_review'
            ? 'Needs review'
            : 'In-memory log';
    events.push({
      id: `live-prod-${batch.id}`,
      timestamp: formatShortTimestamp(batch.updatedAt),
      eventType: 'Production record',
      summary: `${batch.batchReference} · ${batch.productName} (${batch.productionDate})`,
      evidenceClass: mapOperationalEvidenceToDashboardClass(batch.evidenceStatus),
      statusLabel,
      isIllustrative: isDemo,
      sortTime,
    });
  }

  for (const mov of snapshot.inventoryMovements) {
    const sortTime = new Date(mov.createdAt).getTime() || 0;
    events.push({
      id: `live-mov-${mov.id}`,
      timestamp: formatShortTimestamp(mov.createdAt),
      eventType: 'Inventory update',
      summary: `${mov.movementType.charAt(0).toUpperCase() + mov.movementType.slice(1)}: ${mov.quantity.toLocaleString('en-NG')} ${MASS_UNIT_LABELS[mov.unit]} of ${mov.materialName} (${mov.reference})`,
      evidenceClass: mapOperationalEvidenceToDashboardClass(mov.evidenceStatus),
      statusLabel:
        mov.evidenceStatus === 'awaiting_confirmation'
          ? 'Awaiting confirmation'
          : 'In-memory log',
      isIllustrative: isDemo,
      sortTime,
    });
  }

  for (const spl of snapshot.spoilageRecords) {
    const sortTime = new Date(spl.createdAt).getTime() || 0;
    events.push({
      id: `live-spl-${spl.id}`,
      timestamp: formatShortTimestamp(spl.createdAt),
      eventType: 'Validation',
      summary: `Spoilage logged: ${spl.quantitySpoiled.toLocaleString('en-NG')} ${MASS_UNIT_LABELS[spl.unit]} of ${spl.affectedMaterial}`,
      evidenceClass: mapOperationalEvidenceToDashboardClass(spl.evidenceStatus),
      statusLabel:
        spl.evidenceStatus === 'awaiting_confirmation'
          ? 'Awaiting confirmation'
          : 'Loss logged',
      isIllustrative: isDemo,
      sortTime,
    });
  }

  for (const eng of snapshot.energyRecords) {
    const sortTime = new Date(eng.createdAt).getTime() || 0;
    const carrierLabel =
      eng.carrier === 'other' && eng.carrierCustomLabel
        ? eng.carrierCustomLabel
        : ENERGY_CARRIER_META[eng.carrier].label;
    const qtyText =
      eng.quantity !== null
        ? `${eng.quantity.toLocaleString('en-NG')} ${ENERGY_UNIT_LABELS[eng.unit]}`
        : 'Quantity not recorded';
    events.push({
      id: `live-eng-${eng.id}`,
      timestamp: formatShortTimestamp(eng.createdAt),
      eventType: 'Energy record',
      summary: `${carrierLabel} (${qtyText}) on ${eng.reportingPeriodOrDate}`,
      evidenceClass: mapOperationalEvidenceToDashboardClass(eng.evidenceStatus),
      statusLabel:
        eng.evidenceStatus === 'awaiting_confirmation'
          ? 'Awaiting confirmation'
          : eng.evidenceStatus === 'estimated'
            ? 'Estimated'
            : 'In-memory log',
      isIllustrative: isDemo,
      sortTime,
    });
  }

  return events
    .sort((a, b) => b.sortTime - a.sortTime)
    .slice(0, 8)
    .map(({ sortTime: _unused, ...entry }) => entry);
}

/**
 * Derives truthful readiness status, 5-tier evidence counts, per-area coverage,
 * and downstream analysis availability directly from live operational records.
 * Never fabricates universal readiness percentage scores or backend metrics.
 */
export function deriveReadinessFromOperationalSnapshot(
  snapshot: OperationalWorkspaceSnapshot,
  periodLabel: string,
): DataReadinessSummary {
  const counts = summarizeOperationalEvidenceCounts(snapshot);
  const totalOperationalRecords =
    snapshot.productionRecords.length +
    snapshot.inventoryItems.length +
    snapshot.inventoryMovements.length +
    snapshot.spoilageRecords.length +
    snapshot.energyRecords.length;

  const prodDrafts = snapshot.productionRecords.filter(
    (r) => r.status === 'draft' || r.saleableOutput.quantity === null,
  );
  const prodReview = snapshot.productionRecords.filter(
    (r) => r.status === 'needs_review',
  );
  const prodAwaitingConf = snapshot.productionRecords.filter(
    (r) => r.evidenceStatus === 'awaiting_confirmation',
  );

  const invAwaitingConf = [
    ...snapshot.inventoryItems,
    ...snapshot.inventoryMovements,
    ...snapshot.spoilageRecords,
  ].filter((item) => item.evidenceStatus === 'awaiting_confirmation');
  const invAgeingOrHold = snapshot.inventoryItems.filter(
    (i) => i.stockStatus === 'ageing_risk' || i.stockStatus === 'quarantined',
  );

  const engMissingQty = snapshot.energyRecords.filter((e) => e.quantity === null);
  const engEstimated = snapshot.energyRecords.filter(
    (e) => e.evidenceStatus === 'estimated',
  );
  const engAwaitingConf = snapshot.energyRecords.filter(
    (e) => e.evidenceStatus === 'awaiting_confirmation',
  );
  const engMissingCost = snapshot.energyRecords.filter((e) => e.costNgn === null);

  const defMap = new Map(
    CORE_RECORD_AREA_DEFINITIONS.map((def) => [def.id, def]),
  );

  const opsDef = defMap.get('stream-operations')!;
  const opsState: WorkflowReadinessState =
    snapshot.productionRecords.length === 0
      ? 'no_data'
      : prodAwaitingConf.length > 0 || prodReview.length > 0
        ? 'awaiting_confirmation'
        : prodDrafts.length > 0
          ? 'incomplete_data'
          : 'some_data';

  const opsStream: ReadinessStreamItem = {
    id: opsDef.id,
    name: opsDef.streamName,
    moduleRoute: opsDef.route,
    moduleLabel: opsDef.ownerModule,
    status:
      opsState === 'no_data'
        ? 'awaiting_data'
        : opsState === 'awaiting_confirmation' || opsState === 'incomplete_data'
          ? 'awaiting_data'
          : 'pending_setup',
    workflowState: opsState,
    workflowStateLabel: WORKFLOW_READINESS_LABELS[opsState],
    evidenceClass: pickDominantEvidenceClass(
      snapshot.productionRecords.map((r) => r.evidenceStatus),
    ),
    completenessLabel:
      snapshot.productionRecords.length === 0
        ? 'No data recorded · 0 batches'
        : `${snapshot.productionRecords.length} batch(es) · ${
            snapshot.productionRecords.filter((r) => r.status === 'completed').length
          } completed${
            prodDrafts.length > 0 ? `, ${prodDrafts.length} draft` : ''
          }${prodReview.length > 0 ? `, ${prodReview.length} needs review` : ''}`,
    note:
      snapshot.productionRecords.length === 0
        ? opsDef.requirementNote
        : opsState === 'awaiting_confirmation'
          ? 'Some production batches are flagged for review or awaiting confirmation before analytical baseline use.'
          : opsState === 'incomplete_data'
            ? 'Draft batch records are missing finished saleable output weights.'
            : 'Production batches logged in local workspace memory; backend engine required for yield & material balance.',
  };

  const invDef = defMap.get('stream-inventory')!;
  const hasInvRecords =
    snapshot.inventoryItems.length > 0 ||
    snapshot.inventoryMovements.length > 0 ||
    snapshot.spoilageRecords.length > 0;
  const invState: WorkflowReadinessState = !hasInvRecords
    ? 'no_data'
    : invAwaitingConf.length > 0
      ? 'awaiting_confirmation'
      : snapshot.inventoryItems.length > 0 && snapshot.spoilageRecords.length === 0
        ? 'some_data'
        : 'some_data';

  const invStream: ReadinessStreamItem = {
    id: invDef.id,
    name: invDef.streamName,
    moduleRoute: invDef.route,
    moduleLabel: invDef.ownerModule,
    status:
      invState === 'no_data' || invState === 'awaiting_confirmation'
        ? 'awaiting_data'
        : 'pending_setup',
    workflowState: invState,
    workflowStateLabel: WORKFLOW_READINESS_LABELS[invState],
    evidenceClass: pickDominantEvidenceClass([
      ...snapshot.inventoryItems.map((i) => i.evidenceStatus),
      ...snapshot.spoilageRecords.map((s) => s.evidenceStatus),
    ]),
    completenessLabel: !hasInvRecords
      ? 'No data recorded · 0 stock lots'
      : `${snapshot.inventoryItems.length} stock lot(s) · ${snapshot.inventoryMovements.length} movement(s) · ${snapshot.spoilageRecords.length} spoilage log(s)`,
    note: !hasInvRecords
      ? invDef.requirementNote
      : invAwaitingConf.length > 0
        ? `${invAwaitingConf.length} storage or spoilage entry is awaiting confirmation.`
        : snapshot.spoilageRecords.length === 0
          ? 'Stock lots logged; no spoilage write-offs recorded yet (missing spoilage logs stay distinct from confirmed zero spoilage).'
          : 'Stock movements and spoilage write-offs logged locally; backend valuation & rate analysis pending.',
  };

  const engDef = defMap.get('stream-energy')!;
  const engState: WorkflowReadinessState =
    snapshot.energyRecords.length === 0
      ? 'no_data'
      : engAwaitingConf.length > 0
        ? 'awaiting_confirmation'
        : engMissingQty.length > 0 || engEstimated.length > 0
          ? 'incomplete_data'
          : 'some_data';

  const engStream: ReadinessStreamItem = {
    id: engDef.id,
    name: engDef.streamName,
    moduleRoute: engDef.route,
    moduleLabel: engDef.ownerModule,
    status:
      engState === 'no_data' ||
      engState === 'awaiting_confirmation' ||
      engState === 'incomplete_data'
        ? 'awaiting_data'
        : 'pending_setup',
    workflowState: engState,
    workflowStateLabel: WORKFLOW_READINESS_LABELS[engState],
    evidenceClass: pickDominantEvidenceClass(
      snapshot.energyRecords.map((e) => e.evidenceStatus),
    ),
    completenessLabel:
      snapshot.energyRecords.length === 0
        ? 'No data recorded · 0 utility logs'
        : `${snapshot.energyRecords.length} record(s) across ${
            new Set(snapshot.energyRecords.map((r) => r.unit)).size
          } unit group(s)`,
    note:
      snapshot.energyRecords.length === 0
        ? engDef.requirementNote
        : engState === 'incomplete_data'
          ? 'Includes estimated or incomplete energy quantities; replace estimates with direct meter or fuel logs when available.'
          : engState === 'awaiting_confirmation'
            ? 'Some energy records are awaiting confirmation.'
            : 'Energy quantities stored separately by unit (kWh, litres, kg); backend engine handles calorific conversion.',
  };

  const profDef = defMap.get('stream-profile')!;
  const profStream: ReadinessStreamItem = {
    id: profDef.id,
    name: profDef.streamName,
    moduleRoute: profDef.route,
    moduleLabel: profDef.ownerModule,
    status: 'pending_setup',
    workflowState: 'incomplete_data',
    workflowStateLabel: WORKFLOW_READINESS_LABELS.incomplete_data,
    evidenceClass: null,
    completenessLabel: 'Preview workspace defaults',
    note: 'Shows sample Ogun Valley identity defaults until facility registration and cost denominators are persisted in the backend.',
  };

  const streams = [opsStream, invStream, engStream, profStream];
  const activeOperationalAreas = [opsStream, invStream, engStream].filter(
    (s) => s.workflowState !== 'no_data',
  ).length;

  let overallWorkflowState: WorkflowReadinessState = 'no_data';
  if (totalOperationalRecords === 0) {
    overallWorkflowState = 'no_data';
  } else if (
    counts.awaitingConfirmation > 0 ||
    opsState === 'awaiting_confirmation' ||
    invState === 'awaiting_confirmation' ||
    engState === 'awaiting_confirmation'
  ) {
    overallWorkflowState = 'awaiting_confirmation';
  } else if (
    activeOperationalAreas < 3 ||
    opsState === 'incomplete_data' ||
    engState === 'incomplete_data'
  ) {
    overallWorkflowState = 'incomplete_data';
  } else {
    overallWorkflowState = 'some_data';
  }

  const validationIssues: string[] = [];
  if (snapshot.productionRecords.length === 0) {
    validationIssues.push(
      `No production batch records entered for ${periodLabel} yet.`,
    );
  } else {
    if (prodDrafts.length > 0) {
      validationIssues.push(
        `${prodDrafts.length} draft production batch(es) are still missing finished saleable output weights.`,
      );
    }
    if (prodReview.length > 0) {
      validationIssues.push(
        `${prodReview.length} production batch(es) are marked Needs review for material variance checks.`,
      );
    }
  }

  if (!hasInvRecords) {
    validationIssues.push('No inventory stock lots or spoilage logs recorded yet.');
  } else if (invAgeingOrHold.length > 0) {
    validationIssues.push(
      `${invAgeingOrHold.length} stock lot(s) are flagged as Ageing risk or On hold.`,
    );
  }

  if (snapshot.energyRecords.length === 0) {
    validationIssues.push('No electricity, generator, or thermal fuel records logged yet.');
  } else {
    if (engEstimated.length > 0) {
      validationIssues.push(
        `${engEstimated.length} energy record(s) are marked Estimated rather than directly metered.`,
      );
    }
    if (engMissingCost.length > 0) {
      validationIssues.push(
        `${engMissingCost.length} energy record(s) have no cost in NGN recorded yet.`,
      );
    }
  }

  if (counts.awaitingConfirmation > 0) {
    validationIssues.push(
      `${counts.awaitingConfirmation} operational record(s) are marked Awaiting confirmation.`,
    );
  }

  let recommendedNextAction =
    'Start by logging a production batch, warehouse stock lot, or energy bill.';
  if (snapshot.productionRecords.length === 0) {
    recommendedNextAction =
      'Log your first production batch in Operations (or import a CSV sheet).';
  } else if (!hasInvRecords) {
    recommendedNextAction =
      'Record warehouse stock and any storage spoilage in Inventory & Spoilage.';
  } else if (snapshot.energyRecords.length === 0) {
    recommendedNextAction =
      'Add electricity, diesel, or dryer fuel logs in Energy so all three operational logbooks have records.';
  } else if (counts.awaitingConfirmation > 0 || prodDrafts.length > 0 || prodReview.length > 0) {
    recommendedNextAction =
      'Confirm draft or awaiting-confirmation records so your local logbooks have a complete operational baseline.';
  } else {
    recommendedNextAction =
      'Operational records exist across all three logbooks in temporary memory; backend persistence and analytical engines are required to compute verified metrics.';
  }

  const analysisReadiness: AnalysisReadinessSummaryItem[] = [
    {
      id: 'resource_performance',
      label: 'Resource Performance (Yield, Loss & Spoilage Rates)',
      state: 'analysis_not_available',
      statusLabel: WORKFLOW_READINESS_LABELS.analysis_not_available,
      whatIsRecorded:
        snapshot.productionRecords.length > 0 || hasInvRecords
          ? `${snapshot.productionRecords.length} batch(es), ${snapshot.inventoryItems.length} stock lot(s), ${snapshot.spoilageRecords.length} spoilage log(s) in workspace memory`
          : 'No production or inventory records entered yet',
      whatIsMissingOrPending:
        snapshot.productionRecords.length === 0 || !hasInvRecords
          ? 'Requires production batch weights, inventory movements/spoilage logs, and the backend analytical calculation engine.'
          : 'Frontend captures records only; backend mass-balance and yield engines are required to compute ratios.',
      targetRoute: '/app/performance',
    },
    {
      id: 'energy_intensity',
      label: 'Energy Intensity per Tonne of Output',
      state: 'analysis_not_available',
      statusLabel: WORKFLOW_READINESS_LABELS.analysis_not_available,
      whatIsRecorded:
        snapshot.energyRecords.length > 0
          ? `${snapshot.energyRecords.length} energy record(s) and ${snapshot.productionRecords.length} production batch(es) in workspace memory`
          : 'No utility or fuel consumption records entered yet',
      whatIsMissingOrPending:
        snapshot.energyRecords.length === 0 || snapshot.productionRecords.length === 0
          ? 'Requires both completed production output logs and energy/fuel logs before backend intensity can be computed.'
          : 'Backend calorific conversion engine is required to convert kWh, litres, and kg into unified energy intensity.',
      targetRoute: '/app/energy',
    },
    {
      id: 'investment_analysis',
      label: 'Investment Analysis (Payback, NPV & SCR)',
      state: 'analysis_not_available',
      statusLabel: WORKFLOW_READINESS_LABELS.analysis_not_available,
      whatIsRecorded:
        totalOperationalRecords > 0
          ? `${totalOperationalRecords} operational logbook entries in local memory (cost quotes & financing terms not yet entered)`
          : 'No operational baseline or upgrade quote data recorded',
      whatIsMissingOrPending:
        'Requires confirmed operational loss/fuel baselines, equipment CapEx & O&M inputs, financing terms, and the backend appraisal engine.',
      targetRoute: '/app/investments',
    },
    {
      id: 'reports',
      label: 'Management & Financier Reports',
      state: 'analysis_not_available',
      statusLabel: WORKFLOW_READINESS_LABELS.analysis_not_available,
      whatIsRecorded:
        totalOperationalRecords > 0
          ? `Local records exist across ${activeOperationalAreas} of 3 operational modules`
          : 'No operational records logged for report packaging',
      whatIsMissingOrPending:
        'Requires confirmed period close, backend analytical outputs, and server-side report pack generation.',
      targetRoute: '/app/reports',
    },
  ];

  const overallCoverageLabel =
    totalOperationalRecords === 0
      ? 'No data recorded · 0 of 3 operational areas active'
      : `${WORKFLOW_READINESS_LABELS[overallWorkflowState]} · ${activeOperationalAreas} of 3 operational areas have local records`;

  const completenessLabel =
    totalOperationalRecords === 0
      ? 'No operational records entered for this period yet'
      : `Local workspace memory holds ${snapshot.productionRecords.length} batch(es), ${snapshot.inventoryItems.length} stock lot(s), ${snapshot.spoilageRecords.length} spoilage log(s), and ${snapshot.energyRecords.length} energy record(s)`;

  return {
    overallCoverageLabel,
    completenessLabel,
    workflowState: overallWorkflowState,
    workflowStateLabel: WORKFLOW_READINESS_LABELS[overallWorkflowState],
    recommendedNextAction,
    documentedCount: counts.supportedByEvidence + counts.recorded,
    selfReportedCount: counts.selfReported,
    estimatedCount: counts.estimated + counts.awaitingConfirmation,
    operationalEvidenceCounts: counts,
    validationIssues,
    streams,
    analysisReadiness,
  };
}
