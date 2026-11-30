import { ArrowRight, CheckCircle2, CircleDashed, Info, Settings, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DEFAULT_USER_PROFILE } from '../../data/workspacePreview';
import type {
  ProfileCompletenessItem,
  ProfileCompletenessSummary,
} from '../../types/businessProfile';
import { Card, CardContent, CardHeader } from '../ui/Card';

interface ProfileCompletenessPanelProps {
  completeness: ProfileCompletenessSummary;
  isEditing: boolean;
  onJumpToItem: (item: ProfileCompletenessItem) => void;
}

export function ProfileCompletenessPanel({
  completeness,
  isEditing,
  onJumpToItem,
}: ProfileCompletenessPanelProps) {
  const allSupplied = completeness.missingItems.length === 0;
  const pct = Math.round(
    (completeness.suppliedCount / Math.max(1, completeness.totalCount)) * 100,
  );

  return (
    <div className="space-y-6">
      <Card
        as="section"
        tone="glass"
        aria-labelledby="profile-completeness-heading"
      >
        <CardHeader
          title="Profile Completeness"
          description={
            allSupplied
              ? `All ${completeness.totalCount} key business profile areas are currently supplied.`
              : `${completeness.suppliedCount} of ${completeness.totalCount} key profile areas supplied. Add any missing details below.`
          }
        />
        <CardContent className="space-y-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs text-[#4A5851]">
              <span>Background context progress</span>
              <span className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                {pct}%
              </span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-[#DDE3DD]"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Business profile completeness"
            >
              <div
                className="h-full rounded-full transition-[width] duration-300 ease-out"
                style={{
                  width: `${pct}%`,
                  background: 'linear-gradient(90deg, #174B3A 0%, #347C65 100%)',
                }}
              />
            </div>
          </div>

          <ul className="divide-y divide-[#DDE3DD]" id="profile-completeness-heading">
            {completeness.items.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  {item.isSupplied ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]"
                      aria-hidden="true"
                    />
                  ) : (
                    <CircleDashed
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B47E19]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#202B27]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4A5851]">
                      {item.summaryText}
                    </p>
                  </div>
                </div>

                {!item.isSupplied ? (
                  <button
                    type="button"
                    onClick={() => onJumpToItem(item)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#DDE3DD] bg-white px-2.5 py-1 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] whitespace-nowrap"
                  >
                    <span>{isEditing ? 'Focus' : 'Add'}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="shrink-0 text-xs font-medium text-[#347C65] whitespace-nowrap">
                    Supplied
                  </span>
                )}
              </li>
            ))}
          </ul>

          <div className="rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/80 px-3.5 py-3 text-xs leading-relaxed text-[#4A5851]">
            <div className="flex items-start gap-2">
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#174B3A]"
                aria-hidden="true"
              />
              <p>
                Profile completeness only shows which background business
                details have been entered. It does not measure{' '}
                <Link
                  to="/app"
                  className="font-semibold text-[#174B3A] underline decoration-[#347C65]/50 underline-offset-2 hover:text-[#347C65]"
                >
                  operational data readiness
                </Link>
                , represent a performance score, or verify business records.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card as="section" tone="glass">
        <CardHeader
          title="Account & Workspace Scope"
          description="Keep organisation details separate from your personal login and workspace permissions."
        />
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#202B27]">
              <ShieldCheck
                className="h-3.5 w-3.5 text-[#347C65]"
                aria-hidden="true"
              />
              <span>Signed-in personal account (preview)</span>
            </div>
            <p className="text-sm font-medium text-[#202B27]">
              {DEFAULT_USER_PROFILE.fullName}
            </p>
            <p className="text-xs text-[#4A5851]">
              {DEFAULT_USER_PROFILE.roleTitle} ·{' '}
              <span className="font-[family-name:var(--font-mono)]">
                {DEFAULT_USER_PROFILE.email}
              </span>
            </p>
            <p className="pt-1 text-xs leading-relaxed text-[#4A5851]">
              Personal sign-in details are managed through your top-right account
              menu once authentication is enabled.
            </p>
          </div>

          <div className="space-y-2 border-t border-[#DDE3DD] pt-3.5">
            <Link
              to="/app/team"
              className="flex items-center justify-between rounded-xl border border-[#DDE3DD] bg-white/95 px-3.5 py-2.5 text-xs font-semibold text-[#202B27] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
            >
              <span className="inline-flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-[#347C65]" aria-hidden="true" />
                <span>Team &amp; Access</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#4A5851]" aria-hidden="true" />
            </Link>
            <Link
              to="/app/settings"
              className="flex items-center justify-between rounded-xl border border-[#DDE3DD] bg-white/95 px-3.5 py-2.5 text-xs font-semibold text-[#202B27] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
            >
              <span className="inline-flex items-center gap-2">
                <Settings
                  className="h-3.5 w-3.5 text-[#347C65]"
                  aria-hidden="true"
                />
                <span>Workspace Settings</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#4A5851]" aria-hidden="true" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
