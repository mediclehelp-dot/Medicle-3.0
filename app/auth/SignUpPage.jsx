'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';
import React from 'react';
import { Eye, EyeOff, Mail, User, ArrowRight, AlertCircle, Check, X, Loader2 } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import UsernameField from '../components/auth/UsernameField';
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter';
import { signUp, signInWithGoogle, AuthError } from '../services/authService';
import {
  isPasswordValid,
  validateUsernameFormat,
  validateEmailFormat,
} from '../utils/validators';
export default function SignUpPage() {
  const [fullName, setFullName] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [agreed, setAgreed] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [touched, setTouched] = React.useState(false);
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err instanceof AuthError ? err.message : 'Google authentication failed. Please try again.');
      setIsGoogleLoading(false);
    }
  };

const { user, loading } = useAuth();

React.useEffect(() => {
  if (!loading && user) {
    router.replace('/');
  }
}, [user, loading, router]);

  const passwordsMatch = confirmPassword.length === 0 || confirmPassword === password;
  const usernameFormatOk = validateUsernameFormat(username).valid;

  const canSubmit =
    fullName.trim().length > 1 &&
    usernameFormatOk &&
    validateEmailFormat(email) &&
    isPasswordValid(password) &&
    password === confirmPassword &&
    agreed &&
    !isSubmitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    setIsSubmitting(true);
    setError(null);
    try {
      await signUp({
  fullName,
  username,
  email,
  password,
});

router.push(
  `/verify-email?email=${encodeURIComponent(email)}`
);
    } catch (err) {
      setError(err instanceof AuthError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
if (loading) {
  return null;
}
  return (
    <AuthLayout
  eyebrow="Join Medicle"
  onLogoClick={() => router.push('/')}
>
      <h1 className="auth-heading">Create your account</h1>
      <p className="auth-subheading">Start building clinical reasoning skills today.</p>

      {error && (
        <div className="auth-error-banner">
          <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="auth-field" style={{ animationDelay: '0.02s' }}>
          <label className="auth-label" htmlFor="fullName">Full Name</label>
          <div className="auth-input-wrap">
            <input
              id="fullName"
              className="auth-input has-icon-right"
              type="text"
              placeholder="Jane Doe"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <span className="auth-input-icon-btn" style={{ pointerEvents: 'none' }}><User size={15} /></span>
          </div>
        </div>

        <UsernameField value={username} onChange={setUsername} />

        <div className="auth-field" style={{ animationDelay: '0.1s' }}>
          <label className="auth-label" htmlFor="signupEmail">Email Address</label>
          <div className="auth-input-wrap">
            <input
              id="signupEmail"
              className="auth-input has-icon-right"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <span className="auth-input-icon-btn" style={{ pointerEvents: 'none' }}><Mail size={15} /></span>
          </div>
        </div>

        <div className="auth-field" style={{ animationDelay: '0.14s' }}>
          <label className="auth-label" htmlFor="signupPassword">Password</label>
          <div className="auth-input-wrap">
            <input
              id="signupPassword"
              className="auth-input has-icon-right"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="auth-input-icon-btn"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          <PasswordStrengthMeter password={password} />
        </div>

        <div className="auth-field" style={{ animationDelay: '0.18s' }}>
          <label className="auth-label" htmlFor="confirmPassword">Confirm Password</label>
          <div className="auth-input-wrap">
            <input
              id="confirmPassword"
              className={`auth-input has-icon-right ${!passwordsMatch ? 'is-error' : confirmPassword ? 'is-success' : ''}`}
              type={showPassword ? 'text' : 'password'}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <span className="auth-input-icon-btn" style={{ pointerEvents: 'none' }}>
              {confirmPassword && (passwordsMatch ? <Check size={15} color="#4ADE80" /> : <X size={15} color="#F87171" />)}
            </span>
          </div>
          {!passwordsMatch && <p className="auth-hint is-error"><X size={12} /> Passwords don't match</p>}
        </div>

        <div className="auth-field" style={{ marginBottom: 22, animationDelay: '0.22s' }}>
          <label className="auth-checkbox-label" style={{ alignItems: 'flex-start' }}>
            <input
              type="checkbox"
              className="auth-checkbox"
              style={{ marginTop: 2 }}
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span>
              I agree to the{' '}
              <button
                type="button"
                className="auth-link"
                onClick={() => router.push('/terms-of-service')}
              >
                Terms of Service
              </button>{' '}
              and{' '}
              <button
                type="button"
                className="auth-link"
                onClick={() => router.push('/privacy-policy')}
              >
                Privacy Policy
              </button>
              .
            </span>
          </label>
        </div>

        <button type="submit" className="auth-btn-primary" disabled={!canSubmit}>
          {isSubmitting ? 'Creating account…' : 'Create Account'}
          {!isSubmitting && <ArrowRight size={16} />}
        </button>

        {touched && !canSubmit && !isSubmitting && (
          <p className="auth-hint is-muted" style={{ marginTop: 12, textAlign: 'center', justifyContent: 'center' }}>
            Fill in all fields and meet password requirements to continue.
          </p>
        )}
      </form>

      <div className="auth-divider"><span>OR</span></div>

      <button
        type="button"
        className="auth-btn-secondary"
        onClick={handleGoogleSignIn}
        disabled={isGoogleLoading || isSubmitting}
      >
        {isGoogleLoading ? (
          <Loader2 className="animate-spin" size={16} />
        ) : (
          <GoogleGlyph />
        )}
        Continue with Google
      </button>

      <p className="auth-footer">
        Already have an account?{' '}
        <button type="button" className="auth-link" onClick={() => router.push('/login')}>
          Sign In
        </button>
      </p>
    </AuthLayout>
  );
}

function GoogleGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4c-7.5 0-14 4.1-17.7 10.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.3 35.5 26.8 36 24 36c-5.3 0-9.6-3.3-11.3-7.9l-6.5 5C9.9 39.7 16.4 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.5l6.3 5.3C39.9 36.6 44 31 44 24c0-1.3-.1-2.7-.4-3.5z"/>
    </svg>
  );
}