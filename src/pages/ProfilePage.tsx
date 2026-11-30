import { useEffect, useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { ProfileCompletenessPanel } from '../components/profile/ProfileCompletenessPanel';
import { ProfileDetailSections } from '../components/profile/ProfileDetailSections';
import { ProfileIdentityCard } from '../components/profile/ProfileIdentityCard';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Button } from '../components/ui/Button';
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
      <ProfileIdentityCard
        profile={isEditing ? draft : profile}
        completeness={completeness}
        isEditing={isEditing}
        isDirty={isDirty}
        preset={preset}
        onStartEdit={() => handleStartEdit()}
        onSave={handleSave}
        onCancel={handleRequestCancel}
        onSwitchPreset={handlePresetSwitch}
        onResetDemo={handleResetDemo}
      />

      {saveNotice ? (
        <AlertBanner
          tone="success"
          title="Profile changes applied in preview"
          action={
            <Button variant="secondary" size="sm" onClick={() => setSaveNotice(null)}>
              Dismiss
            </Button>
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
              <Button variant="secondary" size="sm" onClick={() => setConfirmDiscard(false)}>
                Continue Editing
              </Button>
              <Button variant="danger" size="sm" onClick={handleConfirmDiscard}>
                Discard Changes
              </Button>
            </div>
          }
        >
          You have edited fields that have not been saved yet. Discarding will
          restore the current saved profile details.
        </AlertBanner>
      ) : null}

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
            <div className="rs-surface-glass flex flex-col gap-3 rounded-2xl border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#4A5851]">
                {isDirty
                  ? 'You have unsaved changes in this preview session.'
                  : 'Editing mode active. Update any field above and save when ready.'}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button variant="secondary" size="md" onClick={handleRequestCancel}>
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Cancel</span>
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleSave}
                  disabled={!isDirty}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Save Changes</span>
                </Button>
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
