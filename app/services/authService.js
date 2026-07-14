// app/services/authService.js

'use client';

import { supabase } from '@/lib/supabase/client';

export class AuthError extends Error {
  constructor(message, code = 'auth_error') {
    super(message);
    this.name = 'AuthError';
    this.code = code;
  }
}

function delay(ms) {
  const duration = ms ?? 300 + Math.floor(Math.random() * 200);
  return new Promise((resolve) => setTimeout(resolve, duration));
}

// ---------------------------------------------------------------------------
// Cached Session
// ---------------------------------------------------------------------------

let cachedUser = null;

supabase.auth.onAuthStateChange((_event, session) => {
  cachedUser = session?.user ?? null;
});

supabase.auth.getSession().then(({ data }) => {
  cachedUser = data?.session?.user ?? null;
});

/**
 * Returns the currently logged in user.
 */
export function getCurrentUser() {
  return cachedUser;
}

// ---------------------------------------------------------------------------
// Username Validation
// ---------------------------------------------------------------------------

async function isUsernameAvailable(username) {
  const normalizedUsername = username.trim().toLowerCase();

  const { data, error } = await supabase
    .from('profiles')
    .select('id')
    .eq('username', normalizedUsername)
    .maybeSingle();

  if (error) {
    throw new AuthError(
      'Unable to validate username.',
      'username_check_failed'
    );
  }

  return !data;
}

// ---------------------------------------------------------------------------
// Sign Up
// ---------------------------------------------------------------------------

/**
 * Creates a new Medicle account.
 *
 * Flow:
 * 1. Check username availability.
 * 2. Create Supabase Auth user.
 * 3. Create profile row.
 * 4. Return user.
 */

export async function signUp({
  fullName,
  username,
  email,
  password,
}) {
  await delay();

  const normalizedEmail = (email || '').trim().toLowerCase();
  const normalizedUsername = (username || '')
    .trim()
    .toLowerCase();

  // -------------------------------------------------------
  // Username already exists?
  // -------------------------------------------------------

  const available = await isUsernameAvailable(
    normalizedUsername
  );

  if (!available) {
    throw new AuthError(
      'This username is already taken.',
      'username_taken'
    );
  }

  // -------------------------------------------------------
  // Create Auth User
  // -------------------------------------------------------

  const { data, error } = await supabase.auth.signUp({
    email: normalizedEmail,
    password,

    options: {
      data: {
        full_name: fullName.trim(),
        username: normalizedUsername,
      },

      emailRedirectTo:
        `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?type=signup`,
    },
  });

  if (error) {
    throw new AuthError(
      error.message,
      error.code || 'signup_error'
    );
  }

  
  return data.user;
}

// ---------------------------------------------------------------------------
// Sign In
// ---------------------------------------------------------------------------// ---------------------------------------------------------------------------
// Sign In
// ---------------------------------------------------------------------------

export async function signIn({
  email,
  password,
}) {
  await delay();

  const normalizedEmail = (email || '')
    .trim()
    .toLowerCase();

  const { data, error } =
    await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

  if (error) {
    const msg = error.message.toLowerCase();

    if (msg.includes('invalid login credentials')) {
      throw new AuthError(
        'Incorrect email or password.',
        'invalid_credentials'
      );
    }

    if (msg.includes('email not confirmed')) {
      throw new AuthError(
        'Please verify your email before signing in.',
        'email_not_verified'
      );
    }

    throw new AuthError(
      error.message,
      error.code || 'signin_error'
    );
  }

  return data.user;
}

// ---------------------------------------------------------------------------
// Sign Out
// ---------------------------------------------------------------------------

export async function signOut() {
  const { error } =
    await supabase.auth.signOut();

  if (error) {
    throw new AuthError(
      error.message,
      error.code || 'signout_error'
    );
  }
}

// ---------------------------------------------------------------------------
// Forgot Password
// ---------------------------------------------------------------------------

export async function sendPasswordResetEmail({
  email,
} = {}) {
  await delay();

  if (!email?.trim()) {
    throw new AuthError(
      'Please enter your email address.',
      'missing_email'
    );
  }

  const normalizedEmail = email
    .trim()
    .toLowerCase();

  const { error } =
    await supabase.auth.resetPasswordForEmail(
      normalizedEmail,
      {
        redirectTo:
          `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?type=recovery`,
      }
    );

  if (error) {
    throw new AuthError(
      error.message,
      error.code || 'reset_password_error'
    );
  }
}

export const forgotPassword =
  sendPasswordResetEmail;

// ---------------------------------------------------------------------------
// Update Password
// ---------------------------------------------------------------------------

export async function updatePassword({
  password,
}) {
  const { data, error } =
    await supabase.auth.updateUser({
      password,
    });

  if (error) {
    throw new AuthError(
      error.message,
      error.code || 'update_password_error'
    );
  }

  return data.user;
}

// ---------------------------------------------------------------------------
// Resend Verification Email
// ---------------------------------------------------------------------------

export async function resendVerificationEmail({
  email,
} = {}) {
  await delay();

  if (!email?.trim()) {
    throw new AuthError(
      'Missing email address.',
      'missing_email'
    );
  }

  const normalizedEmail = email
    .trim()
    .toLowerCase();

  const { error } =
    await supabase.auth.resend({
      type: 'signup',

      email: normalizedEmail,

      options: {
        emailRedirectTo:
          `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?type=signup`,
      },
    });

  if (error) {
    throw new AuthError(
      error.message,
      error.code || 'resend_verification_error'
    );
  }
}

// ---------------------------------------------------------------------------
// Sign In with Google
// ---------------------------------------------------------------------------

export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin + '/auth/callback',
      queryParams: {
        prompt: 'select_account',
      },
    },
  });

  if (error) {
    throw new AuthError(
      error.message,
      error.code || 'oauth_error'
    );
  }

  return data;
}