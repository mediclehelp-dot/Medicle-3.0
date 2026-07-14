export const CONSENT_COOKIE_NAME = 'medicle.consent';
export const CURRENT_CONSENT_VERSION = 'v1';
export const CONSENT_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year in seconds

export const DEFAULT_COOKIE_PREFERENCES = {
  necessary: true,
  analytics: false,
  marketing: false,
  functional: true
};
