import {
  buildEmptyDashboardPayload,
  buildIllustrativeDemoPayload,
  buildLiveWorkspaceDashboardPayload,
} from '../data/dashboardDemo';
import { REPORTING_PERIOD_OPTIONS } from '../data/workspacePreview';
import type { DataViewMode, ExecutiveDashboardPayload } from '../types/dashboard';
import type { OperationalWorkspaceSnapshot } from './operationalContracts';

/**
 * Isolated service boundary for the SME Executive Dashboard.
 * Replace this local adapter with approved backend endpoints once contracts are confirmed.
 */
export interface ExecutiveDashboardService {
  getDashboardData(
    periodId: string,
    mode: DataViewMode,
    operationalSnapshot?: OperationalWorkspaceSnapshot,
  ): ExecutiveDashboardPayload;
}

class LocalExecutiveDashboardAdapter implements ExecutiveDashboardService {
  getDashboardData(
    periodId: string,
    mode: DataViewMode,
    operationalSnapshot?: OperationalWorkspaceSnapshot,
  ): ExecutiveDashboardPayload {
    const period =
      REPORTING_PERIOD_OPTIONS.find((p) => p.id === periodId) ??
      REPORTING_PERIOD_OPTIONS[0];

    if (mode === 'illustrative_demo') {
      return buildIllustrativeDemoPayload(period, operationalSnapshot);
    }

    if (operationalSnapshot) {
      return buildLiveWorkspaceDashboardPayload(period, operationalSnapshot);
    }

    return buildEmptyDashboardPayload(period);
  }
}

export const dashboardService: ExecutiveDashboardService =
  new LocalExecutiveDashboardAdapter();
