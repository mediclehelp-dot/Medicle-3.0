'use client';
import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FloatingParticles = ({ count = 15, layered = false }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Memoize particles to prevent re-calculating random values on re-renders
  const particles = useMemo(() => {
    if (!mounted) return [];

    return Array.from({ length: count }).map((_, i) => {
      // 1. Base Configuration (Navbar Style)
      let config = {
        size: Math.random() * 2 + 1,
        startX: Math.random() * 100,
        startY: Math.random() * 100,
        moveY: -(Math.random() * 50 + 20),
        moveX: (Math.random() - 0.5) * 40,
        maxOpacity: Math.random() * 0.4 + 0.1,
        duration: Math.random() * 6 + 4,
        delay: Math.random() * 5,
        color: '#00d2ff',
        boxShadow: '0 0 8px #00d2ff'
      };

      // 2. Advanced Parallax Configuration (Homepage Style)
      if (layered) {
        const layer = i % 3; // Distribute particles across 3 depth layers
        const palette = ['#00d2ff', '#80e5ff', '#ffffff']; // Medicle core palette
        const color = palette[Math.floor(Math.random() * palette.length)];

        if (layer === 0) {
          // BACKGROUND LAYER: Smallest, faintest, slowest, least movement
          config = {
            ...config,
            size: Math.random() * 1 + 0.5,
            maxOpacity: Math.random() * 0.15 + 0.05,
            duration: Math.random() * 12 + 15, // 15 - 27s
            moveY: -(Math.random() * 30 + 15),
            moveX: (Math.random() - 0.5) * 20,
            color,
            boxShadow: `0 0 4px ${color}`
          };
        } else if (layer === 1) {
          // MIDDLE LAYER: Standard ambient dust
          config = {
            ...config,
            size: Math.random() * 1.5 + 1,
            maxOpacity: Math.random() * 0.25 + 0.1,
            duration: Math.random() * 10 + 10, // 10 - 20s
            moveY: -(Math.random() * 50 + 30),
            moveX: (Math.random() - 0.5) * 40,
            color,
            boxShadow: `0 0 6px ${color}`
          };
        } else {
          // FOREGROUND LAYER: Slightly larger, brighter, faster drift
          config = {
            ...config,
            size: Math.random() * 2 + 1.5,
            maxOpacity: Math.random() * 0.4 + 0.15,
            duration: Math.random() * 8 + 8, // 8 - 16s
            moveY: -(Math.random() * 80 + 50),
            moveX: (Math.random() - 0.5) * 60,
            color,
            boxShadow: `0 0 10px ${color}`
          };
        }
      }

      return config;
    });
  }, [count, layered]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, p.moveY],
            x: [0, p.moveX],
            opacity: [0, p.maxOpacity, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: p.delay,
          }}
          style={{
            position: 'absolute',
            bottom: `${p.startY}%`,
            left: `${p.startX}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: '50%',
            background: p.color,
            boxShadow: p.boxShadow,
            willChange: 'transform, opacity', // Force hardware acceleration
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;