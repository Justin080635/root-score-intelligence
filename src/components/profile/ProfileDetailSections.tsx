import { Building2, Factory, Globe, Mail, MapPin, Phone, Plus, Trash2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BUSINESS_CATEGORY_OPTIONS,
  EMPLOYEE_RANGE_OPTIONS,
  OPERATING_MODEL_OPTIONS,
} from '../../data/businessProfileDemo';
import type {
  AuthorisedRepresentative,
  BusinessProfileData,
  BusinessProfileFieldErrors,
} from '../../types/businessProfile';
import { normalizeWebsiteDisplayUrl } from '../../utils/businessProfileUtils';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';
import {
  FormField,
  SelectInput,
  TextareaInput,
  TextInput,
} from '../ui/FormElements';

interface ProfileDetailSectionsProps {
  profile: BusinessProfileData;
  draft: BusinessProfileData;
  errors: BusinessProfileFieldErrors;
  isEditing: boolean;
  onStartEdit: (focusId?: string) => void;
  onChangeField: <K extends keyof BusinessProfileData>(
    key: K,
    value: BusinessProfileData[K],
  ) => void;
}

interface DetailFieldProps {
  label: string;
  value: string;
  mono?: boolean;
  href?: string | null;
  fullWidth?: boolean;
}

function DetailField({
  label,
  value,
  mono = false,
  href,
  fullWidth = false,
}: DetailFieldProps) {
  const trimmed = value.trim();
  const isMissing = trimmed.length === 0;

  return (
    <div className={fullWidth ? 'min-w-0 sm:col-span-2' : 'min-w-0 flex-1'}>
      <dt className="text-xs font-semibold text-[#4A5851]">
        {label}
      </dt>
      <dd
        className={`mt-1 text-sm leading-relaxed break-words ${
          isMissing ? 'text-[#65736C] italic' : 'font-medium text-[#202B27]'
        } ${mono && !isMissing ? 'font-[family-name:var(--font-mono)] text-[13px] tabular-nums break-all' : ''}`}
      >
        {isMissing ? (
          'Not provided'
        ) : href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all font-medium text-[#174B3A] underline decoration-[#347C65]/50 underline-offset-2 hover:text-[#347C65]"
          >
            {trimmed}
          </a>
        ) : (
          trimmed
        )}
      </dd>
    </div>
  );
}

interface SectionHeaderProps {
  icon: typeof Building2;
  title: string;
  description: string;
  action?: React.ReactNode;
}

