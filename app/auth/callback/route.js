import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '../../../lib/supabase/server';

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');

  if (code) {
    try {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        console.error('Verification failed:', error);
        return NextResponse.redirect(`${origin}/login?error=oauth`);
      }

      const user = data.user;
      if (user) {
        // Check if user already has a profile row.
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('id, username, completed_onboarding')
          .eq('id', user.id)
          .maybeSingle();

        if (profileError) {
          console.error('Profile check error:', profileError);
        }

        if (!profile) {
          // Create profile for new Google user — onboarding not yet completed.
          const { error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: user.id,
              email: user.email,
              full_name: user.user_metadata?.full_name || user.user_metadata?.name || '',
              avatar_url: user.user_metadata?.avatar_url || user.user_metadata?.picture || '',
              provider: 'google',
              completed_onboarding: false,
              created_at: new Date().toISOString(),
            });

          if (insertError) {
            console.error('Failed to create profile row:', insertError);
          }

          // New user → needs onboarding
          return NextResponse.redirect(`${origin}/onboarding`);
        }

        // Existing user — check if onboarding is complete.
        if (!profile.completed_onboarding || !profile.username) {
          return NextResponse.redirect(`${origin}/onboarding`);
        }

        // Returning user with completed onboarding → homepage.
        return NextResponse.redirect(`${origin}/`);
      }

      // Fallback: user object was null but no error — go to homepage.
      return NextResponse.redirect(`${origin}/`);
    } catch (err) {
      console.error('Unexpected callback error:', err);
      return NextResponse.redirect(`${origin}/login?error=oauth`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=oauth`);
}
