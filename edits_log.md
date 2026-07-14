## Edit 1
**Instruction:** Replace the hardcoded radial-gradient with an optimized next/image background using Universe2.jpg and proper blending overlays.

```jsx
// TARGET
import React, { useRef } from 'react';
import Link from 'next/link';
// REPLACEMENT
import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
```

```jsx
// TARGET
        <section 
          className="relative w-full min-h-[100vh] flex flex-col items-center pt-32 px-6 overflow-hidden"
          style={{
            // Layer 1: The Deep Canvas
            background: 'radial-gradient(circle at 50% 50%, #0D151D 0%, #040507 70%, #020203 100%)'
          }}
        >
// REPLACEMENT
        <section 
          className="relative w-full min-h-[100vh] flex flex-col items-center pt-32 px-6 overflow-hidden"
        >
          {/* Layer 1: The Deep Canvas - Universe Image */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/Universe2.jpg" 
              alt="Universe Background" 
              fill
              className="object-cover object-top opacity-80"
              priority
            />
            {/* Blending gradients to merge the image seamlessly into the #050608 background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/30 via-transparent to-[#050608] z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(5,6,8,0.85)_100%)] z-10" />
          </div>
```

## Edit 2
**Instruction:** Change Universe2.jpg to universe2.jpg

```jsx
// TARGET
            <Image 
              src="/Universe2.jpg" 
              alt="Universe Background"
// REPLACEMENT
            <Image 
              src="/universe2.jpg" 
              alt="Universe Background"
```

## Edit 3
**Instruction:** Add a dark radial gradient vignette over the universe image at the bottom center, where the constellation sits, to improve contrast.

```jsx
// TARGET
            {/* Blending gradients to merge the image seamlessly into the #050608 background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/30 via-transparent to-[#050608] z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(5,6,8,0.85)_100%)] z-10" />
// REPLACEMENT
            {/* Blending gradients to merge the image seamlessly into the #050608 background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/50 via-[#050608]/10 to-[#050608] z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(5,6,8,0.9)_100%)] z-10" />
            {/* Targeted dark vignette specifically behind the constellation to make the glowing nodes pop */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,rgba(5,6,8,0.85)_0%,rgba(5,6,8,0)_45%)] z-10" />
```