function SectionHeader({ icon: Icon, title, description, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#DDE3DD]/85 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C5D5CA] bg-[#E9EFE8]/85 text-[#174B3A]">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-[17px] font-semibold tracking-tight text-[#174B3A]">
            {title}
          </h2>
          <p className="mt-0.5 text-[13px] leading-relaxed text-[#4A5851]">
            {description}
          </p>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function ProfileDetailSections({
  profile,
  draft,
  errors,
  isEditing,
  onStartEdit,
  onChangeField,
}: ProfileDetailSectionsProps) {
  const activeWebsiteHref = normalizeWebsiteDisplayUrl(profile.website);

  const handleAddRepresentative = () => {
    const nextRep: AuthorisedRepresentative = {
      id: `rep-${Date.now()}`,
      fullName: '',
      roleTitle: '',
      email: '',
    };
    onChangeField('authorisedRepresentatives', [
      ...draft.authorisedRepresentatives,
      nextRep,
    ]);
  };

  const handleUpdateRepresentative = (
    index: number,
    key: keyof AuthorisedRepresentative,
    value: string,
  ) => {
    const updated = draft.authorisedRepresentatives.map((rep, idx) =>
      idx === index ? { ...rep, [key]: value } : rep,
    );
    onChangeField('authorisedRepresentatives', updated);
  };

  const handleRemoveRepresentative = (index: number) => {
    const updated = draft.authorisedRepresentatives.filter(
      (_, idx) => idx !== index,
    );
    onChangeField('authorisedRepresentatives', updated);
  };

  const editButton = (focusId: string) =>
    !isEditing ? (
      <Button
        variant="secondary"
        size="sm"
        onClick={() => onStartEdit(focusId)}
      >
        Edit section
      </Button>
    ) : null;

  return (
    <div className="space-y-6">
      {/* 1. Business Information */}
      <Card as="section" tone="default" radius="feature" className="scroll-mt-24 overflow-hidden">
        <div id="section-business-info">
          <SectionHeader
            icon={Building2}
            title="Business Information"
            description="Core legal, trading, and classification details used to identify your organisation."
            action={editButton('profile-business-name')}
          />
          <CardContent>
            {isEditing ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  id="profile-business-name"
                  label="Business Name *"
                  hint="Registered or primary legal name for this workspace."
                  error={errors.businessName}
                >
                  <TextInput
                    id="profile-business-name"
                    value={draft.businessName}
                    onChange={(e) => onChangeField('businessName', e.target.value)}
                    placeholder="e.g. Ogun Valley Agro-Processing Ltd."
                    aria-invalid={Boolean(errors.businessName)}
                    required
                  />
                </FormField>

                <FormField
                  id="profile-trading-name"
                  label="Trading Name (Optional)"
                  hint="Public or commercial brand name if different."
                >
                  <TextInput
                    id="profile-trading-name"
                    value={draft.tradingName}
                    onChange={(e) => onChangeField('tradingName', e.target.value)}
                    placeholder="e.g. Ogun Valley Foods"
                  />
                </FormField>

                <FormField
                  id="profile-sector-label"
                  label="Industry / Sector"
                  hint="Primary sub-sector shown in workspace context."
                >
                  <TextInput
                    id="profile-sector-label"
                    value={draft.sectorLabel}
                    onChange={(e) => onChangeField('sectorLabel', e.target.value)}
                    placeholder="e.g. Cassava & Grain Processing SME"
                  />
                </FormField>

                <FormField
                  id="profile-business-type"
                  label="Business Category"
                >
                  <SelectInput
                    id="profile-business-type"
                    value={draft.businessType}
                    onChange={(e) => onChangeField('businessType', e.target.value)}
                    options={BUSINESS_CATEGORY_OPTIONS}
                  />
                </FormField>

                <FormField
                  id="profile-year-established"
                  label="Year Established (Optional)"
                  error={errors.yearEstablished}
                >
                  <TextInput
                    id="profile-year-established"
                    inputMode="numeric"
                    maxLength={4}
                    value={draft.yearEstablished}
                    onChange={(e) =>
                      onChangeField('yearEstablished', e.target.value)
                    }
                    placeholder="e.g. 2018"
                    aria-invalid={Boolean(errors.yearEstablished)}
                  />
                </FormField>

                <FormField
                  id="profile-employee-range"
                  label="Business Size / Employees (Optional)"
                >
                  <SelectInput
                    id="profile-employee-range"
                    value={draft.employeeRange}
                    onChange={(e) =>
                      onChangeField('employeeRange', e.target.value)
                    }
                    options={EMPLOYEE_RANGE_OPTIONS}
                  />
                </FormField>

                <FormField
                  id="profile-business-description"
                  label="Business Description"
                  hint="Briefly describe what your company produces, handles, or distributes."
                  className="sm:col-span-2"
                >
                  <TextareaInput
                    id="profile-business-description"
                    rows={3}
                    value={draft.businessDescription}
                    onChange={(e) =>
                      onChangeField('businessDescription', e.target.value)
                    }
                    placeholder="Summarise your business focus, primary products, and customer markets..."
                  />
                </FormField>
              </div>
            ) : (
              <dl className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <DetailField label="Business Name" value={profile.businessName} />
                <DetailField label="Trading Name" value={profile.tradingName} />
                <DetailField label="Industry / Sector" value={profile.sectorLabel} />
                <DetailField label="Business Category" value={profile.businessType} />
                <DetailField
                  label="Year Established"
                  value={profile.yearEstablished}
                  mono
                />
                <DetailField
                  label="Business Size / Employees"
                  value={profile.employeeRange}
                />
                <DetailField
                  label="Business Description"
                  value={profile.businessDescription}
                  fullWidth
                />
              </dl>
            )}
          </CardContent>
        </div>
      </Card>

      {/* 2. Separate Location & Contact Information */}
      <div
        id="section-location-contact"
        className="grid grid-cols-1 gap-6 scroll-mt-24 md:grid-cols-2"
      >
        <Card as="section" tone="warm" radius="feature" className="overflow-hidden">
          <SectionHeader
            icon={MapPin}
            title="Operating Location"
            description="Registered plant country, region, and street address."
            action={editButton('profile-country')}
          />
          <CardContent>
            {isEditing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField id="profile-country" label="Country">
                    <TextInput
                      id="profile-country"
                      value={draft.country}
                      onChange={(e) => onChangeField('country', e.target.value)}
                      placeholder="e.g. Nigeria"
                    />
                  </FormField>

                  <FormField id="profile-state" label="State / Region">
                    <TextInput
                      id="profile-state"
                      value={draft.state}
                      onChange={(e) => onChangeField('state', e.target.value)}
                      placeholder="e.g. Ogun State"
                    />
                  </FormField>
                </div>

                <FormField id="profile-city" label="City / Town">
                  <TextInput
                    id="profile-city"
                    value={draft.city}
                    onChange={(e) => onChangeField('city', e.target.value)}
                    placeholder="e.g. Abeokuta"
                  />
                </FormField>

                <FormField
                  id="profile-business-address"
                  label="Business Address"
                  hint="Street or industrial site address of your main facility."
                >
                  <TextInput
                    id="profile-business-address"
                    value={draft.businessAddress}
                    onChange={(e) =>
                      onChangeField('businessAddress', e.target.value)
                    }
                    placeholder="Plot, street, or industrial estate address"
                  />
                </FormField>
              </div>
            ) : (
              <dl className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
                <DetailField label="Country" value={profile.country} />
                <DetailField label="State / Region" value={profile.state} />
                <DetailField label="City / Town" value={profile.city} fullWidth />
                <DetailField
                  label="Facility Address"
                  value={profile.businessAddress}
                  fullWidth
                />
              </dl>
            )}
          </CardContent>
        </Card>

        <Card as="section" tone="warm" radius="feature" className="overflow-hidden">
          <SectionHeader
            icon={Globe}
            title="Contact Channels"
            description="Official organisation phone, email, and public website."
            action={editButton('profile-business-phone')}
          />
          <CardContent>
            {isEditing ? (
              <div className="space-y-4">
                <FormField
                  id="profile-business-phone"
                  label="Business Phone Number"
                  error={errors.businessPhone}
                >
                  <TextInput
                    id="profile-business-phone"
                    type="tel"
                    value={draft.businessPhone}
                    onChange={(e) =>
                      onChangeField('businessPhone', e.target.value)
                    }
                    placeholder="e.g. +234 803 555 0148"
                    aria-invalid={Boolean(errors.businessPhone)}
                  />
                </FormField>

                <FormField
                  id="profile-business-email"
                  label="Business Email"
                  error={errors.businessEmail}
                >
                  <TextInput
                    id="profile-business-email"
                    type="email"
                    value={draft.businessEmail}
                    onChange={(e) =>
                      onChangeField('businessEmail', e.target.value)
                    }
                    placeholder="e.g. operations@company.com"
                    aria-invalid={Boolean(errors.businessEmail)}
                  />
                </FormField>

                <FormField
                  id="profile-website"
                  label="Website (Optional)"
                  error={errors.website}
                >
                  <TextInput
                    id="profile-website"
                    type="url"
                    value={draft.website}
                    onChange={(e) => onChangeField('website', e.target.value)}
                    placeholder="https://example.com"
                    aria-invalid={Boolean(errors.website)}
                  />
                </FormField>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#DDE3DD]/85 bg-white/85 p-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]" aria-hidden="true" />
                  <DetailField
                    label="Business Phone"
                    value={profile.businessPhone}
                    mono
                  />
                </div>
                <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#DDE3DD]/85 bg-white/85 p-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]" aria-hidden="true" />
                  <DetailField
                    label="Business Email"
                    value={profile.businessEmail}
                    mono
                  />
                </div>
                <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#DDE3DD]/85 bg-white/85 p-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]" aria-hidden="true" />
                  <DetailField
                    label="Website"
                    value={profile.website}
                    href={activeWebsiteHref}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 3. Operational Profile */}
      <Card as="section" tone="default" radius="feature" className="scroll-mt-24 overflow-hidden">
        <div id="section-operational">
          <SectionHeader
            icon={Factory}
            title="Operational Profile"
            description="What your facility produces, where work happens, and shift/power schedules used to interpret indicators."
            action={editButton('profile-main-activity')}
          />
          <CardContent className="space-y-5">
            {isEditing ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  id="profile-main-activity"
                  label="Main Business Activity"
                  hint="Describe your primary day-to-day operational work in plain terms."
                  className="sm:col-span-2"
                >
                  <TextareaInput
                    id="profile-main-activity"
                    rows={2}
                    value={draft.mainBusinessActivity}
                    onChange={(e) =>
                      onChangeField('mainBusinessActivity', e.target.value)
                    }
                    placeholder="e.g. Raw crop intake grading, mechanical peeling, drying, milling, and packaging."
                  />
                </FormField>

                <FormField
                  id="profile-products-processed"
                  label="Products Manufactured or Processed"
                  hint="List your main finished products or product lines."
                  className="sm:col-span-2"
                >
                  <TextareaInput
                    id="profile-products-processed"
                    rows={2}
                    value={draft.productsProcessed}
                    onChange={(e) =>
                      onChangeField('productsProcessed', e.target.value)
                    }
                    placeholder="e.g. High-Quality Cassava Flour, Roasted White Garri, Yellow Maize Grits"
                  />
                </FormField>

                <FormField
                  id="profile-operating-model"
                  label="Production or Operating Model"
                  className="sm:col-span-2"
                >
                  <SelectInput
                    id="profile-operating-model"
                    value={draft.operatingModel}
                    onChange={(e) =>
                      onChangeField('operatingModel', e.target.value)
                    }
                    options={OPERATING_MODEL_OPTIONS}
                  />
                </FormField>

                <FormField
                  id="profile-operating-facilities"
                  label="Operating Facilities & Locations"
                  hint="Work areas, warehouses, cold rooms, or sites covered by this workspace."
                  className="sm:col-span-2"
                >
                  <TextareaInput
                    id="profile-operating-facilities"
                    rows={2}
                    value={draft.operatingFacilities}
                    onChange={(e) =>
                      onChangeField('operatingFacilities', e.target.value)
                    }
                    placeholder="e.g. Main Milling Floor, Raw Intake Yard, Cold Room, Dry Warehouse"
                  />
                </FormField>

                <FormField
                  id="profile-production-activities"
                  label="Core Production Activities"
                  hint="Key stages that consume raw materials, power, or fuel."
                  className="sm:col-span-2"
                >
                  <TextareaInput
                    id="profile-production-activities"
                    rows={2}
                    value={draft.productionActivities}
                    onChange={(e) =>
                      onChangeField('productionActivities', e.target.value)
                    }
                    placeholder="e.g. Washing, dewatering, flash drying, milling, roasting, packaging"
                  />
                </FormField>

                <FormField
                  id="profile-operating-schedule"
                  label="Shift & Operating Context"
                  hint="Typical operating days, shift hours, seasonality, or backup power reliance."
                  className="sm:col-span-2"
                >
                  <TextareaInput
                    id="profile-operating-schedule"
                    rows={3}
                    value={draft.operatingScheduleContext}
                    onChange={(e) =>
                      onChangeField('operatingScheduleContext', e.target.value)
                    }
                    placeholder="e.g. 6 days/week daytime shift with seasonal evening drying and diesel generator backup."
                  />
                </FormField>
              </div>
            ) : (
              <dl className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <DetailField
                  label="Main Business Activity"
                  value={profile.mainBusinessActivity}
                  fullWidth
                />
                <DetailField
                  label="Products Manufactured or Processed"
                  value={profile.productsProcessed}
                  fullWidth
                />
                <DetailField
                  label="Production or Operating Model"
                  value={profile.operatingModel}
                  fullWidth
                />
                <DetailField
                  label="Operating Facilities & Locations"
                  value={profile.operatingFacilities}
                  fullWidth
                />
                <DetailField
                  label="Core Production Activities"
                  value={profile.productionActivities}
                  fullWidth
                />
                <DetailField
                  label="Shift & Operating Context"
                  value={profile.operatingScheduleContext}
                  fullWidth
                />
              </dl>
            )}

            <p className="border-t border-[#DDE3DD] pt-3.5 text-xs leading-relaxed text-[#4A5851]">
              Daily batch weights, warehouse movements, and energy records live in{' '}
              <Link
                to="/app/operations"
                className="font-semibold text-[#174B3A] underline decoration-[#347C65]/40 underline-offset-2 hover:text-[#347C65]"
              >
                Operations
              </Link>
              ,{' '}
              <Link
                to="/app/inventory"
                className="font-semibold text-[#174B3A] underline decoration-[#347C65]/40 underline-offset-2 hover:text-[#347C65]"
              >
                Inventory &amp; Spoilage
              </Link>
              , and{' '}
              <Link
                to="/app/energy"
                className="font-semibold text-[#174B3A] underline decoration-[#347C65]/40 underline-offset-2 hover:text-[#347C65]"
              >
                Energy
              </Link>
              .
            </p>
          </CardContent>
        </div>
      </Card>

      {/* 4. Business Contacts & Authorised Representatives */}
      <Card as="section" tone="default" radius="feature" className="scroll-mt-24 overflow-hidden">
        <div id="section-contacts">
          <SectionHeader
            icon={Users}
            title="Leadership & Authorised Representatives"
            description="Primary organisation contacts for operational reviews and business inquiries."
            action={editButton('profile-primary-contact-name')}
          />
          <CardContent className="space-y-6">
            {isEditing ? (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    id="profile-primary-contact-name"
                    label="Primary Business Contact"
                  >
                    <TextInput
                      id="profile-primary-contact-name"
                      value={draft.primaryContactName}
                      onChange={(e) =>
                        onChangeField('primaryContactName', e.target.value)
                      }
                      placeholder="Full name"
                    />
                  </FormField>

                  <FormField
                    id="profile-primary-contact-role"
                    label="Contact Person's Role"
                  >
                    <TextInput
                      id="profile-primary-contact-role"
                      value={draft.primaryContactRole}
                      onChange={(e) =>
                        onChangeField('primaryContactRole', e.target.value)
                      }
                      placeholder="e.g. Operations & Finance Lead"
                    />
                  </FormField>

                  <FormField
                    id="profile-primary-contact-email"
                    label="Contact Business Email"
                    error={errors.primaryContactEmail}
                  >
                    <TextInput
                      id="profile-primary-contact-email"
                      type="email"
                      value={draft.primaryContactEmail}
                      onChange={(e) =>
                        onChangeField('primaryContactEmail', e.target.value)
                      }
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.primaryContactEmail)}
                    />
                  </FormField>

                  <FormField
                    id="profile-primary-contact-phone"
                    label="Contact Business Phone"
                    error={errors.primaryContactPhone}
                  >
                    <TextInput
                      id="profile-primary-contact-phone"
                      type="tel"
                      value={draft.primaryContactPhone}
                      onChange={(e) =>
                        onChangeField('primaryContactPhone', e.target.value)
                      }
                      placeholder="+234 ..."
                      aria-invalid={Boolean(errors.primaryContactPhone)}
                    />
                  </FormField>
                </div>

                <div className="space-y-3 border-t border-[#DDE3DD] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-[#202B27]">
                        Authorised Representatives
                      </h3>
                      <p className="text-xs text-[#65736C]">
                        Additional business contacts responsible for operations or site records.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddRepresentative}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE3DD] bg-white px-3 py-1.5 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add Representative</span>
                    </button>
                  </div>

                  {errors.authorisedRepresentatives ? (
                    <p role="alert" className="text-xs font-medium text-[#8F3824]">
                      {errors.authorisedRepresentatives}
                    </p>
                  ) : null}

                  {draft.authorisedRepresentatives.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-[#DDE3DD] bg-[#F7F6F0] px-4 py-3 text-xs text-[#65736C]">
                      No additional authorised representatives listed. Click Add
                      Representative if you want to record secondary business
                      contacts.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {draft.authorisedRepresentatives.map((rep, index) => (
                        <div
                          key={rep.id}
                          className="grid grid-cols-1 gap-3 rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-3.5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-end"
                        >
                          <FormField id={`rep-name-${rep.id}`} label="Full Name">
                            <TextInput
                              id={`rep-name-${rep.id}`}
                              value={rep.fullName}
                              onChange={(e) =>
                                handleUpdateRepresentative(
                                  index,
                                  'fullName',
                                  e.target.value,
                                )
                              }
                              placeholder="Representative name"
                            />
                          </FormField>
                          <FormField id={`rep-role-${rep.id}`} label="Business Role">
                            <TextInput
                              id={`rep-role-${rep.id}`}
                              value={rep.roleTitle}
                              onChange={(e) =>
                                handleUpdateRepresentative(
                                  index,
                                  'roleTitle',
                                  e.target.value,
                                )
                              }
                              placeholder="e.g. Plant Supervisor"
                            />
                          </FormField>
                          <FormField id={`rep-email-${rep.id}`} label="Business Email">
                            <TextInput
                              id={`rep-email-${rep.id}`}
                              type="email"
                              value={rep.email}
                              onChange={(e) =>
                                handleUpdateRepresentative(
                                  index,
                                  'email',
                                  e.target.value,
                                )
                              }
                              placeholder="name@company.com"
                            />
                          </FormField>
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => handleRemoveRepresentative(index)}
                              aria-label={`Remove representative ${rep.fullName || index + 1}`}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDE3DD] bg-white text-[#65736C] transition-colors hover:border-[#C96C55] hover:text-[#8F3824]"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                  <DetailField
                    label="Primary Business Contact"
                    value={profile.primaryContactName}
                  />
                  <DetailField
                    label="Contact Person's Role"
                    value={profile.primaryContactRole}
                  />
                  <DetailField
                    label="Contact Business Email"
                    value={profile.primaryContactEmail}
                    mono
                  />
                  <DetailField
                    label="Contact Business Phone"
                    value={profile.primaryContactPhone}
                    mono
                  />
                </dl>

                <div className="border-t border-[#DDE3DD] pt-4">
                  <h3 className="text-xs font-semibold tracking-wide text-[#4A5851]">
                    Authorised Representatives
                  </h3>
                  {profile.authorisedRepresentatives.length === 0 ? (
                    <p className="mt-2 text-sm text-[#65736C] italic">
                      No additional authorised representatives listed.
                    </p>
                  ) : (
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {profile.authorisedRepresentatives.map((rep) => (
                        <div
                          key={rep.id}
                          className="rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/65 p-3.5"
                        >
                          <p className="text-sm font-semibold text-[#174B3A]">
                            {rep.fullName}
                          </p>
                          <p className="text-xs text-[#4A5851]">
                            {rep.roleTitle || 'Role not specified'}
                          </p>
                          <p className="mt-1.5 break-all font-[family-name:var(--font-mono)] text-xs text-[#202B27]">
                            {rep.email || 'Not provided'}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </CardContent>
        </div>
      </Card>
    </div>
  );
}
