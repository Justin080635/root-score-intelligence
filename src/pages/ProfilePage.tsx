import { useEffect, useMemo, useState } from 'react';
import { Check, Pencil, RotateCcw, X } from 'lucide-react';
import { ProfileCompletenessPanel } from '../components/profile/ProfileCompletenessPanel';
import { ProfileDetailSections } from '../components/profile/ProfileDetailSections';
import { ProfileIdentityCard } from '../components/profile/ProfileIdentityCard';
import { AlertBanner } from '../components/ui/AlertBanner';
import { PageHeader } from '../components/ui/PageHeader';
import { useBusinessProfile } from '../services/businessProfileService';
import type {
  BusinessProfileData,
  BusinessProfileFieldErrors,
  BusinessProfilePreviewPreset,
  ProfileCompletenessItem,
} from '../types/businessProfile';
import {
  evaluateProfileCompleteness,
  hasUnsavedProfileChanges,
  validateBusinessProfile,
} from '../utils/businessProfileUtils';

function cloneDraft(data: BusinessProfileData): BusinessProfileData {
  return {
    ...data,
    authorisedRepresentatives: data.authorisedRepresentatives.map((rep) => ({
      ...rep,
    })),
  };
}

export function ProfilePage() {
  const {
    profile,
    preset,
    saveProfile,
    switchPreset,
    resetDemoProfile,
  } = useBusinessProfile();

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<BusinessProfileData>(() =>
    cloneDraft(profile),
  );
  const [errors, setErrors] = useState<BusinessProfileFieldErrors>({});
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isEditing) {
      setDraft(cloneDraft(profile));
    }
  }, [profile, isEditing]);

  const isDirty = useMemo(
    () => isEditing && hasUnsavedProfileChanges(profile, draft),
    [isEditing, profile, draft],
  );

  useEffect(() => {
    if (!isDirty) {
      return;
    }

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = '';
    }

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const completeness = useMemo(
    () => evaluateProfileCompleteness(isEditing ? draft : profile),
    [isEditing, draft, profile],
  );

  const focusFieldById = (targetId?: string, sectionId?: string) => {
    window.setTimeout(() => {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const scrollBehavior: ScrollBehavior = prefersReducedMotion
        ? 'auto'
        : 'smooth';

      if (sectionId) {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
      }
      if (targetId) {
        const element = document.getElementById(targetId);
        if (element) {
          element.focus({ preventScroll: Boolean(sectionId) });
        }
      }
    }, 40);
  };

  const handleStartEdit = (focusTargetId?: string, sectionId?: string) => {
    setDraft(cloneDraft(profile));
    setErrors({});
    setConfirmDiscard(false);
    setSaveNotice(null);
    setIsEditing(true);
    if (focusTargetId || sectionId) {
      focusFieldById(focusTargetId, sectionId);
    }
  };

  const handleChangeField = <K extends keyof BusinessProfileData>(
    key: K,
    value: BusinessProfileData[K],
  ) => {
    setDraft((prev) => ({
      ...prev,
      [key]: value,
    }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof BusinessProfileFieldErrors];
        return next;
      });
    }
    if (confirmDiscard) {
      setConfirmDiscard(false);
    }
  };

  const handleRequestCancel = () => {
    if (isDirty) {
      setConfirmDiscard(true);
      return;
    }
    setDraft(cloneDraft(profile));
    setErrors({});
    setConfirmDiscard(false);
    setIsEditing(false);
  };

  const handleConfirmDiscard = () => {
    setDraft(cloneDraft(profile));
    setErrors({});
    setConfirmDiscard(false);
    setIsEditing(false);
  };

  const handleSave = () => {
    const validationErrors = validateBusinessProfile(draft);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorFieldMap: Record<
        keyof BusinessProfileFieldErrors,
        string
      > = {
        businessName: 'profile-business-name',
        yearEstablished: 'profile-year-established',
        website: 'profile-website',
        businessEmail: 'profile-business-email',
        businessPhone: 'profile-business-phone',
        primaryContactEmail: 'profile-primary-contact-email',
        primaryContactPhone: 'profile-primary-contact-phone',
        authorisedRepresentatives: 'section-contacts',
      };
      const firstErrorKey = Object.keys(
        validationErrors,
      )[0] as keyof BusinessProfileFieldErrors;
      focusFieldById(firstErrorFieldMap[firstErrorKey]);
      return;
    }

    saveProfile(draft);
    setErrors({});
    setConfirmDiscard(false);
    setIsEditing(false);
    setSaveNotice(
      'Business profile updated in this preview session. Changes refresh workspace headings across the app, and will require backend storage once connected.',
    );
  };

  const handlePresetSwitch = (nextPreset: BusinessProfilePreviewPreset) => {
    const updated = switchPreset(nextPreset);
    setDraft(cloneDraft(updated));
    setErrors({});
    setConfirmDiscard(false);
    setIsEditing(false);
    setSaveNotice(null);
  };

  const handleResetDemo = () => {
    const restored = resetDemoProfile();
    setDraft(cloneDraft(restored));
    setErrors({});
    setConfirmDiscard(false);
    setIsEditing(false);
    setSaveNotice(
      'Preview profile restored to its starting state for this session.',
    );
  };

  const handleJumpToCompletenessItem = (item: ProfileCompletenessItem) => {
    if (!isEditing) {
      handleStartEdit(item.targetInputId, item.sectionId);
      return;
    }
    focusFieldById(item.targetInputId, item.sectionId);
  };

  const hasValidationErrors = Object.keys(errors).length > 0;

  return (
    <div className="space-y-6">
      {/* A. Page Header */}
      <PageHeader
        kicker="Workspace / Business Profile"
        title="Business Profile"
        description="Manage the business information used to contextualise your operational analysis."
        actions={
          isEditing ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleRequestCancel}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#DDE3DD] bg-white px-4 text-xs font-semibold text-[#202B27] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] whitespace-nowrap"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Cancel</span>
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!isDirty}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] disabled:cursor-not-allowed disabled:bg-[#174B3A]/45 whitespace-nowrap"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Save Changes</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleStartEdit()}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] whitespace-nowrap"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
              <span>Edit Profile</span>
            </button>
          )
        }
      />

      {/* Preview State & Local Session Controls */}
      <div className="rs-surface-glass-sage flex flex-col gap-3 rounded-2xl border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-[#174B3A]">
            Preview Workspace State
          </p>
          <p className="text-xs text-[#202B27]">
            Switch between the Ogun Valley sample profile and a minimal blank
            workspace to test populated vs empty fields.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <div
            className="inline-flex rounded-xl border border-[#DDE3DD] bg-white/90 p-0.5"
            role="group"
            aria-label="Business profile preview dataset"
          >
            <button
              type="button"
              aria-pressed={preset === 'populated'}
              onClick={() => handlePresetSwitch('populated')}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                preset === 'populated'
                  ? 'bg-[#174B3A] text-white'
                  : 'text-[#65736C] hover:text-[#202B27]'
              }`}
            >
              Ogun Valley Preview
            </button>
            <button
              type="button"
              aria-pressed={preset === 'minimal'}
              onClick={() => handlePresetSwitch('minimal')}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                preset === 'minimal'
                  ? 'bg-[#174B3A] text-white'
                  : 'text-[#65736C] hover:text-[#202B27]'
              }`}
            >
              Empty Profile
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-2.5 text-xs font-medium text-[#202B27] transition-colors hover:border-[#347C65] hover:text-[#174B3A] whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Feedback & Guard Banners */}
      {saveNotice ? (
        <AlertBanner
          tone="success"
          title="Profile changes applied in preview"
          action={
            <button
              type="button"
              onClick={() => setSaveNotice(null)}
              className="rounded-md border border-[#347C65]/40 bg-white px-3 py-1 text-xs font-semibold text-[#174B3A] hover:bg-[#E9EFE8]"
            >
              Dismiss
            </button>
          }
        >
          {saveNotice}
        </AlertBanner>
      ) : null}

      {isEditing && hasValidationErrors ? (
        <AlertBanner
          tone="warning"
          title="Please check highlighted profile fields before saving"
        >
          One or more required or formatted fields (such as business name, year,
          website, email, or phone) need attention below.
        </AlertBanner>
      ) : null}

      {confirmDiscard ? (
        <AlertBanner
          tone="caution"
          title="Discard unsaved changes?"
          action={
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmDiscard(false)}
                className="rounded-md border border-[#E9D3A3] bg-white px-3 py-1.5 text-xs font-semibold text-[#6E4B0A] hover:bg-[#FDF7EA] whitespace-nowrap"
              >
                Continue Editing
              </button>
              <button
                type="button"
                onClick={handleConfirmDiscard}
                className="rounded-md bg-[#8F3824] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#C96C55] whitespace-nowrap"
              >
                Discard Changes
              </button>
            </div>
          }
        >
          You have edited fields that have not been saved yet. Discarding will
          restore the current saved profile details.
        </AlertBanner>
      ) : null}

      {/* B. Business Identity Summary Card */}
      <ProfileIdentityCard
        profile={isEditing ? draft : profile}
        completeness={completeness}
        isEditing={isEditing}
      />

      {/* Main Content + Right Rail */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-8">
          <ProfileDetailSections
            profile={profile}
            draft={draft}
            errors={errors}
            isEditing={isEditing}
            onStartEdit={(focusId) => handleStartEdit(focusId)}
            onChangeField={handleChangeField}
          />

          {isEditing ? (
            <div className="flex flex-col gap-3 rounded-2xl border border-[#DDE3DD] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#65736C]">
                {isDirty
                  ? 'You have unsaved changes in this preview session.'
                  : 'Editing mode active. Update any field above and save when ready.'}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRequestCancel}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#DDE3DD] bg-white px-4 text-xs font-semibold text-[#202B27] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Cancel</span>
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={!isDirty}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] disabled:cursor-not-allowed disabled:bg-[#174B3A]/45 whitespace-nowrap"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <aside
          aria-label="Profile completeness and workspace scope"
          className="lg:col-span-4 lg:sticky lg:top-24"
        >
          <ProfileCompletenessPanel
            completeness={completeness}
            isEditing={isEditing}
            onJumpToItem={handleJumpToCompletenessItem}
          />
        </aside>
      </div>
    </div>
  );
}
