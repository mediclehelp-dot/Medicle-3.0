'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import UsernameField from '../components/auth/UsernameField';
import { useAuth } from '../hooks/useAuth';
import { validateUsernameFormat } from '../utils/validators';
import { supabase } from '@/lib/supabase/client';

export default function OnboardingPage() {
  const router = useRouter();
  const { user, loading, profile, profileLoading, refreshProfile } = useAuth();

  const [username, setUsername] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [usernameStatus, setUsernameStatus] = React.useState('idle');

  // Track the UsernameField's status via a ref-based callback.
  const usernameStatusRef = React.useRef('idle');

  // Redirect unauthenticated users to login.
  React.useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  // Redirect users who already completed onboarding.
  React.useEffect(() => {
    if (!loading && !profileLoading && profile?.completed_onboarding && profile?.username) {
      router.replace('/');
    }
  }, [loading, profileLoading, profile, router]);

  // Listen for UsernameField status changes via a MutationObserver on the hint text.
  // This avoids modifying the shared UsernameField component's API.
  React.useEffect(() => {
    const checkStatus = () => {
      const hints = document.querySelectorAll('.auth-hint');
      for (const hint of hints) {
        if (hint.textContent?.includes('available')) {
          if (usernameStatusRef.current !== 'available') {
            usernameStatusRef.current = 'available';
            setUsernameStatus('available');
          }
          return;
        }
        if (hint.textContent?.includes('taken')) {
          if (usernameStatusRef.current !== 'taken') {
            usernameStatusRef.current = 'taken';
            setUsernameStatus('taken');
          }
          return;
        }
        if (hint.textContent?.includes('Checking')) {
          if (usernameStatusRef.current !== 'checking') {
            usernameStatusRef.current = 'checking';
            setUsernameStatus('checking');
          }
          return;
        }
      }
      if (usernameStatusRef.current !== 'idle') {
        usernameStatusRef.current = 'idle';
        setUsernameStatus('idle');
      }
    };

    const observer = new MutationObserver(checkStatus);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    checkStatus();

    return () => observer.disconnect();
  }, []);

  const formatValid = validateUsernameFormat(username).valid;
  const canSubmit = formatValid && usernameStatus === 'available' && !isSubmitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit || !user) return;

    setIsSubmitting(true);
    setError(null);

    const normalizedUsername = username.trim().toLowerCase();

    try {
      // Double-check availability server-side before saving.
      const { data: existing } = await supabase
        .from('profiles')
        .select('id')
        .eq('username', normalizedUsername)
        .maybeSingle();

      if (existing) {
        setError('This username was just taken. Please choose another.');
        setIsSubmitting(false);
        return;
      }

      const { error: updateError } = await supabase
        .from('profiles')
        .update({
          username: normalizedUsername,
          completed_onboarding: true,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (updateError) {
        throw updateError;
      }

      // Refresh the profile in AuthProvider context so subsequent
      // navigation never bounces back here.
      await refreshProfile();

      router.replace('/');
    } catch (err) {
      console.error('Onboarding save error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  // Don't render until auth and profile have loaded.
  if (loading || profileLoading) {
    return null;
  }

  // If no user, we're redirecting — render nothing.
  if (!user) {
    return null;
  }

  return (
    <AuthLayout eyebrow="Almost there" onLogoClick={() => router.push('/')}>
      <h1 className="auth-heading">Welcome to Medicle</h1>
      <p className="auth-subheading">One final step before you begin.</p>

      {error && (
        <div className="auth-error-banner">
          <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <UsernameField value={username} onChange={setUsername} />

        <button
          type="submit"
          className="auth-btn-primary"
          disabled={!canSubmit}
          style={{ marginTop: 8 }}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              Saving…
            </>
          ) : (
            <>
              Continue
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
