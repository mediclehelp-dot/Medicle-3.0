'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../hooks/useAuth';
import {
  Mail,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

import AuthLayout from '../components/auth/AuthLayout';
import { forgotPassword, AuthError } from '../services/authService';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [email, setEmail] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [sent, setSent] = React.useState(false);

  React.useEffect(() => {
    if (!loading && user) {
      router.replace('/');
    }
  }, [user, loading, router]);

  if (loading) {
    return null;
  }

  const canSubmit =
    email.trim().length > 0 &&
    !isSubmitting;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!canSubmit) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await forgotPassword({ email });

      setSent(true);
    } catch (err) {
      setError(
        err instanceof AuthError
          ? err.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Account Recovery"
      onLogoClick={() => router.push('/')}
    >
      <button
        type="button"
        className="auth-link"
        onClick={() => router.push('/login')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          marginBottom: 18,
          color: 'rgba(255,255,255,0.5)',
        }}
      >
        <ArrowLeft size={14} />
        Back to Sign In
      </button>

      <h1 className="auth-heading">
        Forgot your password?
      </h1>

      <p className="auth-subheading">
        Enter your email address and we'll send you a secure password reset link.
      </p>

      {error && (
        <div className="auth-error-banner">
          <AlertCircle
            size={15}
            style={{ flexShrink: 0, marginTop: 1 }}
          />
          <span>{error}</span>
        </div>
      )}

      {sent ? (
        <div
          style={{
            textAlign: 'center',
            padding: '20px 12px',
            background: 'rgba(74,222,128,0.08)',
            border: '1px solid rgba(74,222,128,0.22)',
            borderRadius: 14,
            animation: 'authFieldUp 0.4s ease both',
          }}
        >
          <CheckCircle2
            size={28}
            color="#4ADE80"
            style={{
              margin: '0 auto 10px',
            }}
          />

          <p
            style={{
              fontSize: 14,
              color: 'rgba(255,255,255,0.85)',
              fontWeight: 500,
              marginBottom: 4,
            }}
          >
            Reset link sent
          </p>

          <p
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.6,
            }}
          >
            Check{' '}
            <strong
              style={{
                color: 'rgba(255,255,255,0.85)',
              }}
            >
              {email}
            </strong>{' '}
            for instructions to reset your password.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
        >
          <div
            className="auth-field"
            style={{
              animationDelay: '0.02s',
            }}
          >
            <label
              className="auth-label"
              htmlFor="resetEmail"
            >
              Email Address
            </label>

            <div className="auth-input-wrap">
              <input
                id="resetEmail"
                className="auth-input has-icon-right"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

              <span
                className="auth-input-icon-btn"
                style={{
                  pointerEvents: 'none',
                }}
              >
                <Mail size={15} />
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="auth-btn-primary"
            disabled={!canSubmit}
          >
            {isSubmitting
              ? 'Sending...'
              : 'Send Reset Link'}

            {!isSubmitting && (
              <ArrowRight size={16} />
            )}
          </button>
        </form>
      )}

      <p className="auth-footer">
        Remembered your password?{' '}

        <button
          type="button"
          className="auth-link"
          onClick={() =>
            router.push('/login')
          }
        >
          Sign In
        </button>
      </p>
    </AuthLayout>
  );
}