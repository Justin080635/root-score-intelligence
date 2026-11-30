export type NavSectionId = 'workspace' | 'intelligence' | 'management';

export type NavIconKey =
  | 'overview'
  | 'operations'
  | 'inventory'
  | 'energy'
  | 'performance'
  | 'investments'
  | 'reports'
  | 'profile'
  | 'team'
  | 'settings';

export interface NavItem {
  id: string;
  label: string;
  path: string;
  section: NavSectionId;
  icon: NavIconKey;
  shortDescription: string;
}

export interface NavSection {
  id: NavSectionId;
  label: string;
  items: NavItem[];
}

export type ReadinessStatus =
  | 'awaiting_data'
  | 'not_connected'
  | 'pending_setup'
  | 'configured'
  | 'loss_alert';

export type DiagramKind =
  | 'material_flow'
  | 'spoilage_pathway'
  | 'energy_balance'
  | 'investment_impact';

export interface EditorialPhotoAsset {
  src: string;
  alt: string;
  caption: string;
  locationLabel: string;
}

export interface ReportingPeriodOption {
  id: string;
  label: string;
  rangeLabel: string;
  statusNote: string;
}

export interface WorkspaceIdentity {
  workspaceReferenceId: string;
  businessName: string;
  sectorLabel: string;
  locationLabel: string;
  workspaceStateLabel: string;
}

export interface UserProfileSummary {
  fullName: string;
  roleTitle: string;
  email: string;
  initials: string;
}

export interface IndicatorSlot {
  id: string;
  title: string;
  scopeSummary: string;
  unitLabel: string;
  requiredSource: string;
  targetRoute: string;
  status: ReadinessStatus;
}

export interface DataCoverageStream {
  id: string;
  streamName: string;
  ownerModule: string;
  route: string;
  status: ReadinessStatus;
  requirementNote: string;
}

export interface ModuleCapabilityGroup {
  title: string;
  description: string;
  items: string[];
}

export interface ModulePlaceholderSpec {
  id: string;
  sectionLabel: string;
  title: string;
  route: string;
  summary: string;
  dataRequirementTitle: string;
  dataRequirementDescription: string;
  primaryActionLabel: string;
  primaryActionRoute: string;
  diagramType?: DiagramKind;
  editorialPhoto?: EditorialPhotoAsset;
  plannedCapabilities: ModuleCapabilityGroup[];
  scopeBoundaryNote: string;
}
