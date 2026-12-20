export type RecoveryCategoryId =
  | 'pin'
  | 'pattern'
  | 'password'
  | 'google'
  | 'reset'
  | 'post_reset'
  | 'cable';

export type VerificationStatus = 'verified_official' | 'general_portal';

export type ThemeMode = 'dark' | 'light' | 'system';

export type ActiveScreen =
  | 'home'
  | 'devices'
  | 'cable'
  | 'search'
  | 'bookmarks'
  | 'offline'
  | 'settings'
  | 'about'
  | 'reset_prep'
  | 'guide'
  | 'source'
  | 'research';

export interface RecoveryStep {
  order: number;
  title: string;
  instruction: string;
  safetyNote?: string;
}

export interface RecoveryGuide {
  id: string;
  title: string;
  summary: string;
  category: RecoveryCategoryId;
  categoryLabel: string;
  manufacturerId: string;
  manufacturerName: string;
  modelFamily: string;
  supportedAndroidVersions: string;
  officialUrl: string;
  officialLinkLabel: string;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string;
  caveat: string;
  steps: RecoveryStep[];
  requiresResetWarning?: boolean;
  isOfflineReady: boolean;
}

export interface ManufacturerEntry {
  id: string;
  name: string;
  modelFamilies: string;
  supportedVersions: string;
  portalUrl: string;
  verificationStatus: VerificationStatus;
  caveat: string;
}

export interface UserPreferences {
  hasCompletedOnboarding: boolean;
  themeMode: ThemeMode;
  largeText: boolean;
  reducedMotion: boolean;
  language: 'en' | 'am' | 'es' | 'fr';
  selectedManufacturerId: string;
  selectedModelFamily: string;
  selectedAndroidVersion: string;
}

export interface CableCapabilityItem {
  title: string;
  supported: boolean;
  summary: string;
  details: string;
}
