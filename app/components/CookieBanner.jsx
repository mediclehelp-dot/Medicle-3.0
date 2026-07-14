'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X, Check, Settings, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { hasAcceptedConsent, acceptConsent } from '../services/cookieService';

const ACCENT = '#00d2ff';
const WARMTINT = '#ff9f43';
const BORDER_COLOR = 'rgba(255, 255, 255, 0.08)';
const TEXT_MUTED = 'rgba(255, 255, 255, 0.5)';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const { user } = useAuth();
  
  // Recipe Tier:
  // 1 = Essential Only (Just Crumbs 🍪)
  // 2 = Balanced (Perfect Blend 🥛 - Essential + Analytics)
  // 3 = Ultimate (Double Choc-Chip 🚀 - Essential + Analytics + Personalization)
  const [recipeTier, setRecipeTier] = useState(2);
  const [crumbs, setCrumbs] = useState([]);

  useEffect(() => {
    if (hasAcceptedConsent()) {
      return;
    }
    // Pops up on every initial site load and full page reload
    const timer = setTimeout(() => setIsVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Web Audio API Procedural Cookie Crunch Synthesizer
  const playCookieCrunch = () => {
    try {
      const isMuted = typeof window !== 'undefined' && window.medicleMuted;
      const globalVol = typeof window !== 'undefined' && typeof window.medicleVolume === 'number' ? window.medicleVolume : 0.5;
      const activeVolume = isMuted ? 0 : globalVol;
      if (activeVolume === 0) return;

      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;

      // Helper to generate a tiny crispy noise burst
      const playBurst = (time, duration, volume, filterFreq) => {
        const bufferSize = ctx.sampleRate * duration;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        
        // Populate buffer with random white noise
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(filterFreq, time);
        filter.Q.value = 4.0;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(volume * activeVolume, time);
        gainNode.gain.exponentialRampToValueAtTime(0.005 * activeVolume, time + duration - 0.005);

        source.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        source.start(time);
        source.stop(time + duration);
      };

      // Play 3 overlapping crispy crunch bursts (simulating biscuit fragmentation)
      playBurst(now, 0.05, 0.16, 2000);        // Initial bite
      playBurst(now + 0.03, 0.04, 0.12, 1800); // Fracture 1
      playBurst(now + 0.07, 0.06, 0.08, 2200); // Fracture 2

      // Play a clean, high-frequency "cute chime pop" at the tail end
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, now + 0.08); // B5 note
      osc.frequency.exponentialRampToValueAtTime(493.88, now + 0.22); // Slide down to B4

      oscGain.gain.setValueAtTime(0, now);
      oscGain.gain.linearRampToValueAtTime(0.06 * activeVolume, now + 0.08);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);

      osc.start(now + 0.04);
      osc.stop(now + 0.25);
    } catch (e) {
      console.warn('Procedural cookie crunch synthesis failed:', e);
    }
  };

  const handleAcceptAll = async () => {
    const preferences = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true
    };
    await acceptConsent(user, preferences);
    
    playCookieCrunch();
    triggerCrumbExplosion();
    setTimeout(() => setIsVisible(false), 600);
  };

  const handleAcceptSelection = async () => {
    const preferences = {
      necessary: true,
      analytics: recipeTier >= 2,
      marketing: false,
      functional: recipeTier >= 3
    };
    await acceptConsent(user, preferences);

    playCookieCrunch();
    triggerCrumbExplosion();
    setTimeout(() => setIsVisible(false), 600);
  };

  const handleDeclineAll = () => {
    setIsVisible(false);
  };

  // Fun Interaction: Crumb Explosion effect
  const triggerCrumbExplosion = () => {
    const newCrumbs = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 100 - 40,
      scale: Math.random() * 0.6 + 0.4,
      rotation: Math.random() * 360
    }));
    setCrumbs(newCrumbs);
  };

  const handleCookieClick = () => {
    playCookieCrunch();
    triggerCrumbExplosion();
  };

  // Maps recipe tiers to text details
  const getTierDetails = (tier) => {
    switch (tier) {
      case 1:
        return {
          title: "Essential Cookies",
          description: "Strictly necessary cookies required for the website to function properly. Cannot be disabled.",
          badge: "Essential"
        };
      case 2:
        return {
          title: "Functional & Analytics",
          description: "Essential cookies plus analytics to help us understand how you use the site and improve performance.",
          badge: "Recommended"
        };
      case 3:
      default:
        return {
          title: "All Cookies",
          description: "Includes essential, analytics, and personalization cookies to provide a fully tailored experience.",
          badge: "Max Performance"
        };
    }
  };

  const currentTier = getTierDetails(recipeTier);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 120 }}
          transition={{ type: 'spring', stiffness: 180, damping: 22 }}
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            width: '100%',
            background: 'rgba(5, 7, 12, 0.88)',
            backdropFilter: 'blur(30px)',
            WebkitBackdropFilter: 'blur(30px)',
            borderTop: `1px solid ${BORDER_COLOR}`,
            borderLeft: 'none',
            borderRight: 'none',
            borderBottom: 'none',
            borderTopLeftRadius: '28px',
            borderTopRightRadius: '28px',
            color: '#ffffff',
            padding: '2rem 3rem',
            boxShadow: '0 -25px 60px rgba(0, 0, 0, 0.85), 0 0 40px rgba(0, 210, 255, 0.03)',
            zIndex: 99999,
            display: 'flex',
            justifyContent: 'center',
            fontFamily: '"Inter", "Manrope", sans-serif',
          }}
        >
          {/* Max-Width Inner Container */}
          <div style={{
            width: '100%',
            maxWidth: '1200px',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.4rem',
            position: 'relative'
          }}>
            
            {/* Crumb Particles Canvas */}
            {crumbs.map((crumb) => (
              <motion.span
                key={crumb.id}
                initial={{ x: 0, y: 0, opacity: 1, scale: crumb.scale }}
                animate={{ x: crumb.x, y: crumb.y, opacity: 0, rotate: crumb.rotation }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  fontSize: Math.random() > 0.5 ? '10px' : '6px',
                  color: '#d4a373',
                  pointerEvents: 'none',
                  zIndex: 100000
                }}
              >
                ●
              </motion.span>
            ))}

            {/* Main banner structure */}
            <div style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '3rem',
              flexWrap: 'wrap'
            }}>
              
              {/* Left Column: Info & Cookie Visualizer */}
              <div style={{ flex: 1, minWidth: '300px', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                
                {/* Interactive Dynamic Cookie Visualizer */}
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  onClick={handleCookieClick}
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: `1px solid ${BORDER_COLOR}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    cursor: 'pointer',
                    position: 'relative',
                    boxShadow: recipeTier === 3 ? '0 0 20px rgba(0, 210, 255, 0.1)' : 'none',
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  {/* Dynamic Cookie Vector Rendering based on selected recipe tier */}
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.3s ease' }}>
                    <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5Z" stroke={recipeTier === 3 ? ACCENT : '#ffffff'} fill="rgba(255,255,255,0.02)" />
                    {/* Chocolate Chips appear dynamically based on recipe tier slider */}
                    {recipeTier >= 1 && <circle cx="8" cy="14" r="1" fill="#d4a373" stroke="none" />}
                    {recipeTier >= 2 && (
                      <>
                        <circle cx="12" cy="10" r="1.2" fill="#d4a373" stroke="none" />
                        <circle cx="16" cy="15" r="1" fill="#d4a373" stroke="none" />
                      </>
                    )}
                    {recipeTier >= 3 && (
                      <>
                        <circle cx="8" cy="8" r="1" fill={ACCENT} stroke="none" />
                        <circle cx="13" cy="16" r="1.1" fill={ACCENT} stroke="none" />
                        <circle cx="12" cy="13" r="0.8" fill={ACCENT} stroke="none" />
                      </>
                    )}
                  </svg>

                  {/* Tiny sparkles for max cookie performance level */}
                  {recipeTier === 3 && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      style={{ position: 'absolute', top: '-4px', right: '-4px', fontSize: '10px' }}
                    >
                      ✨
                    </motion.div>
                  )}
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
                    <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
                      Cookie Preferences
                    </h4>
                    <span style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: `1px solid ${BORDER_COLOR}`,
                      color: TEXT_MUTED,
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      padding: '0.15rem 0.50rem',
                      borderRadius: '100px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em'
                    }}>
                      Privacy Settings
                    </span>
                  </div>
                  <p style={{
                    margin: 0,
                    fontSize: '0.85rem',
                    color: TEXT_MUTED,
                    lineHeight: 1.5,
                    fontWeight: 300,
                    maxWidth: '820px'
                  }}>
                    We use cookies to improve your experience, analyze site usage, and assist in our marketing efforts. Please select your preferences below.
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive Customizer Slider & Actions */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.8rem',
                flexWrap: 'wrap',
                alignSelf: 'center'
              }}>
                
                {/* Interactive Slider */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', minWidth: '200px' }}>
                  <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 600 }}>
                    <span style={{ color: TEXT_MUTED }}>Privacy level:</span>
                    <span style={{ color: recipeTier === 3 ? ACCENT : '#ffffff' }}>{currentTier.title}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="3"
                    step="1"
                    value={recipeTier}
                    onChange={(e) => setRecipeTier(Number(e.target.value))}
                    style={{
                      width: '100%',
                      height: '4px',
                      background: 'rgba(255,255,255,0.1)',
                      borderRadius: '2px',
                      outline: 'none',
                      cursor: 'pointer',
                      accentColor: recipeTier === 3 ? ACCENT : '#ffffff'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                  <button 
                    onClick={() => setShowPreferences(!showPreferences)}
                    style={{
                      background: 'transparent',
                      border: `1px solid ${BORDER_COLOR}`,
                      borderRadius: '100px',
                      color: '#ffffff',
                      padding: '0.65rem 1.2rem',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderColor = BORDER_COLOR;
                    }}
                  >
                    <Settings size={13} />
                    {showPreferences ? 'Hide Info' : 'Manage Settings'}
                  </button>

                  <button 
                    onClick={handleAcceptSelection}
                    style={{
                      background: '#ffffff',
                      border: 'none',
                      borderRadius: '100px',
                      color: '#000000',
                      padding: '0.65rem 1.5rem',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.2)'}
                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                  >
                    Save Preferences <Check size={14} />
                  </button>
                </div>

              </div>

            </div>

            {/* Expandable Preferences Settings Drawer */}
            <AnimatePresence>
              {showPreferences && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{
                    paddingTop: '1.2rem',
                    borderTop: `1px solid ${BORDER_COLOR}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}>
                    {/* Active recipe description block */}
                    <div style={{
                      padding: '1.2rem 1.6rem',
                      background: 'rgba(255,255,255,0.01)',
                      borderRadius: '16px',
                      border: `1px solid ${BORDER_COLOR}`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '2rem'
                    }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                          <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>{currentTier.title}</span>
                          <span style={{
                            background: recipeTier === 3 ? 'rgba(0, 210, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                            color: recipeTier === 3 ? ACCENT : TEXT_MUTED,
                            fontSize: '0.65rem',
                            fontWeight: 600,
                            padding: '0.1rem 0.4rem',
                            borderRadius: '100px',
                            textTransform: 'uppercase'
                          }}>
                            {currentTier.badge}
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.78rem', color: TEXT_MUTED, lineHeight: 1.5 }}>
                          {currentTier.description}
                        </p>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '0.6rem', flexShrink: 0 }}>
                        <span style={{ fontSize: '0.75rem', padding: '0.3rem 0.7rem', borderRadius: '6px', background: 'rgba(255,255,255,0.03)', border: `1px solid ${BORDER_COLOR}`, opacity: recipeTier >= 1 ? 1 : 0.2 }}>
                          Essential keys
                        </span>
                        <span style={{ fontSize: '0.75rem', padding: '0.3rem 0.7rem', borderRadius: '6px', background: 'rgba(255,255,255,0.03)', border: `1px solid ${BORDER_COLOR}`, opacity: recipeTier >= 2 ? 1 : 0.2 }}>
                          Analytics logs
                        </span>
                        <span style={{ fontSize: '0.75rem', padding: '0.3rem 0.7rem', borderRadius: '6px', background: 'rgba(255,255,255,0.03)', border: `1px solid ${BORDER_COLOR}`, opacity: recipeTier >= 3 ? 1 : 0.2 }}>
                          Personalization
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
