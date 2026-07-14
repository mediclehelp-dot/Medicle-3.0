'use client';

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { supabase } from '@/lib/supabase/client';
import { syncConsentFromProfile } from '../services/cookieService';

export const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  // Fetch the profile for a given user id.
  const fetchProfile = useCallback(async (userId) => {
    if (!userId) {
      setProfile(null);
      setProfileLoading(false);
      return;
    }

    setProfileLoading(true);

    const { data, error } = await supabase
      .from('profiles')
      .select('id, username, completed_onboarding, cookie_consent_version, cookie_preferences, avatar_url')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error('Failed to fetch profile:', error);
      setProfile(null);
    } else {
      setProfile(data);
      syncConsentFromProfile(data);
    }

    setProfileLoading(false);
  }, []);

  // Public helper so pages (e.g. onboarding) can refresh after saving.
  const refreshProfile = useCallback(() => {
    if (user?.id) {
      return fetchProfile(user.id);
    }
  }, [user, fetchProfile]);

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (!error) {
        setSession(data.session);
        const currentUser = data.session?.user ?? null;
        setUser(currentUser);
        await fetchProfile(currentUser?.id);
      }

      setLoading(false);
    };

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session);
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      setLoading(false);
      await fetchProfile(currentUser?.id);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [fetchProfile]);

  const value = useMemo(
    () => ({
      user,
      session,
      loading,
      profile,
      profileLoading,
      refreshProfile,
    }),
    [user, session, loading, profile, profileLoading, refreshProfile]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
