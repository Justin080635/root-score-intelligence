import type { ReadinessStatus } from './foundation';

export type DataViewMode = 'awaiting_data' | 'illustrative_demo';

export type EvidenceClassification =
  | 'documented'
  | 'self_reported'
  | 'estimated';

export type WorkflowReadinessState =
  | 'no_data'
  | 'some_data'
  | 'incomplete_data'
  | 'awaiting_confirmation'
  | 'sufficient_for_analysis'
  | 'analysis_not_available';

export interface OperationalEvidenceCounts {
  supportedByEvidence: number;
  recorded: number;
  selfReported: number;
  estimated: number;
  awaitingConfirmation: number;
}

export interface AnalysisReadinessSummaryItem {
  id: 'resource_performance' | 'energy_intensity' | 'investment_analysis' | 'reports';
  label: string;
  state: 'analysis_not_available' | 'awaiting_data' | 'illustrative_preview';
  statusLabel: string;
  whatIsRecorded: string;
  whatIsMissingOrPending: string;
  targetRoute: string;
}

export interface ReadinessStreamItem {
  id: string;
  name: string;
  moduleRoute: string;
  moduleLabel: string;
  status: ReadinessStatus;
  workflowState?: WorkflowReadinessState;
  workflowStateLabel?: string;
  evidenceClass: EvidenceClassification | null;
  completenessLabel: string;
  note: string;
}

export interface DataReadinessSummary {
  overallCoverageLabel: string;
  completenessLabel: string;
  workflowState?: WorkflowReadinessState;
  workflowStateLabel?: string;
  recommendedNextAction?: string;
  documentedCount: number;
  selfReportedCount: number;
  estimatedCount: number;
  operationalEvidenceCounts?: OperationalEvidenceCounts;
  validationIssues: string[];
  streams: ReadinessStreamItem[];
  analysisReadiness?: AnalysisReadinessSummaryItem[];
}

export interface ResourcePerformanceMetric {
  id:
    | 'avoidable_loss_rate'
    | 'production_yield'
    | 'inventory_spoilage_rate'
    | 'energy_intensity';
  name: string;
  valueDisplay: string;
  unitDisplay: string;
  periodLabel: string;
  status: ReadinessStatus;
  evidenceClass: EvidenceClassification | null;
  coverageNote: string;
  explanation: string;
  exploreLabel: string;
  exploreRoute: string;
}

export interface ResourceFlowCategory {
  id:
    | 'defined_input'
    | 'added_inputs'
    | 'saleable_output'
    | 'unavoidable_byproducts'
    | 'avoidable_waste'
    | 'production_spoilage'
    | 'inventory_spoilage'
    | 'unexplained_difference';
  label: string;
  group: 'input' | 'recoverable' | 'loss' | 'unexplained';
  quantityDisplay: string;
  shareDisplay: string;
  note: string;
}

export interface ResourceFlowModel {
  isIllustrative: boolean;
  periodLabel: string;
  categories: ResourceFlowCategory[];
}

export type InsightCategory =
  | 'Material loss patterns'
  | 'Spoilage trends'
  | 'Energy consumption patterns'
  | 'Incomplete operational records'
  | 'Opportunities for improved resource management';

export interface OperationalInsight {
  id: string;
  category: InsightCategory;
  title: string;
  observed: string;
  recordsInvolved: string;
  whyItMatters: string;
  nextInvestigation: string;
  evidenceClass: EvidenceClassification;
  isIllustrative: boolean;
}

export interface InvestmentScenarioRow {
  id: string;
  scenarioName: string;
  projectedSavingsAnnual: string;
  netProjectedSavings: string;
  scrValue: string;
  npvValue: string;
  paybackPeriod: string;
  assumptionsNote: string;
}

export interface InvestmentSummary {
  hasAnalysis: boolean;
  isIllustrative: boolean;
  opportunityTitle: string;
  categoryLabel: string;
  estimatedProjectCost: string;
  eligibleLossCategories: string[];
  projectedSavingsAnnual: string;
  netProjectedSavings: string;
  loanRepaymentSummary: string;
  savingsCoverageRatio: string;
  netPresentValue: string;
  paybackPeriod: string;
  scenarios: InvestmentScenarioRow[];
}

export type ActivityEventType =
  | 'Data upload'
  | 'Production record'
  | 'Inventory update'
  | 'Energy record'
  | 'Validation'
  | 'Investment assessment'
  | 'Report generation';

export interface RecentActivityEntry {
  id: string;
  timestamp: string;
  eventType: ActivityEventType;
  summary: string;
  evidenceClass: EvidenceClassification;
  statusLabel: string;
  isIllustrative: boolean;
}

export interface ExecutiveDashboardPayload {
  mode: DataViewMode;
  periodId: string;
  periodLabel: string;
  periodRangeLabel: string;
  lastUpdatedDisplay: string | null;
  hasLiveOperationalRecords?: boolean;
  readiness: DataReadinessSummary;
  metrics: ResourcePerformanceMetric[];
  resourceFlow: ResourceFlowModel;
  insights: OperationalInsight[];
  investment: InvestmentSummary;
  recentActivity: RecentActivityEntry[];
}
