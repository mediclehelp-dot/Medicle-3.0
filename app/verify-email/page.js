'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import EmailVerificationPage from '../auth/EmailVerificationPage';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email') ?? '';

  return <EmailVerificationPage email={email} />;
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}