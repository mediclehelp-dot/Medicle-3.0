import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';

// Routes that do NOT require authentication.
const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/signup',
  '/forgot-password',
  '/reset-password',
  '/verify-email',
  '/about',
  '/roadmap',
  '/contact',
  '/terms-of-service',
  '/privacy-policy',
  '/coming-soon',
];

// Routes that require auth but allow users who haven't completed onboarding.
const ONBOARDING_ALLOWED = ['/onboarding'];

function isPublic(pathname) {
  return PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + '/')
  );
}

function isOnboardingAllowed(pathname) {
  return ONBOARDING_ALLOWED.some(
    (route) => pathname === route || pathname.startsWith(route + '/')
  );
}

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // Skip static files, images, API routes, and auth callback.
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/auth/callback') ||
    pathname.includes('.') // static files (favicon, images, etc.)
  ) {
    return NextResponse.next();
  }

  let supabaseResponse = NextResponse.next({
    request: { headers: request.headers },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
          });
          supabaseResponse = NextResponse.next({
            request: { headers: request.headers },
          });
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // Refresh the session — this keeps the auth cookie alive.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Public routes — allow everyone.
  if (isPublic(pathname)) {
    return supabaseResponse;
  }

  // Not authenticated — redirect to login.
  if (!user) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Authenticated — check onboarding status for protected routes.
  if (!isOnboardingAllowed(pathname)) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('username, completed_onboarding')
      .eq('id', user.id)
      .maybeSingle();

    if (!profile?.completed_onboarding || !profile?.username) {
      const onboardingUrl = new URL('/onboarding', request.url);
      return NextResponse.redirect(onboardingUrl);
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    // Match all routes except static files and API internals.
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
};
