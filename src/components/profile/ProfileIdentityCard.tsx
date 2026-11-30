import { Check, Pencil, RotateCcw, X } from 'lucide-react';
import facilityPhoto from '../../assets/images/sme_processing_facility_1795982530012.jpg';
import type {
  BusinessProfileData,
  BusinessProfilePreviewPreset,
  ProfileCompletenessSummary,
} from '../../types/businessProfile';
import {
  formatOperatingLocation,
  getBusinessInitials,
} from '../../utils/businessProfileUtils';
import { Button } from '../ui/Button';
import { StatusIndicator } from '../ui/StatusIndicator';

interface ProfileIdentityCardProps {
  profile: BusinessProfileData;
  completeness: ProfileCompletenessSummary;
  isEditing: boolean;
  isDirty: boolean;
  preset: BusinessProfilePreviewPreset;
  onStartEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onSwitchPreset: (preset: BusinessProfilePreviewPreset) => void;
  onResetDemo: () => void;
}

export function ProfileIdentityCard({
  profile,
  completeness,
  isEditing,
  isDirty,
  preset,
  onStartEdit,
  onSave,
  onCancel,
  onSwitchPreset,
  onResetDemo,
}: ProfileIdentityCardProps) {
  const initials = getBusinessInitials(profile.businessName);
  const locationText = formatOperatingLocation(
    profile.city,
    profile.state,
    profile.country,
  );
  const metaParts = [
    profile.sectorLabel || 'Sector not set',
    profile.businessType || null,
    locationText || 'Location not set',
    profile.workspaceReferenceId,
  ].filter((part): part is string => Boolean(part));

  const isFullySupplied =
    completeness.suppliedCount === completeness.totalCount;

  return (
    <section
      aria-label="Business identity showcase"
      className="overflow-hidden rounded-[24px] border border-[#174B3A]/20 shadow-[0_22px_48px_-20px_rgba(15,51,39,0.35)]"
    >
      {/* Prominent Facility Identity Showcase */}
      <div className="rs-surface-emphasis relative overflow-hidden px-5 py-6 sm:px-8 sm:py-8">
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[440px] overflow-hidden opacity-25 lg:block"
          aria-hidden="true"
        >
          <img
            src={facilityPhoto}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover [mask-image:linear-gradient(to_left,black_25%,transparent_95%)]"
          />
        </div>

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-start">
            {/* Logo / Monogram Crest Treatment */}
            <div
              aria-hidden="true"
              className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border border-[#C6D65A]/45 bg-white/10 text-2xl font-bold tracking-tight text-[#C6D65A] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-md"
            >
              <span>{initials}</span>
              <span className="mt-0.5 text-[10px] font-medium text-[#E9EFE8]/80">
                Facility
              </span>
            </div>

            <div className="min-w-0 max-w-2xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold text-[#C6D65A]">
                  Business Profile
                </span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#E9EFE8]/85 tabular-nums">
                  {profile.workspaceReferenceId}
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-[1.85rem]">
                  {profile.businessName || 'Unnamed Business Workspace'}
                </h1>
                {profile.tradingName &&
                profile.tradingName !== profile.businessName ? (
                  <span className="text-xs font-medium text-[#E9EFE8]/85">
                    Trading as {profile.tradingName}
                  </span>
                ) : null}
              </div>

              <p
                className={`text-sm leading-relaxed ${
                  profile.businessDescription
                    ? 'text-[#E9EFE8]/95'
                    : 'text-[#E9EFE8]/70 italic'
                }`}
              >
                {profile.businessDescription ||
                  'No business summary added yet. Add a concise description of what your business produces or handles to contextualise operational indicators.'}
              </p>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1 text-xs text-[#E9EFE8]/85">
                {metaParts.map((part, index) => (
                  <span
                    key={`${part}-${index}`}
                    className="inline-flex items-center gap-2.5"
                  >
                    <span
                      className={
                        part === profile.workspaceReferenceId
                          ? 'font-[family-name:var(--font-mono)] font-medium text-[#C6D65A] tabular-nums'
                          : undefined
                      }
                    >
                      {part}
                    </span>
                    {index < metaParts.length - 1 ? (
                      <span className="text-white/30" aria-hidden="true">·</span>
                    ) : null}
                  </span>
                ))}
              </div>

              {isEditing ? (
                <p className="pt-1 text-xs text-[#C6D65A]/90">
                  Editing active — monogram crest updates automatically from your business name.
                </p>
              ) : null}
            </div>
          </div>

          {/* Primary Edit / Save Controls */}
          <div className="flex shrink-0 flex-col items-start gap-2.5 lg:items-end">
            {isEditing ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="emphasis-light"
                  size="md"
                  onClick={onCancel}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Cancel</span>
                </Button>
                <Button
                  variant="citrus"
                  size="md"
                  onClick={onSave}
                  disabled={!isDirty}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Save Changes</span>
                </Button>
              </div>
            ) : (
              <Button variant="citrus" size="md" onClick={onStartEdit}>
                <Pencil className="h-4 w-4" aria-hidden="true" />
                <span>Edit Profile</span>
              </Button>
            )}

            <p className="font-[family-name:var(--font-mono)] text-xs text-[#E9EFE8]/75">
              {profile.lastUpdatedNote}
            </p>
          </div>
        </div>
      </div>

      {/* Frosted Status & Workspace Dataset Switcher Strip */}
      <div className="rs-surface-glass flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusIndicator
            status={isFullySupplied ? 'configured' : 'pending_setup'}
            customLabel={`${completeness.suppliedCount} of ${completeness.totalCount} profile areas supplied`}
          />
          <span className="text-xs text-[#4A5851]">
            Preview dataset switcher for populated vs blank workspace testing
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <div
            className="inline-flex rounded-xl border border-[#174B3A]/15 bg-[#E9EFE8]/70 p-0.5"
            role="group"
            aria-label="Business profile preview dataset"
          >
            <button
              type="button"
              aria-pressed={preset === 'populated'}
              onClick={() => onSwitchPreset('populated')}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                preset === 'populated'
                  ? 'bg-[#174B3A] text-white shadow-xs'
                  : 'text-[#4A5851] hover:text-[#174B3A]'
              }`}
            >
              Ogun Valley Preview
            </button>
            <button
              type="button"
              aria-pressed={preset === 'minimal'}
              onClick={() => onSwitchPreset('minimal')}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                preset === 'minimal'
                  ? 'bg-[#174B3A] text-white shadow-xs'
                  : 'text-[#4A5851] hover:text-[#174B3A]'
              }`}
            >
              Empty Profile
            </button>
          </div>

          <Button variant="secondary" size="sm" onClick={onResetDemo}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
