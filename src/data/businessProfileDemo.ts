import type { BusinessProfileData } from '../types/businessProfile';

export const BUSINESS_CATEGORY_OPTIONS = [
  { value: '', label: 'Select business category' },
  { value: 'Manufacturing & Processing', label: 'Manufacturing & Processing' },
  { value: 'Food & Agro-Processing', label: 'Food & Agro-Processing' },
  { value: 'Cold-Chain & Storage', label: 'Cold-Chain & Storage' },
  { value: 'Packaging & Light Industry', label: 'Packaging & Light Industry' },
  { value: 'Distribution & Wholesale', label: 'Distribution & Wholesale' },
  { value: 'Other SME Operation', label: 'Other SME Operation' },
];

export const EMPLOYEE_RANGE_OPTIONS = [
  { value: '', label: 'Select employee range' },
  { value: '1–9 employees (Micro)', label: '1–9 employees (Micro)' },
  { value: '10–49 employees (Small)', label: '10–49 employees (Small)' },
  { value: '50–199 employees (Medium)', label: '50–199 employees (Medium)' },
  { value: '200+ employees', label: '200+ employees' },
];

export const OPERATING_MODEL_OPTIONS = [
  { value: '', label: 'Select operating model' },
  {
    value: 'Batch-based daytime & extended shifts',
    label: 'Batch-based daytime & extended shifts',
  },
  {
    value: 'Continuous multi-shift processing',
    label: 'Continuous multi-shift processing',
  },
  {
    value: 'Seasonal harvest processing',
    label: 'Seasonal harvest processing',
  },
  {
    value: 'Cold-chain aggregation & dispatch',
    label: 'Cold-chain aggregation & dispatch',
  },
  {
    value: 'Custom / mixed production schedule',
    label: 'Custom / mixed production schedule',
  },
];

export const OGUN_VALLEY_BUSINESS_PROFILE: BusinessProfileData = {
  workspaceReferenceId: 'RS-OGN-001',
  businessName: 'Ogun Valley Agro-Processing Ltd.',
  tradingName: 'Ogun Valley Foods',
  businessDescription:
    'Regional agro-processing SME converting locally sourced cassava roots, yellow maize, and plantain into packaged food-grade flours, garri, and dehydrated snacks for retail and commercial buyers.',
  sectorLabel: 'Cassava & Grain Processing SME',
  businessType: 'Food & Agro-Processing',
  yearEstablished: '2018',
  website: 'https://ogunvalleyfoods.example',
  employeeRange: '50–199 employees (Medium)',
  country: 'Nigeria',
  state: 'Ogun State',
  city: 'Abeokuta',
  businessAddress: 'Plot 14, Laderin Agro-Industrial Estate, Abeokuta',
  businessEmail: 'operations@ogunvalleyfoods.example',
  businessPhone: '+234 803 555 0148',
  mainBusinessActivity:
    'Raw crop intake grading, mechanical peeling, wet milling, flash/rotary drying, dry milling, and bulk sack packaging.',
  productsProcessed:
    'High-Quality Cassava Flour (HQCF), Roasted White Garri, Yellow Maize Grits, Dehydrated Plantain Chips',
  operatingModel: 'Batch-based daytime & extended shifts',
  operatingFacilities:
    'Main Processing Floor (Lines 1 & 2), Raw Intake Yard, Cold Room Storage, Dry Goods Warehouse, Dispatch Bay',
  productionActivities:
    'Raw tuber washing and dewatering, flash drying, hammer milling, sieving, thermal roasting, and sealed packaging.',
  operatingScheduleContext:
    'Operates 6 days per week (Monday–Saturday), 06:30–18:30 primary shift with seasonal evening drying runs during peak harvest months (Oct–Jan). Relies on IBEDC grid supply supplemented by two diesel generators.',
  primaryContactName: 'Adebayo Ogunleye',
  primaryContactRole: 'Operations & Finance Lead',
  primaryContactEmail: 'a.ogunleye@ogunvalleyfoods.example',
  primaryContactPhone: '+234 803 555 0192',
  authorisedRepresentatives: [
    {
      id: 'rep-1',
      fullName: 'Funke Adeyemi',
      roleTitle: 'Plant Production Supervisor',
      email: 'f.adeyemi@ogunvalleyfoods.example',
    },
    {
      id: 'rep-2',
      fullName: 'Chidi Nwosu',
      roleTitle: 'Warehouse & Inventory Lead',
      email: 'c.nwosu@ogunvalleyfoods.example',
    },
  ],
  lastUpdatedNote: 'Workspace preview defaults · Saved in browser session only',
};

export const EMPTY_BUSINESS_PROFILE: BusinessProfileData = {
  workspaceReferenceId: 'RS-NEW-001',
  businessName: 'Starter SME Workspace',
  tradingName: '',
  businessDescription: '',
  sectorLabel: '',
  businessType: '',
  yearEstablished: '',
  website: '',
  employeeRange: '',
  country: '',
  state: '',
  city: '',
  businessAddress: '',
  businessEmail: '',
  businessPhone: '',
  mainBusinessActivity: '',
  productsProcessed: '',
  operatingModel: '',
  operatingFacilities: '',
  productionActivities: '',
  operatingScheduleContext: '',
  primaryContactName: '',
  primaryContactRole: '',
  primaryContactEmail: '',
  primaryContactPhone: '',
  authorisedRepresentatives: [],
  lastUpdatedNote: 'Minimal starting profile · Optional details not yet entered',
};
