import {
  CONSENT_COOKIE_NAME,
  CURRENT_CONSENT_VERSION,
  CONSENT_COOKIE_MAX_AGE,
  DEFAULT_COOKIE_PREFERENCES
} from '../../lib/cookies/constants';
import { setCookie, hasCookie, getCookie } from '../../lib/cookies/client';
import { supabase } from '@/lib/supabase/client';

export function hasAcceptedConsent() {
  const version = getCookie(CONSENT_COOKIE_NAME);
  return version === CURRENT_CONSENT_VERSION;
}

export async function acceptConsent(user, preferences = DEFAULT_COOKIE_PREFERENCES) {
  // 1. Set the browser cookie
  setCookie(CONSENT_COOKIE_NAME, CURRENT_CONSENT_VERSION, {
    maxAge: CONSENT_COOKIE_MAX_AGE
  });

  // 2. Sync to Supabase if authenticated
  if (user?.id) {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          cookie_consent_version: CURRENT_CONSENT_VERSION,
          cookie_preferences: preferences,
          cookie_consent_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      if (error) {
        console.error('Failed to sync cookie consent to profile:', error);
      }
    } catch (err) {
      console.error('Unexpected error syncing cookie consent:', err);
    }
  }
}

export function syncConsentFromProfile(profile) {
  // If the profile has accepted the current version, but the local cookie is missing,
  // we restore it. (Handles cross-device login scenarios).
  if (profile?.cookie_consent_version === CURRENT_CONSENT_VERSION) {
    if (!hasCookie(CONSENT_COOKIE_NAME)) {
      setCookie(CONSENT_COOKIE_NAME, CURRENT_CONSENT_VERSION, {
        maxAge: CONSENT_COOKIE_MAX_AGE
      });
    }
  }
}

// TODO: Implement when Privacy Settings UI is added
export async function revokeConsent(user) {
  console.warn('revokeConsent not yet implemented');
}

export async function getPreferences() {
  console.warn('getPreferences not yet implemented');
  return DEFAULT_COOKIE_PREFERENCES;
}

export async function updatePreferences(user, newPreferences) {
  console.warn('updatePreferences not yet implemented');
}
