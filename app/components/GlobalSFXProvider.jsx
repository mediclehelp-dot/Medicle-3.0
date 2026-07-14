'use client';

import React, { useEffect, useRef } from 'react';

export default function GlobalSFXProvider() {
  const audioCtxRef = useRef(null);
  const lastHoverTime = useRef(0);

  const volumeRef = useRef(0.5);
  const isMutedRef = useRef(false);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
  };

  useEffect(() => {
    // 1. Sync settings on initial load
    const savedVol = localStorage.getItem('medicle_sfx_volume');
    const savedMuted = localStorage.getItem('medicle_sfx_muted');
    if (savedVol !== null) volumeRef.current = parseFloat(savedVol);
    if (savedMuted !== null) isMutedRef.current = savedMuted === 'true';

    // Set globally on window for easy access
    window.medicleVolume = volumeRef.current;
    window.medicleMuted = isMutedRef.current;

    // 2. Listen to custom event triggers from the navbar control widget
    const handleVolumeChange = (e) => {
      if (e.detail) {
        volumeRef.current = e.detail.volume;
        isMutedRef.current = e.detail.isMuted;
        window.medicleVolume = e.detail.volume;
        window.medicleMuted = e.detail.isMuted;
      }
    };

    window.addEventListener('medicle-sfx-volume-change', handleVolumeChange);
    return () => window.removeEventListener('medicle-sfx-volume-change', handleVolumeChange);
  }, []);

  const playSFX = (type) => {
    try {
      const activeVolume = isMutedRef.current ? 0 : volumeRef.current;
      if (activeVolume === 0) return; // Silent if volume is zero or muted

      initAudio();
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      
      const now = ctx.currentTime;
      
      switch (type) {
        case 'category-hover': {
          const playPluck = (time, pitch, vol) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(pitch, time);
            osc.frequency.exponentialRampToValueAtTime(pitch * 0.9, time + 0.06);
            
            gain.gain.setValueAtTime(vol * activeVolume, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.start(time);
            osc.stop(time + 0.07);
          };
          
          playPluck(now, 523.25, 0.012);        // C5
          playPluck(now + 0.045, 659.25, 0.010); // E5
          break;
        }
        case 'hover': {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1600, now);
          osc.frequency.exponentialRampToValueAtTime(1100, now + 0.025);
          
          gain.gain.setValueAtTime(0.008 * activeVolume, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.start(now);
          osc.stop(now + 0.03);
          break;
        }
        case 'click-primary': {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(380, now);
          osc.frequency.exponentialRampToValueAtTime(800, now + 0.04);
          
          gain.gain.setValueAtTime(0.07 * activeVolume, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.start(now);
          osc.stop(now + 0.06);
          break;
        }
        case 'click-secondary': {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(260, now);
          osc.frequency.exponentialRampToValueAtTime(160, now + 0.035);
          
          gain.gain.setValueAtTime(0.05 * activeVolume, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.start(now);
          osc.stop(now + 0.05);
          break;
        }
        case 'success': {
          const playChimeNode = (time, pitch, vol) => {
            const oscNode = ctx.createOscillator();
            const gainNode = ctx.createGain();
            
            oscNode.type = 'sine';
            oscNode.frequency.setValueAtTime(pitch, time);
            oscNode.frequency.exponentialRampToValueAtTime(pitch * 0.95, time + 0.12);
            
            gainNode.gain.setValueAtTime(vol * activeVolume, time);
            gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
            
            oscNode.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            oscNode.start(time);
            oscNode.stop(time + 0.13);
          };
          
          playChimeNode(now, 523.25, 0.04);       // C5
          playChimeNode(now + 0.05, 659.25, 0.04); // E5
          break;
        }
        default:
          break;
      }
    } catch (e) {
      console.warn('[GlobalSFX] Procedural synthesis execution failed:', e);
    }
  };

  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Find matching click targets
      const target = e.target.closest('button, a, [role="button"], input[type="range"]');
      if (!target) return;

      // Identify major action prompts or primary buttons for custom success feedback
      const isMajorPrompt = 
        target.classList.contains('primary') || 
        target.style.background === 'rgb(255, 255, 255)' ||
        target.textContent?.includes('Gimme') ||
        target.textContent?.includes('Bake') ||
        target.textContent?.includes('Start') ||
        target.textContent?.includes('Accept');

      if (isMajorPrompt) {
        playSFX('success');
      } else {
        playSFX('click-primary');
      }
    };

    const handleGlobalHover = (e) => {
      // Find target matching hover elements
      const target = e.target.closest('button, a, [role="button"], .card-hover, .terminology-row, .category-card-hover, input[type="range"]');
      if (!target) return;

      const timeNow = Date.now();
      // Throttle mouseenter triggers to prevent audio stutter
      if (timeNow - lastHoverTime.current > 180) {
        lastHoverTime.current = timeNow;
        if (target.classList.contains('category-card-hover')) {
          playSFX('category-hover');
        } else {
          playSFX('hover');
        }
      }
    };

    document.addEventListener('click', handleGlobalClick, { capture: true });
    // Use mouseover with capture to delegate hovers efficiently
    document.addEventListener('mouseover', handleGlobalHover, { capture: true });

    return () => {
      document.removeEventListener('click', handleGlobalClick, { capture: true });
      document.removeEventListener('mouseover', handleGlobalHover, { capture: true });
    };
  }, []);

  return null;
}
