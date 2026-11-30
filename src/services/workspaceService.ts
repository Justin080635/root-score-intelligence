import { MODULE_PLACEHOLDERS } from '../data/modules';
import {
  DATA_COVERAGE_STREAMS,
  DEFAULT_USER_PROFILE,
  DEFAULT_WORKSPACE_IDENTITY,
  REPORTING_PERIOD_OPTIONS,
  RESOURCE_INDICATOR_SLOTS,
} from '../data/workspacePreview';
import type { ModulePlaceholderSpec } from '../types/foundation';
import type {
  OverviewFoundationPayload,
  WorkspaceFoundationService,
} from './contracts';

/**
 * Temporary local adapter implementing WorkspaceFoundationService.
 * Replace this implementation when backend REST/RPC contracts are confirmed.
 */
class LocalWorkspaceFoundationAdapter implements WorkspaceFoundationService {
  getOverviewFoundation(periodId?: string): OverviewFoundationPayload {
    const validPeriod =
      REPORTING_PERIOD_OPTIONS.find((period) => period.id === periodId) ??
      REPORTING_PERIOD_OPTIONS[0];

    return {
      workspace: DEFAULT_WORKSPACE_IDENTITY,
      user: DEFAULT_USER_PROFILE,
      periods: REPORTING_PERIOD_OPTIONS,
      selectedPeriodId: validPeriod.id,
      indicators: RESOURCE_INDICATOR_SLOTS,
      coverageStreams: DATA_COVERAGE_STREAMS,
    };
  }

  getModulePlaceholder(moduleId: string): ModulePlaceholderSpec | undefined {
    return MODULE_PLACEHOLDERS[moduleId];
  }
}

export const workspaceService: WorkspaceFoundationService =
  new LocalWorkspaceFoundationAdapter();
