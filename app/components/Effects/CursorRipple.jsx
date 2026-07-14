"use client";

import React, { useEffect, useRef } from 'react';
import RippleCanvas from './RippleCanvas';
import RippleManager from './RippleSimulation';

const CursorRipple = ({ imageUrl }) => {
  const managerRef = useRef(new RippleManager());
  const lastSpawnTime = useRef(0);
  const spawnThrottleMs = 90;

  useEffect(() => {
    const handlePointerMove = (e) => {
      const now = performance.now();
      
      if (now - lastSpawnTime.current > spawnThrottleMs) {
        lastSpawnTime.current = now;
        
        const x = e.clientX / window.innerWidth;
        const y = 1.0 - (e.clientY / window.innerHeight);
        
        managerRef.current.addRipple(x, y);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: -1, // Pushed to the background to act as the environment texture
        overflow: 'hidden'
      }}
    >
      {/* Pass a screenshot or representative background of your site here */}
      <RippleCanvas manager={managerRef.current} imageUrl={imageUrl} />
    </div>
  );
};

export default CursorRipple;