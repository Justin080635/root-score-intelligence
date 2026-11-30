import type {
  DataCoverageStream,
  EditorialPhotoAsset,
  IndicatorSlot,
  ReportingPeriodOption,
  UserProfileSummary,
  WorkspaceIdentity,
} from '../types/foundation';

export const DEFAULT_WORKSPACE_IDENTITY: WorkspaceIdentity = {
  workspaceReferenceId: 'RS-OGN-001',
  businessName: 'Ogun Valley Agro-Processing Ltd.',
  sectorLabel: 'Cassava & Grain Processing SME',
  locationLabel: 'Abeokuta, Ogun State',
  workspaceStateLabel: 'Evidence-based workspace · Awaiting operational baseline',
};

export const DEFAULT_USER_PROFILE: UserProfileSummary = {
  fullName: 'Adebayo Ogunleye',
  roleTitle: 'Operations & Finance Lead',
  email: 'a.ogunleye@ogunvalleyfoods.example',
  initials: 'AO',
};

export const OPERATIONS_CONTEXT_PHOTO: EditorialPhotoAsset = {
  src: '/src/assets/images/operations_quality_review_1795982530505.jpg',
  alt: 'Food-processing operations supervisor reviewing drying and cold-storage monitoring gauges on a clipboard',
  caption:
    'Operational logs from drying, milling, and cold-storage stages form the evidence base behind Root Score indicators.',
  locationLabel: 'Food Processing Line & Telemetry',
};

export const FACILITY_PROFILE_PHOTO: EditorialPhotoAsset = {
  src: '/src/assets/images/sme_processing_facility_1795982530012.jpg',
  alt: 'Nigerian food-processing SME floor with stainless steel grain milling hoppers and palletised raw commodity sacks',
  caption:
    'Documented facility capacity, raw material intake, and storage infrastructure establish accurate operational baselines.',
  locationLabel: 'Primary Milling & Packaging Floor',
};

export const REPORTING_PERIOD_OPTIONS: ReportingPeriodOption[] = [
  {
    id: 'q4-2026',
    label: 'Q4 2026 (Current)',
    rangeLabel: '01 Oct 2026 – 31 Dec 2026',
    statusNote: 'Active reporting window · Awaiting operational logs',
  },
  {
    id: 'q3-2026',
    label: 'Q3 2026',
    rangeLabel: '01 Jul 2026 – 30 Sep 2026',
    statusNote: 'Closed period · No verified records linked',
  },
  {
    id: 'fy-2026-ytd',
    label: 'FY 2026 Year-to-Date',
    rangeLabel: '01 Jan 2026 – 29 Nov 2026',
    statusNote: 'Cumulative baseline window · Awaiting data ingestion',
  },
  {
    id: 'custom-pending',
    label: 'Custom Date Range',
    rangeLabel: 'User-defined reporting window',
    statusNote: 'Available once operational logs are connected',
  },
];

export const RESOURCE_INDICATOR_SLOTS: IndicatorSlot[] = [
  {
    id: 'material-yield',
    title: 'Material Yield & Avoidable Losses',
    scopeSummary:
      'Identify avoidable material losses by comparing finished output and by-products against raw intake.',
    unitLabel: '% yield · kg lost',
    requiredSource: 'Production batch intake and output logs',
    targetRoute: '/app/operations',
    status: 'awaiting_data',
  },
  {
    id: 'inventory-spoilage',
    title: 'Inventory Spoilage Exposure',
    scopeSummary:
      'Measure raw commodity and finished stock lost to moisture, heat, or storage delays.',
    unitLabel: '% spoiled · NGN value',
    requiredSource: 'Warehouse stock movement and spoilage records',
    targetRoute: '/app/inventory',
    status: 'awaiting_data',
  },
  {
    id: 'energy-intensity',
    title: 'Energy Consumption & Intensity',
    scopeSummary:
      'Track grid electricity, diesel generation, and thermal fuel per tonne of processed output.',
    unitLabel: 'kWh / tonne · L / tonne',
    requiredSource: 'Utility bills, generator logs, and fuel receipts',
    targetRoute: '/app/energy',
    status: 'awaiting_data',
  },
  {
    id: 'resource-opex',
    title: 'Resource-Related Operating Cost',
    scopeSummary:
      'Understand your resource performance in financial terms across waste, spoilage, and energy.',
    unitLabel: 'NGN / reporting period',
    requiredSource: 'Operations, inventory, and energy cost baselines',
    targetRoute: '/app/performance',
    status: 'not_connected',
  },
];

export interface CoreRecordAreaDefinition {
  id: 'stream-operations' | 'stream-inventory' | 'stream-energy' | 'stream-profile';
  streamName: string;
  ownerModule: string;
  route: string;
  defaultStatus: 'awaiting_data' | 'pending_setup';
  emptyCompletenessLabel: string;
  requirementNote: string;
}

export const CORE_RECORD_AREA_DEFINITIONS: CoreRecordAreaDefinition[] = [
  {
    id: 'stream-operations',
    streamName: 'Production & Material Balance',
    ownerModule: 'Operations',
    route: '/app/operations',
    defaultStatus: 'awaiting_data',
    emptyCompletenessLabel: 'No batch logs',
    requirementNote:
      'Requires defined material intake weights, added water/ingredients, and finished output logs.',
  },
  {
    id: 'stream-inventory',
    streamName: 'Inventory & Spoilage Ledger',
    ownerModule: 'Inventory & Spoilage',
    route: '/app/inventory',
    defaultStatus: 'awaiting_data',
    emptyCompletenessLabel: 'No stock or spoilage logs',
    requirementNote:
      'Requires raw stock receipts, storage locations, movements, and spoilage write-off records.',
  },
  {
    id: 'stream-energy',
    streamName: 'Power & Thermal Fuel Logs',
    ownerModule: 'Energy',
    route: '/app/energy',
    defaultStatus: 'awaiting_data',
    emptyCompletenessLabel: 'No utility or fuel logs',
    requirementNote:
      'Requires grid meter readings, diesel purchases, generator run logs, and dryer fuel records.',
  },
  {
    id: 'stream-profile',
    streamName: 'Facility & Financial Baseline',
    ownerModule: 'Business Profile',
    route: '/app/profile',
    defaultStatus: 'pending_setup',
    emptyCompletenessLabel: 'Preview baseline only',
    requirementNote:
      'Requires verified plant capacity, primary commodities, and unit cost baselines.',
  },
];

export const DATA_COVERAGE_STREAMS: DataCoverageStream[] =
  CORE_RECORD_AREA_DEFINITIONS.map((area) => ({
    id: area.id,
    streamName: area.streamName,
    ownerModule: area.ownerModule,
    route: area.route,
    status: area.defaultStatus,
    requirementNote: area.requirementNote,
  }));
