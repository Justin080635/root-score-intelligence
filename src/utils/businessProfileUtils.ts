import type {
  AuthorisedRepresentative,
  BusinessProfileData,
  BusinessProfileFieldErrors,
  ProfileCompletenessItem,
  ProfileCompletenessSummary,
} from '../types/businessProfile';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+]?[\d\s().-]{7,20}$/;

function clean(value: string): string {
  return value.trim();
}

export function getBusinessInitials(businessName: string): string {
  const words = clean(businessName)
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) {
    return 'BP';
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function formatOperatingLocation(
  city: string,
  state: string,
  country: string,
): string {
  return [clean(city), clean(state), clean(country)].filter(Boolean).join(', ');
}

export function formatHeaderLocation(city: string, state: string): string {
  return [clean(city), clean(state)].filter(Boolean).join(', ');
}

export function isValidWebsiteInput(value: string): boolean {
  const trimmed = clean(value);
  if (!trimmed) {
    return true;
  }
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return parsed.hostname.includes('.') && parsed.hostname.length >= 4;
  } catch {
    return false;
  }
}

export function normalizeWebsiteDisplayUrl(value: string): string | null {
  const trimmed = clean(value);
  if (!trimmed || !isValidWebsiteInput(trimmed)) {
    return null;
  }
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function validateBusinessProfile(
  draft: BusinessProfileData,
  currentYear = new Date().getFullYear(),
): BusinessProfileFieldErrors {
  const errors: BusinessProfileFieldErrors = {};

  if (!clean(draft.businessName)) {
    errors.businessName = 'Enter your registered or primary business name.';
  }

  const yearStr = clean(draft.yearEstablished);
  if (yearStr) {
    if (!/^\d{4}$/.test(yearStr)) {
      errors.yearEstablished = 'Enter a 4-digit year (for example, 2018).';
    } else {
      const yearNum = Number(yearStr);
      if (yearNum < 1900 || yearNum > currentYear) {
        errors.yearEstablished = `Year established must be between 1900 and ${currentYear}.`;
      }
    }
  }

  if (clean(draft.website) && !isValidWebsiteInput(draft.website)) {
    errors.website =
      'Enter a valid website address (for example, https://ogunvalleyfoods.example).';
  }

  if (clean(draft.businessEmail) && !EMAIL_PATTERN.test(clean(draft.businessEmail))) {
    errors.businessEmail =
      'Enter a valid business email address (for example, hello@company.com).';
  }

  if (clean(draft.businessPhone) && !PHONE_PATTERN.test(clean(draft.businessPhone))) {
    errors.businessPhone =
      'Enter a valid phone number using digits, spaces, +, or dashes.';
  }

  if (
    clean(draft.primaryContactEmail) &&
    !EMAIL_PATTERN.test(clean(draft.primaryContactEmail))
  ) {
    errors.primaryContactEmail =
      'Enter a valid email address for the primary contact.';
  }

  if (
    clean(draft.primaryContactPhone) &&
    !PHONE_PATTERN.test(clean(draft.primaryContactPhone))
  ) {
    errors.primaryContactPhone =
      'Enter a valid phone number for the primary contact.';
  }

  const invalidRep = draft.authorisedRepresentatives.find((rep) => {
    const hasAnyInput =
      clean(rep.fullName) || clean(rep.roleTitle) || clean(rep.email);
    if (!hasAnyInput) {
      return false;
    }
    if (!clean(rep.fullName)) {
      return true;
    }
    if (clean(rep.email) && !EMAIL_PATTERN.test(clean(rep.email))) {
      return true;
    }
    return false;
  });

  if (invalidRep) {
    errors.authorisedRepresentatives =
      'Each added representative needs a full name and, if provided, a valid email address.';
  }

  return errors;
}

export function sanitizeAuthorisedRepresentatives(
  reps: AuthorisedRepresentative[],
): AuthorisedRepresentative[] {
  return reps
    .map((rep) => ({
      ...rep,
      fullName: clean(rep.fullName),
      roleTitle: clean(rep.roleTitle),
      email: clean(rep.email),
    }))
    .filter((rep) => rep.fullName || rep.roleTitle || rep.email);
}

export function sanitizeBusinessProfile(
  draft: BusinessProfileData,
): BusinessProfileData {
  return {
    ...draft,
    businessName: clean(draft.businessName),
    tradingName: clean(draft.tradingName),
    businessDescription: clean(draft.businessDescription),
    sectorLabel: clean(draft.sectorLabel),
    businessType: clean(draft.businessType),
    yearEstablished: clean(draft.yearEstablished),
    website: clean(draft.website),
    employeeRange: clean(draft.employeeRange),
    country: clean(draft.country),
    state: clean(draft.state),
    city: clean(draft.city),
    businessAddress: clean(draft.businessAddress),
    businessEmail: clean(draft.businessEmail),
    businessPhone: clean(draft.businessPhone),
    mainBusinessActivity: clean(draft.mainBusinessActivity),
    productsProcessed: clean(draft.productsProcessed),
    operatingModel: clean(draft.operatingModel),
    operatingFacilities: clean(draft.operatingFacilities),
    productionActivities: clean(draft.productionActivities),
    operatingScheduleContext: clean(draft.operatingScheduleContext),
    primaryContactName: clean(draft.primaryContactName),
    primaryContactRole: clean(draft.primaryContactRole),
    primaryContactEmail: clean(draft.primaryContactEmail),
    primaryContactPhone: clean(draft.primaryContactPhone),
    authorisedRepresentatives: sanitizeAuthorisedRepresentatives(
      draft.authorisedRepresentatives,
    ),
  };
}

export function hasUnsavedProfileChanges(
  saved: BusinessProfileData,
  draft: BusinessProfileData,
): boolean {
  const a = sanitizeBusinessProfile(saved);
  const b = sanitizeBusinessProfile(draft);

  return (
    a.businessName !== b.businessName ||
    a.tradingName !== b.tradingName ||
    a.businessDescription !== b.businessDescription ||
    a.sectorLabel !== b.sectorLabel ||
    a.businessType !== b.businessType ||
    a.yearEstablished !== b.yearEstablished ||
    a.website !== b.website ||
    a.employeeRange !== b.employeeRange ||
    a.country !== b.country ||
    a.state !== b.state ||
    a.city !== b.city ||
    a.businessAddress !== b.businessAddress ||
    a.businessEmail !== b.businessEmail ||
    a.businessPhone !== b.businessPhone ||
    a.mainBusinessActivity !== b.mainBusinessActivity ||
    a.productsProcessed !== b.productsProcessed ||
    a.operatingModel !== b.operatingModel ||
    a.operatingFacilities !== b.operatingFacilities ||
    a.productionActivities !== b.productionActivities ||
    a.operatingScheduleContext !== b.operatingScheduleContext ||
    a.primaryContactName !== b.primaryContactName ||
    a.primaryContactRole !== b.primaryContactRole ||
    a.primaryContactEmail !== b.primaryContactEmail ||
    a.primaryContactPhone !== b.primaryContactPhone ||
    JSON.stringify(a.authorisedRepresentatives) !==
      JSON.stringify(b.authorisedRepresentatives)
  );
}

export function evaluateProfileCompleteness(
  profile: BusinessProfileData,
): ProfileCompletenessSummary {
  const items: ProfileCompletenessItem[] = [
    {
      id: 'business-name',
      label: 'Business name & overview',
      sectionId: 'section-business-info',
      sectionLabel: 'Business Information',
      targetInputId: 'profile-business-name',
      isSupplied: Boolean(clean(profile.businessName) && clean(profile.businessDescription)),
      summaryText: clean(profile.businessName)
        ? clean(profile.businessDescription)
          ? 'Business name and description recorded'
          : 'Business name set; description missing'
        : 'Business name and summary missing',
    },
    {
      id: 'sector-classification',
      label: 'Industry & business category',
      sectionId: 'section-business-info',
      sectionLabel: 'Business Information',
      targetInputId: 'profile-sector-label',
      isSupplied: Boolean(clean(profile.sectorLabel) && clean(profile.businessType)),
      summaryText: clean(profile.sectorLabel)
        ? clean(profile.businessType)
          ? `${clean(profile.sectorLabel)} · ${clean(profile.businessType)}`
          : 'Industry set; business category missing'
        : 'Industry and category not provided',
    },
    {
      id: 'location-address',
      label: 'Operating location & street address',
      sectionId: 'section-location-contact',
      sectionLabel: 'Location & Contact Information',
      targetInputId: 'profile-country',
      isSupplied: Boolean(
        clean(profile.country) &&
          clean(profile.state) &&
          clean(profile.city) &&
          clean(profile.businessAddress),
      ),
      summaryText:
        formatOperatingLocation(profile.city, profile.state, profile.country) &&
        clean(profile.businessAddress)
          ? formatOperatingLocation(profile.city, profile.state, profile.country)
          : 'Country, state, city, or street address incomplete',
    },
    {
      id: 'general-contact',
      label: 'Business email or phone',
      sectionId: 'section-location-contact',
      sectionLabel: 'Location & Contact Information',
      targetInputId: 'profile-business-email',
      isSupplied: Boolean(clean(profile.businessEmail) || clean(profile.businessPhone)),
      summaryText:
        clean(profile.businessEmail) || clean(profile.businessPhone)
          ? [clean(profile.businessEmail), clean(profile.businessPhone)]
              .filter(Boolean)
              .join(' · ')
          : 'No general business contact channel recorded',
    },
    {
      id: 'main-activity-products',
      label: 'Main activity & products processed',
      sectionId: 'section-operational',
      sectionLabel: 'Operational Business Profile',
      targetInputId: 'profile-main-activity',
      isSupplied: Boolean(
        clean(profile.mainBusinessActivity) && clean(profile.productsProcessed),
      ),
      summaryText:
        clean(profile.mainBusinessActivity) && clean(profile.productsProcessed)
          ? 'Core activity and processed products described'
          : 'Add main activity and core products',
    },
    {
      id: 'facilities-schedule',
      label: 'Operating facilities & shift context',
      sectionId: 'section-operational',
      sectionLabel: 'Operational Business Profile',
      targetInputId: 'profile-operating-facilities',
      isSupplied: Boolean(
        clean(profile.operatingFacilities) &&
          clean(profile.operatingScheduleContext),
      ),
      summaryText:
        clean(profile.operatingFacilities) &&
        clean(profile.operatingScheduleContext)
          ? 'Facilities and operating hours noted'
          : 'Add facility zones and operating schedule',
    },
    {
      id: 'primary-contact',
      label: 'Primary business contact',
      sectionId: 'section-contacts',
      sectionLabel: 'Business Contacts',
      targetInputId: 'profile-primary-contact-name',
      isSupplied: Boolean(
        clean(profile.primaryContactName) &&
          (clean(profile.primaryContactEmail) ||
            clean(profile.primaryContactPhone)),
      ),
      summaryText: clean(profile.primaryContactName)
        ? `${clean(profile.primaryContactName)}${
            clean(profile.primaryContactRole)
              ? ` · ${clean(profile.primaryContactRole)}`
              : ''
          }`
        : 'Assign a primary business contact',
    },
  ];

  const suppliedCount = items.filter((item) => item.isSupplied).length;
  const missingItems = items.filter((item) => !item.isSupplied);

  return {
    suppliedCount,
    totalCount: items.length,
    items,
    missingItems,
  };
}
