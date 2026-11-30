export type BusinessProfilePreviewPreset = 'populated' | 'minimal';

export interface AuthorisedRepresentative {
  id: string;
  fullName: string;
  roleTitle: string;
  email: string;
}

export interface BusinessProfileData {
  workspaceReferenceId: string;
  // Section B & C: Business Identity & Core Information
  businessName: string;
  tradingName: string;
  businessDescription: string;
  sectorLabel: string;
  businessType: string;
  yearEstablished: string;
  website: string;
  employeeRange: string;
  // Section D: Location & Contact Information
  country: string;
  state: string;
  city: string;
  businessAddress: string;
  businessEmail: string;
  businessPhone: string;
  // Section E: Operational Business Profile
  mainBusinessActivity: string;
  productsProcessed: string;
  operatingModel: string;
  operatingFacilities: string;
  productionActivities: string;
  operatingScheduleContext: string;
  // Section F: Business Contacts
  primaryContactName: string;
  primaryContactRole: string;
  primaryContactEmail: string;
  primaryContactPhone: string;
  authorisedRepresentatives: AuthorisedRepresentative[];
  // Preview metadata
  lastUpdatedNote: string;
}

export type BusinessProfileFieldErrors = Partial<
  Record<
    | 'businessName'
    | 'yearEstablished'
    | 'website'
    | 'businessEmail'
    | 'businessPhone'
    | 'primaryContactEmail'
    | 'primaryContactPhone'
    | 'authorisedRepresentatives',
    string
  >
>;

export type ProfileSectionId =
  | 'section-business-info'
  | 'section-location-contact'
  | 'section-operational'
  | 'section-contacts';

export interface ProfileCompletenessItem {
  id: string;
  label: string;
  sectionId: ProfileSectionId;
  sectionLabel: string;
  targetInputId: string;
  isSupplied: boolean;
  summaryText: string;
}

export interface ProfileCompletenessSummary {
  suppliedCount: number;
  totalCount: number;
  items: ProfileCompletenessItem[];
  missingItems: ProfileCompletenessItem[];
}
