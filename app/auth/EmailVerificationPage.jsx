'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { MailCheck, AlertCircle } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import { resendVerificationEmail } from '../services/authService';

const RESEND_COOLDOWN = 45;

export default function EmailVerificationPage({ email }) {
  const router = useRouter();

  const [cooldown, setCooldown] = React.useState(RESEND_COOLDOWN);
  const [resending, setResending] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setTimeout(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleResend = async () => {
    if (cooldown > 0 || resending) return;

    setResending(true);
    setError(null);

    try {
      await resendVerificationEmail({ email });
      setCooldown(RESEND_COOLDOWN);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to resend verification email.'
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Almost there"
      onLogoClick={() => router.push('/')}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background:
              'linear-gradient(135deg, rgba(96,165,250,0.18), rgba(45,212,191,0.14))',
            border: '1px solid rgba(96,165,250,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 22px',
          }}
        >
          <MailCheck size={30} color="#7DBFFF" />
        </div>

        <h1 className="auth-heading">Verify Your Email</h1>

        <p className="auth-subheading">
          We've sent a verification link to{' '}
          {email ? (
            <strong style={{ color: 'rgba(255,255,255,0.85)' }}>
              {email}
            </strong>
          ) : (
            'your email address'
          )}
          .
          <br />
          Please verify your account before signing in.
        </p>

        {error && (
          <div
            className="auth-error-banner"
            style={{ marginBottom: 18 }}
          >
            <AlertCircle
              size={15}
              style={{ flexShrink: 0, marginTop: 1 }}
            />
            <span>{error}</span>
          </div>
        )}

        <button
          type="button"
          className="auth-btn-primary"
          disabled={cooldown > 0 || resending}
          onClick={handleResend}
        >
          {resending
            ? 'Resending...'
            : cooldown > 0
            ? `Resend Email (${cooldown}s)`
            : 'Resend Email'}
        </button>

        <p
          className="auth-footer"
          style={{ marginTop: 20 }}
        >
          Wrong email?{' '}
          <button
            type="button"
            className="auth-link"
            onClick={() => router.push('/signup')}
          >
            Start over
          </button>
        </p>

        {/* Remove this before production if you want */}
        <button
          type="button"
          className="auth-link"
          style={{
            marginTop: 10,
            fontSize: 12,
            color: 'rgba(255,255,255,0.35)',
          }}
          onClick={() => router.push('/')}
        >
          I've verified — Continue
        </button>
      </div>
    </AuthLayout>
  );
}