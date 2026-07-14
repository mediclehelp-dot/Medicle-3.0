'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  LayoutDashboard,
  User,
  FileText,
  ShieldCheck,
  LogOut,
  ChevronDown,
  ChevronRight,
  UserCircle,
  BookOpen,
  Brain,
  ClipboardList,
  Stethoscope,
  FolderOpen,
  ArrowRight,
  Flame,
  Clock,
  Sparkles,
  Target
} from 'lucide-react';
import { useAuth } from "@/app/hooks/useAuth";
import { signOut } from '@/app/services/authService';
import { supabase } from "@/lib/supabase/client";
import Sidebar, { SidebarToggle } from '@/app/components/sidebar';

// ============================================================
// Custom Inline Icons (Bypassing lucide-react version issues)
// ============================================================
const InstagramIcon = ({ size = 24, strokeWidth = 2, style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
  </svg>
);

const YoutubeIcon = ({ size = 24, strokeWidth = 2, style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

// ============================================================
// Cinematic Light Beam
// ============================================================
const CinematicBeam = ({ visible, isActive }) => {
  const intensity = isActive ? 1.2 : 1.0;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          exit={{ opacity: 0, scaleX: 1 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute', bottom: '-10px', left: '0', width: '100%', height: '2px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 0,
          }}
        >
          <div style={{ position: 'absolute', width: '100%', height: '8px', background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0, 210, 255, ${0.35 * intensity}) 0%, transparent 100%)`, filter: 'blur(2px)' }} />
          <div style={{ position: 'absolute', width: '100%', height: '2px', background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0, 210, 255, ${0.7 * intensity}) 0%, transparent 100%)` }} />
          <div style={{ position: 'absolute', width: '100%', height: '1px', background: `linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, ${0.15 * intensity}) 35%, rgba(255, 255, 255, ${0.6 * intensity}) 50%, rgba(255, 255, 255, ${0.15 * intensity}) 65%, transparent 100%)` }} />
          <div style={{ position: 'absolute', width: '40%', height: '1px', background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255, 255, 255, ${1 * intensity}) 0%, transparent 100%)` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ============================================================
// Custom Volume Icons (Procedural Web Audio Control)
// ============================================================
const Volume2Icon = ({ size = 16, style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
  </svg>
);

const VolumeXIcon = ({ size = 16, style }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <line x1="23" y1="9" x2="17" y2="15"></line>
    <line x1="17" y1="9" x2="23" y2="15"></line>
  </svg>
);

const CookieIcon = ({ size = 16, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={style}>
    <path d="M12 2c5.522 0 10 4.477 10 10s-4.478 10-10 10S2 17.523 2 12 6.478 2 12 2Z" fill="#ffb86c" stroke="#d4a373" />
    <circle cx="8" cy="12" r="1.1" fill="#4e3629" stroke="none" />
    <circle cx="12" cy="8" r="1.1" fill="#4e3629" stroke="none" />
    <circle cx="16" cy="12" r="1.3" fill="#4e3629" stroke="none" />
    <circle cx="12" cy="16" r="1.1" fill="#4e3629" stroke="none" />
  </svg>
);

const BrokenCookieIcon = ({ size = 16, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={style}>
    <path d="M10 2C5.58 2 2 5.58 2 10c0 3.07 1.73 5.73 4.28 7.07L9.5 13.5l-2.5-3.5L9.5 7 7.5 2.5C8.3 2.18 9.13 2 10 2Z" fill="#ffb86c" stroke="#d4a373" />
    <path d="M14 2c-.87 0-1.7.18-2.5.5L13.5 7l-2.5 3 2.5 3.5-3.22 3.57C12.87 21.2 13.9 22 15 22c4.42 0 8-3.58 8-8c0-4.42-3.58-8-8-8Z" fill="#ffb86c" stroke="#d4a373" />
    <circle cx="5" cy="10" r="1.1" fill="#4e3629" stroke="none" />
    <circle cx="18" cy="10" r="1.3" fill="#4e3629" stroke="none" />
  </svg>
);

const ACCENT = '#00d2ff';
const TEXT_MUTED = 'rgba(255, 255, 255, 0.5)';

const playSynthTone = (type) => {
  try {
    const isMuted = typeof window !== 'undefined' && window.medicleMuted;
    const globalVol = typeof window !== 'undefined' && typeof window.medicleVolume === 'number' ? window.medicleVolume : 0.5;
    const activeVolume = isMuted ? 0 : globalVol;
    if (activeVolume === 0) return;

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'select') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.08 * activeVolume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
      gain.gain.setValueAtTime(0.08 * activeVolume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } else if (type === 'hover') {
      // Extremely soft, cute high-pitched bubble pop sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1100, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.012 * activeVolume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    }
  } catch (e) {}
};

const formatRole = (role) => {
  if (!role) return 'Student';
  const r = role.toLowerCase();
  if (r === 'junior-clinician' || r === 'junior_clinician') return 'Junior Clinician';
  if (r === 'senior-clinician' || r === 'senior_clinician') return 'Senior Clinician';
  return r.charAt(0).toUpperCase() + r.slice(1).replace(/[-_]/g, ' ');
};

const NavbarVolumeControl = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const savedVol = localStorage.getItem('medicle_sfx_volume');
    const savedMuted = localStorage.getItem('medicle_sfx_muted');
    if (savedVol !== null) setVolume(parseFloat(savedVol));
    if (savedMuted !== null) setIsMuted(savedMuted === 'true');

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const updateVolume = (newVol, newMuted) => {
    setVolume(newVol);
    setIsMuted(newMuted);
    localStorage.setItem('medicle_sfx_volume', newVol);
    localStorage.setItem('medicle_sfx_muted', newMuted ? 'true' : 'false');
    window.dispatchEvent(new CustomEvent('medicle-sfx-volume-change', {
      detail: { volume: newVol, isMuted: newMuted }
    }));
  };

  const handleSliderChange = (e) => {
    const newVol = parseFloat(e.target.value);
    const newMuted = newVol === 0;
    updateVolume(newVol, newMuted);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    const nextVol = (nextMuted === false && volume === 0) ? 0.5 : volume;
    updateVolume(nextVol, nextMuted);
  };

  const currentVolume = isMuted ? 0 : volume;

  const getVolumeStatusText = () => {
    if (currentVolume === 0) return "Muted (Cookie Broken! 💔)";
    if (currentVolume < 0.35) return "Whisper Mode (Just crumbs 🍪)";
    if (currentVolume < 0.75) return "Balanced Blend (Tasty! 🥛)";
    return "Crunchy Blast (Full cookie! 🚀)";
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        userSelect: 'none',
        marginLeft: '4px'
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: isOpen ? 'rgba(0, 210, 255, 0.08)' : 'transparent',
          border: `1px solid ${isOpen ? 'rgba(0, 210, 255, 0.15)' : 'transparent'}`,
          color: isOpen ? '#00d2ff' : 'rgba(255,255,255,0.5)',
          cursor: 'pointer',
          padding: '6px 8px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s',
          outline: 'none'
        }}
        onMouseEnter={(e) => {
          if (!isOpen) {
            e.currentTarget.style.color = '#fff';
            e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
          }
        }}
        onMouseLeave={(e) => {
          if (!isOpen) {
            e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
            e.currentTarget.style.background = 'transparent';
          }
        }}
      >
        {currentVolume === 0 ? <VolumeXIcon size={16} /> : <Volume2Icon size={16} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              top: '40px',
              left: '-20px',
              width: '260px',
              background: 'rgba(12, 14, 24, 0.88)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '20px',
              padding: '1.4rem',
              boxShadow: '0 15px 40px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 210, 255, 0.03)',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              fontFamily: '"Inter", system-ui, sans-serif'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>
                Website Sound Effects
              </span>
              <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)' }}>
                Mix or toggle interface sounds
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '6px 10px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.04)' }}>
              <span style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.7)', fontWeight: 550 }}>
                {isMuted ? 'Volume: Muted' : `Volume: ${Math.round(volume * 100)}%`}
              </span>
              <button 
                onClick={handleToggleMute}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '6px',
                  padding: '3px 8px',
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  color: isMuted ? ACCENT : '#ffffff',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
              >
                {isMuted ? 'Turn On' : 'Turn Off'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', position: 'relative', marginTop: '0.2rem' }}>
              <div style={{ position: 'relative', height: '24px', display: 'flex', alignItems: 'center' }}>
                <div style={{
                  width: '100%',
                  height: '4px',
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: '2px',
                  position: 'relative',
                  pointerEvents: 'none'
                }}>
                  <div style={{
                    width: `${currentVolume * 100}%`,
                    height: '100%',
                    background: currentVolume === 0 ? 'rgba(255,255,255,0.05)' : 'linear-gradient(90deg, #00d2ff, #00bcff)',
                    borderRadius: '2px'
                  }} />

                  <div style={{
                    position: 'absolute',
                    left: `calc(${currentVolume * 100}% - 10px)`,
                    top: '-8px',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'none',
                    transition: 'left 0.05s ease-out'
                  }}>
                    {currentVolume === 0 ? <BrokenCookieIcon size={16} /> : <CookieIcon size={16} />}
                  </div>
                </div>

                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={currentVolume}
                  onChange={handleSliderChange}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    opacity: 0,
                    cursor: 'pointer',
                    margin: 0,
                    padding: 0
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.2rem' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: currentVolume === 0 ? '#ff4b4b' : ACCENT }}>
                {getVolumeStatusText()}
              </div>
              <div style={{ fontSize: '0.72rem', color: TEXT_MUTED, lineHeight: 1.45, fontWeight: 300 }}>
                Adjust the volume to mix real-time procedural plucks, clicks, and success chimes.
              </div>
            </div>

            <div style={{
              marginTop: '0.4rem',
              paddingTop: '0.8rem',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.68rem',
              color: 'rgba(255,255,255,0.3)',
              fontWeight: 400
            }}>
              <span>🔊</span>
              <span>Web Audio procedural synthesizer</span>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ============================================================
// Custom Premium Medicle Logo Component
// ============================================================
const MedicleLogo = () => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28, mass: 0.75 }}
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', willChange: 'transform' }}
    >
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" shapeRendering="geometricPrecision" style={{ display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id="medicle-main-grad" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#00d2ff" />
          </linearGradient>
          <radialGradient id="medicle-highlight" cx="8" cy="8" r="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
            <stop offset="35%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          <radialGradient id="medicle-depth" cx="20" cy="20" r="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(0,150,200,0.12)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
          <filter id="medicle-glow-ambient" x="-120%" y="-120%" width="340%" height="340%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="medicle-glow-mid" x="-80%" y="-80%" width="260%" height="260%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter id="medicle-glow-close" x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="2" />
          </filter>
          <filter id="ecg-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#0099cc" floodOpacity="0.35" />
          </filter>
        </defs>
        <motion.circle cx="14" cy="14" r="9" fill="#00d2ff" animate={{ opacity: isHovered ? 0.2 : 0.1 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} filter="url(#medicle-glow-ambient)" />
        <motion.circle cx="14" cy="14" r="9" fill="#80e5ff" animate={{ opacity: isHovered ? 0.3 : 0.15 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} filter="url(#medicle-glow-mid)" />
        <motion.circle cx="14" cy="14" r="9" fill="#00d2ff" animate={{ opacity: isHovered ? 0.45 : 0.25 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} filter="url(#medicle-glow-close)" />
        <circle cx="14" cy="14" r="9" fill="url(#medicle-main-grad)" />
        <circle cx="14" cy="14" r="9" fill="url(#medicle-depth)" />
        <circle cx="14" cy="14" r="9" fill="url(#medicle-highlight)" />
        <motion.path
          d="M 6 14 L 8.5 14 L 9.5 12.8 L 10.5 14 L 11 14.8 L 12 7.5 L 13 20 L 14 14 L 15.5 12.5 L 17 14 L 22 14"
          stroke="#FFFFFF"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter="url(#ecg-shadow)"
          animate={{ strokeWidth: isHovered ? 1.5 : 1.35, opacity: isHovered ? 1 : 0.95 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </motion.div>
  );
};

// ============================================================
// Floating Cyan Particles
// ============================================================
const FloatingParticles = () => {
  const particles = Array.from({ length: 15 });
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {particles.map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -Math.random() * 50 - 20],
            x: [0, (Math.random() - 0.5) * 40],
            opacity: [0, Math.random() * 0.4 + 0.1, 0],
          }}
          transition={{
            duration: Math.random() * 6 + 4,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 5,
          }}
          style={{
            position: 'absolute',
            bottom: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            borderRadius: '50%',
            background: '#00d2ff',
            boxShadow: '0 0 8px #00d2ff',
          }}
        />
      ))}
    </div>
  );
};

// ============================================================
// Quick Access Capsule Component
// ============================================================
const QuickAccessCapsule = ({ icon: Icon, title, onClick, fullWidth }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -2 }}
      style={{
        position: 'relative',
        width: '100%',
        gridColumn: fullWidth ? 'span 2' : 'span 1',
        padding: '0.75rem 1rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
        background: isHovered ? 'rgba(0, 210, 255, 0.08)' : 'rgba(255, 255, 255, 0.02)',
        border: `1px solid ${isHovered ? 'rgba(0, 210, 255, 0.25)' : 'rgba(255, 255, 255, 0.05)'}`,
        borderRadius: '14px',
        cursor: 'pointer',
        overflow: 'hidden',
        boxShadow: isHovered ? '0 8px 20px rgba(0,0,0,0.3), inset 0 0 12px rgba(0,210,255,0.05)' : 'none',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {isHovered && (
        <motion.div 
          initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 0.6, ease: 'easeOut' }} 
          style={{ position: 'absolute', top: 0, bottom: 0, width: '40%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)', transform: 'skewX(-20deg)', pointerEvents: 'none', zIndex: 0 }} 
        />
      )}
      <Icon size={16} color={isHovered ? '#00d2ff' : 'rgba(255,255,255,0.6)'} style={{ position: 'relative', zIndex: 1, filter: isHovered ? 'drop-shadow(0 0 6px rgba(0,210,255,0.6))' : 'none', transition: 'all 0.3s ease' }} />
      <span style={{ position: 'relative', zIndex: 1, fontSize: '0.85rem', fontWeight: isHovered ? '500' : '400', color: isHovered ? '#ffffff' : 'rgba(255,255,255,0.8)', transition: 'all 0.3s ease' }}>
        {title}
      </span>
    </motion.button>
  );
};

// ============================================================
// Interactive Profile Card (For Dashboard/Profile in Dropdown)
// ============================================================
const InteractiveProfileCard = ({ icon: Icon, title, subtitle, color, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      animate={{ y: isHovered ? -2 : 0 }}
      style={{
        cursor: 'pointer', padding: '1rem', borderRadius: '16px', overflow: 'hidden', position: 'relative',
        background: isHovered ? `linear-gradient(135deg, ${color}15 0%, rgba(255,255,255,0.04) 100%)` : 'rgba(255,255,255,0.02)',
        border: `1px solid ${isHovered ? color + '50' : 'rgba(255,255,255,0.05)'}`,
        boxShadow: isHovered ? `0 8px 24px rgba(0,0,0,0.4), inset 0 0 16px ${color}15` : 'none',
        transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', gap: '0.5rem'
      }}
    >
      {isHovered && (
        <motion.div 
          initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1, ease: 'easeOut' }} 
          style={{ position: 'absolute', top: 0, bottom: 0, width: '40%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)', transform: 'skewX(-20deg)', pointerEvents: 'none', zIndex: 0 }} 
        />
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', position: 'relative', zIndex: 1 }}>
        <Icon size={18} color={color} style={{ filter: isHovered ? `drop-shadow(0 0 8px ${color})` : 'none', transition: 'all 0.3s ease' }} />
        <span style={{ fontSize: '0.95rem', fontWeight: '600', color: '#ffffff' }}>{title}</span>
      </div>
      <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', position: 'relative', zIndex: 1 }}>
        {subtitle}
      </span>
    </motion.div>
  );
};

// ============================================================
// NavLink Component
// ============================================================
const NavLink = ({ href, children, pathname }) => {
  const isActive = pathname === href;
  const [isHovered, setIsHovered] = useState(false);
  const showBeam = isActive || isHovered;

  return (
    <div style={{ position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        {showBeam && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.88rem', fontWeight: 400, fontFamily: '"Inter", "Manrope", "General Sans", system-ui, sans-serif',
              letterSpacing: '0.06em', color: '#00d2ff', filter: 'blur(5px)', opacity: isActive ? 0.3 : 0.2,
              pointerEvents: 'none', zIndex: 0, whiteSpace: 'nowrap',
            }}
          >
            {children}
          </div>
        )}
        <Link
          href={href}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            position: 'relative', zIndex: 1, background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '0.88rem', fontWeight: isActive ? 400 : (isHovered ? 400 : 300), textDecoration: 'none',
            letterSpacing: '0.06em', fontFamily: '"Inter", "Manrope", "General Sans", system-ui, sans-serif',
            display: 'inline-block', padding: '0',
          }}
        >
          <span style={{
            background: showBeam ? 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)' : 'none',
            WebkitBackgroundClip: showBeam ? 'text' : 'unset',
            backgroundClip: showBeam ? 'text' : 'unset',
            color: showBeam ? 'transparent' : 'rgba(255, 255, 255, 0.65)',
            transition: 'color 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          }}>
            {children}
          </span>
        </Link>
      </div>
      <CinematicBeam visible={showBeam} isActive={isActive} />
    </div>
  );
};

// ============================================================
// Premium Navigation Profile Item
// ============================================================
const PremiumNavItem = ({ icon: Icon, label, onClick, isActive, isDanger }) => {
  const [isHovered, setIsHovered] = useState(false);
  const accent = isDanger ? '255, 100, 100' : '0, 210, 255';
  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative', width: '100%', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.8rem',
        background: isActive ? `linear-gradient(135deg, rgba(${accent}, 0.18) 0%, rgba(${accent}, 0.08) 100%)` : isHovered ? `linear-gradient(135deg, rgba(${accent}, 0.12) 0%, rgba(255,255,255,0.04) 100%)` : 'rgba(255,255,255,0.015)',
        border: isActive ? `1.5px solid rgba(${accent}, 0.4)` : isHovered ? `1px solid rgba(${accent}, 0.25)` : '1px solid rgba(255,255,255,0.05)',
        borderRadius: '12px', color: isDanger ? 'rgba(255, 110, 110, 0.85)' : 'rgba(255,255,255,0.75)', fontSize: '0.88rem', fontFamily: 'inherit', cursor: 'pointer', overflow: 'hidden',
        boxShadow: isActive ? `0 8px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(${accent}, 0.1) inset, 0 1px 0 rgba(255,255,255,0.08) inset, inset 0 0 20px rgba(${accent}, 0.06)` : isHovered ? `0 6px 16px rgba(0,0,0,0.25), 0 0 0 1px rgba(${accent}, 0.08) inset, 0 1px 0 rgba(255,255,255,0.06) inset` : '0 2px 6px rgba(0,0,0,0.15), 0 1px 0 rgba(255,255,255,0.03) inset',
        transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)', fontWeight: isActive ? '600' : '500',
      }}
    >
      {isActive && <div style={{ position: 'absolute', inset: 0, borderRadius: '12px', boxShadow: `inset 0 0 16px rgba(${accent}, 0.08)`, pointerEvents: 'none', zIndex: 0 }} />}
      {(isActive || isHovered) && (
        <motion.div initial={{ x: '-120%' }} animate={{ x: isHovered ? '100%' : '-120%' }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: `linear-gradient(100deg, transparent 20%, rgba(${accent}, 0.12) 45%, transparent 65%)`, pointerEvents: 'none', zIndex: 0 }} />
      )}
      <motion.div
        animate={{ scale: isHovered ? 1.1 : 1, color: isActive ? (isDanger ? '#ff8c8c' : '#5fe0ff') : isHovered ? (isDanger ? '#ff7a7a' : '#5fe0ff') : (isDanger ? 'rgba(255, 110, 110, 0.85)' : 'rgba(255,255,255,0.6)'), filter: (isActive || isHovered) ? `drop-shadow(0 0 8px rgba(${accent}, 0.5))` : 'drop-shadow(0 0 0px transparent)' }}
        transition={{ type: 'spring', stiffness: 380, damping: 22 }}
        style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', flexShrink: 0 }}
      >
        <Icon size={17} strokeWidth={1.7} />
      </motion.div>
      <motion.span
        animate={{ color: isActive ? (isDanger ? '#ff8c8c' : '#ffffff') : isHovered ? (isDanger ? '#ff8c8c' : '#ffffff') : (isDanger ? 'rgba(255, 110, 110, 0.85)' : 'rgba(255,255,255,0.75)'), textShadow: (isActive || isHovered) ? `0 0 10px rgba(${accent}, 0.3)` : 'none' }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'relative', zIndex: 1 }}
      >
        {label}
      </motion.span>
    </motion.button>
  );
};

// ============================================================
// Main Navbar Component
// ============================================================
export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const navRef = useRef(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [learnHovered, setLearnHovered] = useState(false);
  const [contactHovered, setContactHovered] = useState(false);
  const [profileHovered, setProfileHovered] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [emailCardHovered, setEmailCardHovered] = useState(false);
  const [instaHovered, setInstaHovered] = useState(false);
  const [youtubeHovered, setYoutubeHovered] = useState(false);
  const [continueHovered, setContinueHovered] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const { user, loading } = useAuth();
  
  // Quick Stats state
  const [quickStats, setQuickStats] = useState({
    flashcards: 0,
    topics: 0,
    streak: 0
  });
  const [statsLoading, setStatsLoading] = useState(true);

  // Avatar state
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [avatarError, setAvatarError] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  
  // Custom states for dynamic clinician category and syllabus progress
  const [educationStatus, setEducationStatus] = useState('student');
  const [syllabusCompletion, setSyllabusCompletion] = useState(82);

  // Fetch quick stats from Supabase
  useEffect(() => {
    let isMounted = true;
    const fetchQuickStats = async () => {
      if (!user) {
        if (isMounted) setStatsLoading(false);
        return;
      }
      try {
        const [statsResult, bookmarksResult, profileResult, moduleResult] = await Promise.all([
          supabase.from('user_stats').select('streak, concepts_learned, flashcards_reviewed').eq('user_id', user.id).single(),
          supabase.from('bookmarks').select('id').eq('user_id', user.id),
          supabase.from('profiles').select('education_status').eq('id', user.id).single(),
          supabase.from('current_module').select('progress').eq('user_id', user.id).single()
        ]);
        
        if (isMounted) {
          const stats = statsResult.data;
          const profile = profileResult.data;
          const module = moduleResult.data;

          setQuickStats({
            flashcards: stats?.flashcards_reviewed || 0,
            topics: stats?.concepts_learned || 0,
            streak: stats?.streak || 0
          });
          
          if (profile?.education_status) {
            setEducationStatus(profile.education_status);
          }
          if (module && typeof module.progress === 'number') {
            setSyllabusCompletion(module.progress);
          }
          
          setStatsLoading(false);
        }
      } catch (err) {
        console.warn('Failed to fetch quick stats:', err);
        if (isMounted) setStatsLoading(false);
      }
    };
    fetchQuickStats();
    return () => { isMounted = false; };
  }, [user]);

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch avatar optimally
  useEffect(() => {
    let isMounted = true;
    const fetchAvatar = async () => {
      if (!user) return;
      if (avatarUrl) return; // Prevent double fetching if already loaded
      
      // Fast path: Check user metadata first to avoid extra DB queries
      if (user.user_metadata?.avatar_url) {
        if (isMounted) setAvatarUrl(user.user_metadata.avatar_url);
        return;
      }
      
      // Fallback: Fetch directly from profiles table
      setAvatarLoading(true);
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('avatar_url')
          .eq('id', user.id)
          .single();
          
        if (data?.avatar_url && isMounted) {
          setAvatarUrl(data.avatar_url);
        }
      } catch (err) {
        console.warn("Failed to fetch user avatar:", err);
      } finally {
        if (isMounted) setAvatarLoading(false);
      }
    };
    
    fetchAvatar();
    return () => { isMounted = false; };
  }, [user?.id, avatarUrl]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('mediclehelp@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const handleLogout = async () => {
    try { await signOut(); } finally { setProfileHovered(false); router.replace('/'); }
  };

  const getActiveNav = () => {
    if (pathname === '/dashboard') return 'dashboard';
    if (pathname === '/profile') return 'profile';
    if (pathname === '/terms') return 'terms';
    if (pathname === '/privacy-policy') return 'privacy';
    return null;
  };
  const activeNav = getActiveNav();

  const premiumTriggerStyle = {
    fontFamily: '"Inter", "Manrope", "General Sans", "Satoshi", "Plus Jakarta Sans", system-ui, sans-serif',
    letterSpacing: '0.06em',
  };

  // Learning Hub stagger variants (reused for Profile drop down too)
  const hubContainerVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.96, filter: 'blur(8px)' },
    visible: {
      opacity: 1, y: 0, scale: 1, filter: 'blur(0px)',
      transition: { type: 'spring', stiffness: 90, damping: 18, mass: 0.9, staggerChildren: 0.05 }
    },
    exit: { opacity: 0, y: 10, scale: 0.98, filter: 'blur(4px)', transition: { duration: 0.2 } }
  };

  const hubItemVariants = {
    hidden: { opacity: 0, y: 10, filter: 'blur(4px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
  };

  const displayName = user?.user_metadata?.full_name?.split(' ')[0] || user?.user_metadata?.username || user?.email?.split('@')[0] || 'My Account';

  return (
    <>
    <nav
      ref={navRef}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '1.2rem 2.5rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: navScrolled ? 'rgba(5, 6, 8, 0.85)' : 'rgba(5, 6, 8, 0.3)',
        backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)',
        borderBottom: `1px solid ${navScrolled ? 'rgba(0, 210, 255, 0.1)' : 'rgba(255, 255, 255, 0.03)'}`,
        boxShadow: navScrolled ? '0 12px 40px rgba(0,0,0,0.6)' : 'none',
        transition: 'background 0.3s ease-out, backdrop-filter 0.3s ease-out, border-color 0.3s ease-out, box-shadow 0.3s ease-out',
        willChange: 'background, backdrop-filter',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <SidebarToggle isOpen={isSidebarOpen} onClick={() => setIsSidebarOpen((v) => !v)} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => router.push('/')}>
          <MedicleLogo />
          <div style={{ fontSize: '1.45rem', fontWeight: '700', letterSpacing: '-0.04em', fontFamily: 'Cormorant Garamond, serif', background: 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
            Medicle
          </div>
        </div>
        <NavbarVolumeControl />
      </div>

      {/* Navigation Links */}
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
        <NavLink href="/" pathname={pathname}>Home</NavLink>
        <NavLink href="/about" pathname={pathname}>About</NavLink>

        {/* Learn Premium Dropdown Trigger */}
        <div
          onMouseEnter={() => setLearnHovered(true)}
          onMouseLeave={() => setLearnHovered(false)}
          style={{ position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <div style={{ position: 'relative', display: 'inline-block' }}>
            {learnHovered && (
              <div aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.88rem', fontWeight: 400, fontFamily: premiumTriggerStyle.fontFamily, letterSpacing: '0.06em', color: '#00d2ff', filter: 'blur(5px)', opacity: 0.22, pointerEvents: 'none', zIndex: 0, whiteSpace: 'nowrap', gap: '5px' }}>
                Learn <ChevronDown size={14} />
              </div>
            )}
            <span style={{
              position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: '5px',
              background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.88rem', fontWeight: learnHovered ? 400 : 300,
              padding: '0', ...premiumTriggerStyle,
            }}>
              <span style={{
                background: learnHovered ? 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)' : 'none',
                WebkitBackgroundClip: learnHovered ? 'text' : 'unset',
                backgroundClip: learnHovered ? 'text' : 'unset',
                color: learnHovered ? 'transparent' : 'rgba(255, 255, 255, 0.65)',
                transition: 'color 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}>
                Learn
              </span>
              <ChevronDown size={14} style={{ color: learnHovered ? '#00d2ff' : 'rgba(255, 255, 255, 0.5)', transform: learnHovered ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease-in-out, color 0.3s ease' }} />
            </span>
          </div>
          <CinematicBeam visible={learnHovered} isActive={pathname.startsWith('/learn') || pathname === '/flashcards' || pathname === '/practice' || pathname === '/diagnostic-library' || pathname === '/resources'} />

          <AnimatePresence>
            {learnHovered && (
              <motion.div
                variants={hubContainerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{
                  position: 'absolute', top: '100%', left: '50%', x: '-50%', marginTop: '0.9rem',
                  width: '460px', padding: '1.8rem 1.5rem', borderRadius: '24px', textAlign: 'left',
                  pointerEvents: 'auto', overflow: 'hidden',
                  background: 'linear-gradient(180deg, rgba(8,16,28,0.95) 0%, rgba(6,12,22,0.95) 100%)',
                  backdropFilter: 'blur(40px) saturate(180%)', WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                  border: '1px solid rgba(120,180,255,0.12)', boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
                  display: 'flex', flexDirection: 'column', gap: '1.2rem'
                }}
              >
                {/* Background Details (Faint Blueprint Grid + Glow + Particles) */}
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04, pointerEvents: 'none', zIndex: 0 }}>
                  <defs>
                    <pattern id="medicle-blueprint" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#00d2ff" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#medicle-blueprint)" />
                </svg>
                <FloatingParticles />
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(0,210,255,0.06) 0%, transparent 60%)', pointerEvents: 'none', zIndex: 0 }} />
                
                {/* 1. Continue Learning Card */}
                <motion.div variants={hubItemVariants} style={{ position: 'relative', zIndex: 1 }}>
                  <motion.div
                    onMouseEnter={() => setContinueHovered(true)}
                    onMouseLeave={() => setContinueHovered(false)}
                    onClick={() => { setLearnHovered(false); router.push('/learn'); }}
                    animate={{ y: continueHovered ? -2 : 0 }}
                    style={{
                      position: 'relative', padding: '1.2rem 1.5rem', borderRadius: '18px', cursor: 'pointer', overflow: 'hidden',
                      background: continueHovered ? 'linear-gradient(135deg, rgba(0, 210, 255, 0.12) 0%, rgba(255,255,255,0.04) 100%)' : 'linear-gradient(135deg, rgba(0, 210, 255, 0.06) 0%, rgba(255,255,255,0.02) 100%)',
                      border: `1px solid ${continueHovered ? 'rgba(0, 210, 255, 0.4)' : 'rgba(0, 210, 255, 0.15)'}`,
                      boxShadow: continueHovered ? '0 12px 30px rgba(0,0,0,0.5), inset 0 0 20px rgba(0,210,255,0.1)' : 'inset 0 1px 0 rgba(255,255,255,0.05)',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)', display: 'flex', flexDirection: 'column', gap: '0.8rem'
                    }}
                  >
                    {/* Animated Light Sweep */}
                    <motion.div
                      initial={{ x: '-150%' }}
                      animate={{ x: '150%' }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                      style={{ position: 'absolute', top: 0, bottom: 0, width: '40%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)', transform: 'skewX(-20deg)', zIndex: 0, pointerEvents: 'none' }}
                    />
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        {/* Glowing Blue Dot */}
                        <motion.div animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity }} style={{ width: 8, height: 8, borderRadius: '50%', background: '#00d2ff', boxShadow: '0 0 10px #00d2ff' }} />
                        <span style={{ fontSize: '1.05rem', fontWeight: '600', color: '#ffffff', letterSpacing: '0.02em', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Brain size={18} color="#00d2ff" style={{ filter: 'drop-shadow(0 0 4px #00d2ff)' }} />
                          Continue Learning
                        </span>
                      </div>
                      <motion.div animate={{ x: continueHovered ? 4 : 0, color: continueHovered ? '#00d2ff' : 'rgba(255,255,255,0.5)' }} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: '500', background: 'rgba(255,255,255,0.05)', padding: '0.3rem 0.6rem', borderRadius: '8px' }}>
                        Continue <ArrowRight size={14} />
                      </motion.div>
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', position: 'relative', zIndex: 1, paddingLeft: '1.1rem' }}>
                      Resume where you left off.
                    </span>
                  </motion.div>
                </motion.div>

                {/* 2. Quick Access */}
                <motion.div variants={hubItemVariants} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.1rem', marginLeft: '0.2rem' }}>
                    Quick Access
                  </span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                    <QuickAccessCapsule icon={BookOpen} title="Terminologies" onClick={() => { setLearnHovered(false); router.push('/terminologies'); }} />
                    <QuickAccessCapsule icon={Brain} title="Flashcards" onClick={() => { setLearnHovered(false); router.push('/flashcards'); }} />
                    <QuickAccessCapsule icon={ClipboardList} title="Case Practice" onClick={() => { setLearnHovered(false); router.push('/coming-soon'); }} />
                    <QuickAccessCapsule icon={Target} title="MCQ Practice" onClick={() => { setLearnHovered(false); router.push('/coming-soon'); }} fullWidth />
                  </div>
                </motion.div>

                {/* 3. Today's Focus */}
                <motion.div variants={hubItemVariants} style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '14px', padding: '1rem 1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Sparkles size={14} color="#b620e0" />
                        <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Today's Focus</span>
                      </div>
                      <span style={{ fontSize: '0.95rem', color: '#ffffff', fontWeight: '500' }}>Master Tympanometry</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem' }}>
                      <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>Estimated Time</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(0, 210, 255, 0.1)', border: '1px solid rgba(0, 210, 255, 0.2)', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
                        <Clock size={12} color="#00d2ff" />
                        <span style={{ fontSize: '0.75rem', color: '#00d2ff', fontWeight: '600' }}>15 min</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* 4. Quick Stats */}
                <motion.div variants={hubItemVariants} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.1rem', marginLeft: '0.2rem' }}>
                    Quick Stats
                  </span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                    {[
                      { icon: Brain, label: "Flashcards", val: quickStats.flashcards, color: "#b620e0" },
                      { icon: BookOpen, label: "Topics", val: quickStats.topics, color: "#00d2ff" },
                      { icon: Flame, label: "Streak", val: quickStats.streak, color: "#ff8a00", suffix: " Days" }
                    ].map((stat, i) => (
                      <div key={i} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}>
                        <stat.icon size={16} color={stat.color} style={{ filter: `drop-shadow(0 0 4px ${stat.color})` }} />
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <span style={{ fontSize: '1.05rem', color: '#ffffff', fontWeight: '700', textShadow: `0 0 10px ${stat.color}60` }}>
                            {stat.val}<span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', fontWeight: '500' }}>{stat.suffix}</span>
                          </span>
                          <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontWeight: '500' }}>{stat.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <NavLink href="/roadmap" pathname={pathname}>Roadmap</NavLink>

        {/* Contact Dropdown Trigger */}
        <div
          onMouseEnter={() => setContactHovered(true)}
          onMouseLeave={() => setContactHovered(false)}
          style={{ position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <div style={{ position: 'relative', display: 'inline-block' }}>
            {contactHovered && (
              <div aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.88rem', fontWeight: 400, fontFamily: premiumTriggerStyle.fontFamily, letterSpacing: '0.06em', color: '#00d2ff', filter: 'blur(5px)', opacity: 0.22, pointerEvents: 'none', zIndex: 0, whiteSpace: 'nowrap', gap: '5px' }}>
                Contact <ChevronDown size={14} />
              </div>
            )}
            <span style={{
              position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: '5px',
              background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.88rem', fontWeight: contactHovered ? 400 : 300,
              padding: '0', ...premiumTriggerStyle,
            }}>
              <span style={{
                background: contactHovered ? 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)' : 'none',
                WebkitBackgroundClip: contactHovered ? 'text' : 'unset',
                backgroundClip: contactHovered ? 'text' : 'unset',
                color: contactHovered ? 'transparent' : 'rgba(255, 255, 255, 0.65)',
                transition: 'color 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}>
                Contact
              </span>
              <ChevronDown size={14} style={{ color: contactHovered ? '#00d2ff' : 'rgba(255, 255, 255, 0.5)', transform: contactHovered ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease-in-out, color 0.3s ease' }} />
            </span>
          </div>
          <CinematicBeam visible={contactHovered} isActive={false} />

          <AnimatePresence>
            {contactHovered && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.96, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 10, scale: 0.98, filter: 'blur(4px)' }}
                transition={{ type: 'spring', stiffness: 90, damping: 18, mass: 0.9 }}
                style={{
                  position: 'absolute', top: '100%', right: '-140px', marginTop: '0.9rem',
                  width: '420px', padding: '2.2rem 1.8rem', borderRadius: '20px', textAlign: 'left',
                  pointerEvents: 'auto', overflow: 'hidden',
                  background: 'linear-gradient(180deg, rgba(8,16,28,0.95) 0%, rgba(6,12,22,0.9) 100%)',
                  backdropFilter: 'blur(40px) saturate(180%)', WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                  border: '1px solid rgba(120,180,255,0.12)', boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
                }}
              >
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: '600', color: '#ffffff', marginBottom: '1.2rem', lineHeight: 1.2 }}>
                    ✨ Let's Build the <span style={{ background: 'linear-gradient(135deg, #00d2ff 0%, #4F7BFF 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Future</span> of ASLP Together
                  </h4>
                  <div style={{ fontSize: '0.86rem', color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.7', marginBottom: '1.8rem' }}>
                    <p style={{ marginBottom: '0.8rem', color: 'rgba(255, 255, 255, 0.85)' }}>Every idea makes Medicle better.</p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 0.8rem 0', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <li>🐛 Found a bug?</li>
                      <li>💡 Have a feature in mind?</li>
                      <li>📚 Want a new topic added?</li>
                      <li>👋 Or just want to say hello?</li>
                    </ul>
                    <p>We're always excited to hear from fellow ASLP students and clinicians.</p>
                  </div>
                  
                  <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0, 210, 255, 0.2), transparent)', marginBottom: '1.6rem', width: '100%' }} />
                  
                  <div style={{ marginBottom: '1.8rem' }}>
                    <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'rgba(255,255,255,0.45)', marginBottom: '0.5rem', letterSpacing: '0.04em' }}>✉️ Reach us anytime</span>
                    <div
                      onMouseEnter={() => setEmailCardHovered(true)}
                      onMouseLeave={() => setEmailCardHovered(false)}
                      onClick={handleCopyEmail}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 1.1rem',
                        background: emailCardHovered ? 'rgba(0, 210, 255, 0.08)' : 'rgba(5, 6, 8, 0.4)',
                        border: `1px solid ${emailCardHovered ? 'rgba(0, 210, 255, 0.4)' : 'rgba(0, 210, 255, 0.15)'}`,
                        borderRadius: '12px', cursor: 'pointer',
                        boxShadow: emailCardHovered ? '0 0 24px rgba(0, 210, 255, 0.15)' : 'none',
                        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <span style={{
                        fontSize: '0.9rem', 
                        fontWeight: '600', 
                        fontFamily: 'Inter, sans-serif',
                        background: 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)',
                        WebkitBackgroundClip: 'text', 
                        backgroundClip: 'text', 
                        WebkitTextFillColor: 'transparent', 
                        color: 'transparent', 
                        filter: emailCardHovered ? 'brightness(1.15) drop-shadow(0 0 8px rgba(0, 210, 255, 0.4))' : 'brightness(1) drop-shadow(0 0 0px rgba(0, 210, 255, 0))',
                        transition: 'filter 0.35s ease'
                      }}>
                        mediclehelp@gmail.com
                      </span>
                      <button style={{
                        background: 'none', border: 'none',
                        color: emailCopied ? '#00d2ff' : (emailCardHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.4)'),
                        cursor: 'pointer', transition: 'all 0.3s ease',
                        filter: emailCardHovered && !emailCopied ? 'drop-shadow(0 0 6px rgba(255,255,255,0.4))' : 'none'
                      }}>
                        {emailCopied ? <Check size={16} /> : <Copy size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Social Connections Section */}
                  <div style={{ marginBottom: '1.8rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'rgba(255,255,255,0.45)', marginBottom: '0.1rem', letterSpacing: '0.04em' }}>
                      🌐 Connect with us
                    </span>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                      {/* Instagram Card */}
                      <motion.a
                        href="https://www.instagram.com/medicle_page/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setInstaHovered(true)}
                        onMouseLeave={() => setInstaHovered(false)}
                        whileHover={{ y: -3, scale: 1.02 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 25 }}
                        style={{
                          display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: '1rem',
                          background: instaHovered ? 'rgba(0, 210, 255, 0.08)' : 'rgba(5, 6, 8, 0.4)',
                          border: `1px solid ${instaHovered ? 'rgba(0, 210, 255, 0.4)' : 'rgba(0, 210, 255, 0.15)'}`,
                          borderRadius: '12px', textDecoration: 'none',
                          boxShadow: instaHovered ? '0 8px 24px rgba(0, 210, 255, 0.15)' : 'none',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <InstagramIcon size={20} strokeWidth={2} style={{ color: instaHovered ? '#00d2ff' : '#ffffff', filter: instaHovered ? 'drop-shadow(0 0 6px rgba(0,210,255,0.6))' : 'none', transition: 'all 0.3s ease' }} />
                          <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#ffffff', fontFamily: 'Inter, sans-serif' }}>Instagram</span>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)', lineHeight: 1.4 }}>Follow Medicle for daily ASLP content.</span>
                      </motion.a>

                      {/* YouTube Card */}
                      <motion.a
                        href="https://www.youtube.com/@Medicle-Info"
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setYoutubeHovered(true)}
                        onMouseLeave={() => setYoutubeHovered(false)}
                        whileHover={{ y: -3, scale: 1.02 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 25 }}
                        style={{
                          display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: '1rem',
                          background: youtubeHovered ? 'rgba(0, 210, 255, 0.08)' : 'rgba(5, 6, 8, 0.4)',
                          border: `1px solid ${youtubeHovered ? 'rgba(0, 210, 255, 0.4)' : 'rgba(0, 210, 255, 0.15)'}`,
                          borderRadius: '12px', textDecoration: 'none',
                          boxShadow: youtubeHovered ? '0 8px 24px rgba(0, 210, 255, 0.15)' : 'none',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <YoutubeIcon size={20} strokeWidth={2} style={{ color: youtubeHovered ? '#00d2ff' : '#ffffff', filter: youtubeHovered ? 'drop-shadow(0 0 6px rgba(0,210,255,0.6))' : 'none', transition: 'all 0.3s ease' }} />
                          <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#ffffff', fontFamily: 'Inter, sans-serif' }}>YouTube</span>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)', lineHeight: 1.4 }}>Watch visual lessons and tutorials.</span>
                      </motion.a>
                    </div>
                  </div>

                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.25)', letterSpacing: '0.02em' }}>💙 Built with students, for students.</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Authentication Menu */}
        {loading ? null : !user ? (
          <>
            <button onClick={() => router.push('/login')} className="btn-secondary" style={{ padding: '0.65rem 1.5rem', fontSize: '0.88rem', cursor: 'pointer', ...premiumTriggerStyle, fontWeight: 300 }}>Sign In</button>
            <button onClick={() => router.push('/signup')} className="btn-primary" style={{ padding: '0.65rem 1.5rem', fontSize: '0.88rem', cursor: 'pointer', ...premiumTriggerStyle, fontWeight: 400 }}>Get Started</button>
          </>
        ) : (
          <div onMouseEnter={() => setProfileHovered(true)} onMouseLeave={() => setProfileHovered(false)} style={{ position: 'relative' }}>
            {profileHovered && (
              <div aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.88rem', fontWeight: 400, fontFamily: premiumTriggerStyle.fontFamily, letterSpacing: '0.06em', color: '#00d2ff', filter: 'blur(5px)', opacity: 0.2, pointerEvents: 'none', zIndex: 0, whiteSpace: 'nowrap', gap: '0.5rem', paddingRight: '20px' }}>
                <UserCircle size={20} />
                {displayName}
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', ...premiumTriggerStyle, fontWeight: profileHovered ? 400 : 300 }}>
              
              {/* Dynamic User Avatar */}
              {avatarLoading ? (
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', flexShrink: 0, animation: 'ambientPulse 1.5s infinite' }} />
              ) : avatarUrl && !avatarError ? (
                <motion.img
                  src={avatarUrl}
                  alt="Profile"
                  onError={() => setAvatarError(true)}
                  animate={{ scale: profileHovered ? 1.03 : 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '1px solid rgba(0, 210, 255, 0.4)',
                    boxShadow: profileHovered ? '0 4px 12px rgba(0,210,255,0.3)' : '0 2px 8px rgba(0,0,0,0.4)',
                    transition: 'box-shadow 0.3s ease',
                    flexShrink: 0
                  }}
                />
              ) : (
                <UserCircle size={24} style={{ color: profileHovered ? '#00d2ff' : 'rgba(255,255,255,0.6)', transition: 'color 0.3s ease', flexShrink: 0 }} />
              )}
              
              <span style={{ 
                fontSize: '0.88rem', maxWidth: '120px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', letterSpacing: '0.06em',
                background: profileHovered ? 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)' : 'none',
                WebkitBackgroundClip: profileHovered ? 'text' : 'unset',
                backgroundClip: profileHovered ? 'text' : 'unset',
                color: profileHovered ? 'transparent' : 'rgba(255, 255, 255, 0.65)',
                transition: 'color 0.3s ease'
              }}>
                {displayName}
              </span>
              <ChevronDown size={14} style={{ color: profileHovered ? '#00d2ff' : 'rgba(255,255,255,0.5)', transform: profileHovered ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'all 0.3s ease' }} />
            </div>

            <AnimatePresence>
              {profileHovered && (
                <motion.div
                  variants={hubContainerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  style={{
                    position: 'absolute', top: '100%', right: 0, marginTop: '1.2rem',
                    width: '420px', borderRadius: '24px', padding: '1px',
                    background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.3) 0%, rgba(182, 32, 224, 0.1) 50%, rgba(255, 111, 60, 0.3) 100%)',
                    boxShadow: '0 30px 70px rgba(0,0,0,0.75), 0 0 40px rgba(0,210,255,0.06)',
                    pointerEvents: 'auto', zIndex: 999
                  }}
                >
                  {/* Content Container with Glassmorphism */}
                  <div style={{
                    padding: '2.2rem 2rem', borderRadius: '23px',
                    background: 'linear-gradient(180deg, rgba(6, 10, 18, 0.96) 0%, rgba(3, 6, 12, 0.98) 100%)',
                    backdropFilter: 'blur(50px) saturate(200%)', WebkitBackdropFilter: 'blur(50px) saturate(200%)',
                    display: 'flex', flexDirection: 'column', gap: '1.4rem', position: 'relative', overflow: 'hidden'
                  }}>
                    {/* Background Details (Faint Blueprint Grid + Pulsing Glowing Spots) */}
                    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.03, pointerEvents: 'none', zIndex: 0 }}>
                      <defs>
                        <pattern id="medicle-profile-blueprint" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#00d2ff" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#medicle-profile-blueprint)" />
                    </svg>

                    <motion.div
                      animate={{
                        scale: [1, 1.15, 1],
                        opacity: [0.15, 0.28, 0.15]
                      }}
                      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ position: 'absolute', top: '-15%', left: '-15%', width: '220px', height: '220px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,210,255,0.3) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }}
                    />
                    <motion.div
                      animate={{
                        scale: [1, 1.18, 1],
                        opacity: [0.12, 0.24, 0.12]
                      }}
                      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                      style={{ position: 'absolute', bottom: '-15%', right: '-15%', width: '220px', height: '220px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(182,32,224,0.25) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }}
                    />
                    
                    <FloatingParticles />
                    
                    {/* Header: Friendly Greeting */}
                    <motion.div variants={hubItemVariants} style={{ position: 'relative', zIndex: 1, padding: '0.2rem 0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
                        {avatarUrl && !avatarError ? (
                          <div style={{ position: 'relative', width: '54px', height: '54px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                              style={{
                                position: 'absolute', inset: -3, borderRadius: '50%',
                                background: 'conic-gradient(from 0deg, #00d2ff, #b620e0, #ff6f3c, #00d2ff)',
                                maskImage: 'radial-gradient(circle, transparent 60%, black 65%)',
                                WebkitMaskImage: 'radial-gradient(circle, transparent 60%, black 65%)'
                              }}
                            />
                            <img 
                              src={avatarUrl} 
                              alt="Profile" 
                              style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #060c16', position: 'relative', zIndex: 2 }} 
                            />
                          </div>
                        ) : (
                          <div style={{ padding: '0.75rem', background: 'rgba(0, 210, 255, 0.1)', borderRadius: '50%', border: '1px solid rgba(0, 210, 255, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <UserCircle size={28} color="#00d2ff" style={{ filter: 'drop-shadow(0 0 6px rgba(0,210,255,0.4))' }} />
                          </div>
                        )}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                          <h4 style={{ fontSize: '1.65rem', fontFamily: 'Cormorant Garamond, serif', fontWeight: '700', color: '#ffffff', lineHeight: 1.1, letterSpacing: '-0.01em' }}>
                            Hi! We're <span style={{ background: 'linear-gradient(135deg, #00d2ff 0%, #b620e0 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Medicle.</span>
                          </h4>
                          <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.55)', fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                            Welcome back, <span style={{ color: '#00d2ff', fontWeight: '500' }}>{displayName}</span>!
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Main Actions: Dashboard & Profile */}
                    <motion.div variants={hubItemVariants} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      {/* Dashboard Bento Card */}
                      <motion.div 
                        whileHover={{ y: -4, scale: 1.015 }}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => { playSynthTone('select'); setProfileHovered(false); router.push('/dashboard'); }}
                        onMouseEnter={() => playSynthTone('hover')}
                        style={{
                          cursor: 'pointer', padding: '1.25rem 1.35rem', borderRadius: '20px',
                          background: 'linear-gradient(135deg, rgba(0,210,255,0.06) 0%, rgba(255,255,255,0.015) 100%)',
                          border: '1px solid rgba(0,210,255,0.18)',
                          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
                          transition: 'border-color 0.3s ease, background 0.3s ease',
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          position: 'relative', overflow: 'hidden'
                        }}
                        onHoverStart={(e) => {
                          e.target.style.borderColor = 'rgba(0,210,255,0.45)';
                          e.target.style.background = 'linear-gradient(135deg, rgba(0,210,255,0.14) 0%, rgba(255,255,255,0.03) 100%)';
                        }}
                        onHoverEnd={(e) => {
                          e.target.style.borderColor = 'rgba(0,210,255,0.18)';
                          e.target.style.background = 'linear-gradient(135deg, rgba(0,210,255,0.06) 0%, rgba(255,255,255,0.015) 100%)';
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{ padding: '0.5rem', background: 'rgba(0, 210, 255, 0.12)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <LayoutDashboard size={17} color="#00d2ff" style={{ filter: 'drop-shadow(0 0 3px rgba(0,210,255,0.4))' }} />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                            <span style={{ fontSize: '0.98rem', fontWeight: '600', color: '#ffffff', letterSpacing: '-0.01em' }}>Dashboard</span>
                            <span style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.45)' }}>Access your learning analytics</span>
                          </div>
                        </div>
                        <ChevronRight size={14} color="rgba(255,255,255,0.3)" />
                      </motion.div>

                      {/* Account Settings / Profile Bento Card */}
                      <motion.div 
                        whileHover={{ y: -4, scale: 1.015 }}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => { playSynthTone('select'); setProfileHovered(false); router.push('/profile'); }}
                        onMouseEnter={() => playSynthTone('hover')}
                        style={{
                          cursor: 'pointer', padding: '1.25rem 1.35rem', borderRadius: '20px',
                          background: 'linear-gradient(135deg, rgba(182,32,224,0.04) 0%, rgba(255,255,255,0.015) 100%)',
                          border: '1px solid rgba(182,32,224,0.15)',
                          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
                          transition: 'border-color 0.3s ease, background 0.3s ease',
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          position: 'relative', overflow: 'hidden'
                        }}
                        onHoverStart={(e) => {
                          e.target.style.borderColor = 'rgba(182,32,224,0.45)';
                          e.target.style.background = 'linear-gradient(135deg, rgba(182,32,224,0.1) 0%, rgba(255,255,255,0.03) 100%)';
                        }}
                        onHoverEnd={(e) => {
                          e.target.style.borderColor = 'rgba(182,32,224,0.15)';
                          e.target.style.background = 'linear-gradient(135deg, rgba(182,32,224,0.04) 0%, rgba(255,255,255,0.015) 100%)';
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{ padding: '0.5rem', background: 'rgba(182, 32, 224, 0.12)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <User size={17} color="#b620e0" style={{ filter: 'drop-shadow(0 0 3px rgba(182,32,224,0.4))' }} />
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                            <span style={{ fontSize: '0.98rem', fontWeight: '600', color: '#ffffff', letterSpacing: '-0.01em' }}>My Profile</span>
                            <span style={{ fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.45)' }}>{formatRole(educationStatus)}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.62rem', background: 'rgba(16, 185, 129, 0.12)', color: '#10b981', border: '1px solid rgba(16,185,129,0.2)', padding: '3px 7px', borderRadius: '7px', fontWeight: 600, letterSpacing: '0.04em' }}>ACTIVE</span>
                          <ChevronRight size={14} color="rgba(255,255,255,0.3)" />
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Divider */}
                    <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)', margin: '0.1rem 0' }} />

                    {/* Resources & Legal List */}
                    <motion.div variants={hubItemVariants} style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      <span style={{ fontSize: '0.68rem', fontWeight: '800', color: '#ff6f3c', textTransform: 'uppercase', letterSpacing: '0.12em', marginLeft: '0.2rem' }}>
                        Resources & Legal
                      </span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {/* Terms Link Row */}
                        <motion.div 
                          whileHover={{ x: 4, scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => { playSynthTone('select'); setProfileHovered(false); router.push('/terms'); }}
                          onMouseEnter={() => playSynthTone('hover')}
                          style={{
                            cursor: 'pointer', padding: '0.8rem 1.1rem', borderRadius: '14px',
                            background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            transition: 'border-color 0.2s ease, background 0.2s ease'
                          }}
                          onHoverStart={(e) => {
                            e.target.style.borderColor = 'rgba(0, 210, 255, 0.25)';
                            e.target.style.background = 'rgba(255,255,255,0.04)';
                          }}
                          onHoverEnd={(e) => {
                            e.target.style.borderColor = 'rgba(255,255,255,0.04)';
                            e.target.style.background = 'rgba(255,255,255,0.02)';
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <FileText size={15} color="rgba(255,255,255,0.5)" />
                            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', fontWeight: 400 }}>Terms of Service</span>
                          </div>
                          <ChevronRight size={13} color="rgba(255,255,255,0.25)" />
                        </motion.div>

                        {/* Privacy Link Row */}
                        <motion.div 
                          whileHover={{ x: 4, scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => { playSynthTone('select'); setProfileHovered(false); router.push('/privacy-policy'); }}
                          onMouseEnter={() => playSynthTone('hover')}
                          style={{
                            cursor: 'pointer', padding: '0.8rem 1.1rem', borderRadius: '14px',
                            background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            transition: 'border-color 0.2s ease, background 0.2s ease'
                          }}
                          onHoverStart={(e) => {
                            e.target.style.borderColor = 'rgba(0, 210, 255, 0.25)';
                            e.target.style.background = 'rgba(255,255,255,0.04)';
                          }}
                          onHoverEnd={(e) => {
                            e.target.style.borderColor = 'rgba(255,255,255,0.04)';
                            e.target.style.background = 'rgba(255,255,255,0.02)';
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <ShieldCheck size={15} color="rgba(255,255,255,0.5)" />
                            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', fontWeight: 400 }}>Privacy Policy</span>
                          </div>
                          <ChevronRight size={13} color="rgba(255,255,255,0.25)" />
                        </motion.div>
                      </div>
                      
                      {/* Glowing Premium Sign Out */}
                      <motion.button 
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => { playSynthTone('select'); handleLogout(); }}
                        onMouseEnter={() => playSynthTone('hover')}
                        style={{
                          marginTop: '0.4rem', width: '100%', padding: '0.85rem', borderRadius: '14px',
                          background: 'rgba(255, 100, 100, 0.04)',
                          border: '1px solid rgba(255, 100, 100, 0.18)',
                          color: 'rgba(255, 110, 110, 0.85)',
                          fontSize: '0.88rem', fontWeight: 600, letterSpacing: '0.04em',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                          cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                          textTransform: 'uppercase', outline: 'none'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 100, 100, 0.16)';
                          e.currentTarget.style.borderColor = 'rgba(255, 100, 100, 0.45)';
                          e.currentTarget.style.boxShadow = '0 8px 24px rgba(255, 100, 100, 0.15)';
                          e.currentTarget.style.color = '#ff8c8c';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 100, 100, 0.04)';
                          e.currentTarget.style.borderColor = 'rgba(255, 100, 100, 0.18)';
                          e.currentTarget.style.boxShadow = 'none';
                          e.currentTarget.style.color = 'rgba(255, 110, 110, 0.85)';
                        }}
                      >
                        <LogOut size={14} />
                        <span>Sign Out</span>
                      </motion.button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </nav>
    <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}