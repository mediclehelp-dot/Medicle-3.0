'use client';

import dynamic from 'next/dynamic';

// Dynamically import the 3D Canvas component with SSR disabled
// This prevents React hydration mismatches because the WebGL canvas relies on browser APIs.
const HeroIllustration3D = dynamic(() => import('./HeroIllustration3D'), {
  ssr: false,
});

export default function HeroIllustration({ type }) {
  return <HeroIllustration3D type={type} />;
}
