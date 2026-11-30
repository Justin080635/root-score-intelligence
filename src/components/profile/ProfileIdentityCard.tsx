import type {
  BusinessProfileData,
  ProfileCompletenessSummary,
} from '../../types/businessProfile';
import {
  formatOperatingLocation,
  getBusinessInitials,
} from '../../utils/businessProfileUtils';
import { Card } from '../ui/Card';
import { StatusIndicator } from '../ui/StatusIndicator';

interface ProfileIdentityCardProps {
  profile: BusinessProfileData;
  completeness: ProfileCompletenessSummary;
  isEditing: boolean;
}

export function ProfileIdentityCard({
  profile,
  completeness,
  isEditing,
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
    <Card as="section" className="px-5 py-5 sm:px-6 sm:py-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#C5D5CA] bg-[#E9EFE8] text-lg font-semibold tracking-tight text-[#174B3A]"
          >
            {initials}
          </div>

          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-xl font-semibold tracking-tight text-[#174B3A] sm:text-[1.375rem]">
                {profile.businessName || 'Unnamed Business Workspace'}
              </h2>
              {profile.tradingName &&
              profile.tradingName !== profile.businessName ? (
                <span className="text-xs font-medium text-[#65736C]">
                  Trading as {profile.tradingName}
                </span>
              ) : null}
            </div>

            <p
              className={`max-w-3xl text-sm leading-relaxed ${
                profile.businessDescription
                  ? 'text-[#202B27]'
                  : 'text-[#65736C]'
              }`}
            >
              {profile.businessDescription ||
                'No business summary added yet. Add a concise description of what your business produces or handles to contextualise operational indicators.'}
            </p>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs text-[#65736C]">
              {metaParts.map((part, index) => (
                <span
                  key={`${part}-${index}`}
                  className="inline-flex items-center gap-2"
                >
                  <span
                    className={
                      part === profile.workspaceReferenceId
                        ? 'font-[family-name:var(--font-mono)] text-[#347C65] tabular-nums'
                        : undefined
                    }
                  >
                    {part}
                  </span>
                  {index < metaParts.length - 1 ? (
                    <span aria-hidden="true">·</span>
                  ) : null}
                </span>
              ))}
            </div>

            {isEditing ? (
              <p className="pt-0.5 text-[11px] text-[#65736C]">
                Monogram badge updates automatically from your business name.
                Logo file uploads will be available once cloud file storage is
                connected.
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
          <StatusIndicator
            status={isFullySupplied ? 'configured' : 'pending_setup'}
            customLabel={`${completeness.suppliedCount} of ${completeness.totalCount} profile areas supplied`}
          />
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#65736C] sm:text-right">
            {profile.lastUpdatedNote}
          </p>
        </div>
      </div>
    </Card>
  );
}
