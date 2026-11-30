import { useSyncExternalStore } from 'react';
import {
  EMPTY_BUSINESS_PROFILE,
  OGUN_VALLEY_BUSINESS_PROFILE,
} from '../data/businessProfileDemo';
import type {
  BusinessProfileData,
  BusinessProfilePreviewPreset,
} from '../types/businessProfile';
import {
  formatHeaderLocation,
  sanitizeBusinessProfile,
} from '../utils/businessProfileUtils';

export interface BusinessProfileService {
  getProfile(): BusinessProfileData;
  getPreset(): BusinessProfilePreviewPreset;
  saveProfile(nextProfile: BusinessProfileData): BusinessProfileData;
  switchPreset(preset: BusinessProfilePreviewPreset): BusinessProfileData;
  resetDemoProfile(): BusinessProfileData;
  subscribe(listener: () => void): () => void;
}

function cloneProfile(data: BusinessProfileData): BusinessProfileData {
  return {
    ...data,
    authorisedRepresentatives: data.authorisedRepresentatives.map((rep) => ({
      ...rep,
    })),
  };
}

class MockBusinessProfileService implements BusinessProfileService {
  private preset: BusinessProfilePreviewPreset = 'populated';
  private profile: BusinessProfileData = cloneProfile(
    OGUN_VALLEY_BUSINESS_PROFILE,
  );
  private listeners = new Set<() => void>();

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }

  getProfile = (): BusinessProfileData => {
    return this.profile;
  };

  getPreset = (): BusinessProfilePreviewPreset => {
    return this.preset;
  };

  saveProfile(nextProfile: BusinessProfileData): BusinessProfileData {
    const sanitized = sanitizeBusinessProfile(nextProfile);
    const saved: BusinessProfileData = {
      ...sanitized,
      lastUpdatedNote:
        'Updated in local session preview · Not persisted to a backend database',
    };
    this.profile = cloneProfile(saved);
    this.notify();
    return this.profile;
  }

  switchPreset(preset: BusinessProfilePreviewPreset): BusinessProfileData {
    this.preset = preset;
    this.profile = cloneProfile(
      preset === 'populated'
        ? OGUN_VALLEY_BUSINESS_PROFILE
        : EMPTY_BUSINESS_PROFILE,
    );
    this.notify();
    return this.profile;
  }

  resetDemoProfile(): BusinessProfileData {
    return this.switchPreset(this.preset);
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
}

export const businessProfileService: BusinessProfileService =
  new MockBusinessProfileService();

export function useBusinessProfile() {
  const profile = useSyncExternalStore(
    businessProfileService.subscribe,
    businessProfileService.getProfile,
    businessProfileService.getProfile,
  );
  const preset = useSyncExternalStore(
    businessProfileService.subscribe,
    businessProfileService.getPreset,
    businessProfileService.getPreset,
  );

  return {
    profile,
    preset,
    saveProfile: (next: BusinessProfileData) =>
      businessProfileService.saveProfile(next),
    switchPreset: (nextPreset: BusinessProfilePreviewPreset) =>
      businessProfileService.switchPreset(nextPreset),
    resetDemoProfile: () => businessProfileService.resetDemoProfile(),
    syncedWorkspaceIdentity: {
      workspaceReferenceId: profile.workspaceReferenceId,
      businessName: profile.businessName || 'Unnamed Business Workspace',
      sectorLabel: profile.sectorLabel || 'Sector not set',
      locationLabel:
        formatHeaderLocation(profile.city, profile.state) ||
        profile.country ||
        'Location not set',
    },
  };
}
