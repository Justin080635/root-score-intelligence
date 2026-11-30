import type {
  DataCoverageStream,
  IndicatorSlot,
  ModulePlaceholderSpec,
  ReportingPeriodOption,
  UserProfileSummary,
  WorkspaceIdentity,
} from '../types/foundation';

export interface OverviewFoundationPayload {
  workspace: WorkspaceIdentity;
  user: UserProfileSummary;
  periods: ReportingPeriodOption[];
  selectedPeriodId: string;
  indicators: IndicatorSlot[];
  coverageStreams: DataCoverageStream[];
}

/**
 * Service boundary for future backend integration.
 * Components depend exclusively on this contract rather than concrete HTTP calls or storage shapes.
 */
export interface WorkspaceFoundationService {
  getOverviewFoundation(periodId?: string): OverviewFoundationPayload;
  getModulePlaceholder(moduleId: string): ModulePlaceholderSpec | undefined;
}
