'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Sparkles, Hexagon, Map } from 'lucide-react';

// ============================================================================
// DESIGN TOKENS & UTILITIES
// ============================================================================
const ACCENT = '#00d2ff';
const EASE = [0.16, 1, 0.3, 1];

const premiumFont = {
  heading: '"Cormorant Garamond", serif',
  body: '"Inter", "Manrope", system-ui, sans-serif',
};

// ============================================================================
// CUSTOM INLINE ICONS (To prevent lucide-react export issues)
// ============================================================================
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

// ============================================================================
// ROUTING CONFIGURATION (404 PREVENTION)
// ============================================================================
const ACTIVE_ROUTES = [
  '/', 
  '/learn', 
  '/terminologies'
];

const getSafeRoute = (path) => {
  return ACTIVE_ROUTES.includes(path) ? path : '/coming-soon';
};

// ============================================================================
// CINEMATIC SEPARATOR
// ============================================================================
const CinematicDivider = () => (
  <div
    style={{
      width: '100%',
      height: '1px',
      background: `radial-gradient(ellipse at center, rgba(0, 210, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 50%, transparent 100%)`,
      margin: '0',
      border: 'none',
    }}
  />
);

// ============================================================================
// PREMIUM INTERACTIVE LINK
// ============================================================================
const FooterLink = ({ href, children }) => {
  const [isHovered, setIsHovered] = useState(false);
  const safeHref = getSafeRoute(href);

  return (
    <Link
      href={safeHref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        textDecoration: 'none',
        padding: '0.3rem 0',
      }}
    >
      <motion.span
        animate={{
          color: isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.55)',
          x: isHovered ? 4 : 0,
        }}
        transition={{ duration: 0.3, ease: EASE }}
        style={{
          fontFamily: premiumFont.body,
          fontSize: '0.9rem',
          fontWeight: 500,
          letterSpacing: '0.01em',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {children}
      </motion.span>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 4,
              right: -4,
              height: '1px',
              background: `linear-gradient(90deg, ${ACCENT}, transparent)`,
              transformOrigin: 'left',
              zIndex: 0,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-2px',
                left: 0,
                width: '30%',
                height: '5px',
                background: `radial-gradient(ellipse at center, ${ACCENT} 0%, transparent 70%)`,
                filter: 'blur(2px)',
                opacity: 0.5,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Link>
  );
};

// ============================================================================
// PREMIUM SOCIAL BUTTON
// ============================================================================
const PremiumSocialButton = ({ href, icon: Icon, label }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -3, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '42px',
        height: '42px',
        borderRadius: '12px',
        background: isHovered ? 'rgba(0, 210, 255, 0.08)' : 'rgba(255, 255, 255, 0.03)',
        border: `1px solid ${isHovered ? 'rgba(0, 210, 255, 0.3)' : 'rgba(255, 255, 255, 0.08)'}`,
        color: isHovered ? '#00d2ff' : 'rgba(255, 255, 255, 0.55)',
        textDecoration: 'none',
        boxShadow: isHovered ? '0 8px 20px rgba(0, 210, 255, 0.15)' : 'none',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <Icon size={20} strokeWidth={1.8} style={{ filter: isHovered ? 'drop-shadow(0 0 6px rgba(0,210,255,0.6))' : 'none', transition: 'all 0.3s ease' }} />
    </motion.a>
  );
};

// ============================================================================
// MAIN FOOTER COMPONENT
// ============================================================================
export default function Footer() {
  const router = useRouter();

  const handleNavigation = (path) => {
    router.push(getSafeRoute(path));
  };

  return (
    <footer
      style={{
        position: 'relative',
        background: '#030406',
        color: '#ffffff',
        overflow: 'hidden',
        width: '100%',
        marginTop: 'auto',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ─────────────────────────────────────────────────────────
          AMBIENT BACKGROUND LIGHTING (Cinematic Layers)
      ────────────────────────────────────────────────────────── */}
      <motion.div
        animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80vw',
          height: '600px',
          background: `radial-gradient(ellipse at top center, rgba(0, 210, 255, 0.08) 0%, transparent 60%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '400px',
          background: `linear-gradient(180deg, transparent 0%, rgba(0, 210, 255, 0.02) 100%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.15,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1440px', margin: '0 auto' }}>
        
        {/* ─────────────────────────────────────────────────────────
            1. LARGE PREMIUM CTA SECTION
        ────────────────────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: EASE }}
          style={{
            padding: '10rem clamp(1.5rem, 6vw, 4rem) 8rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1rem',
              background: 'rgba(0, 210, 255, 0.05)',
              border: '1px solid rgba(0, 210, 255, 0.15)',
              borderRadius: '100px',
              marginBottom: '2rem',
              boxShadow: '0 0 20px rgba(0, 210, 255, 0.1)',
            }}
          >
            <Activity size={14} color={ACCENT} />
            <span style={{ fontFamily: premiumFont.body, fontSize: '0.75rem', fontWeight: 600, color: ACCENT, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              The Next Evolution in ASLP
            </span>
          </motion.div>

          <h2
            style={{
              fontFamily: premiumFont.heading,
              fontSize: 'clamp(2.8rem, 6vw, 4.5rem)',
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              marginBottom: '1.5rem',
              background: 'linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.7) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              maxWidth: '800px',
            }}
          >
            Every great clinician starts with one concept.
          </h2>
          
          <p
            style={{
              fontFamily: premiumFont.body,
              fontSize: 'clamp(1rem, 1.5vw, 1.15rem)',
              color: 'rgba(255, 255, 255, 0.5)',
              lineHeight: 1.6,
              maxWidth: '560px',
              marginBottom: '3rem',
              fontWeight: 300,
            }}
          >
            Build confidence before entering the clinic. Explore high-fidelity medical learning precision-engineered for Audiology & Speech-Language Pathology.
          </p>

          <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNavigation('/terminologies')}
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '1.1rem 2.2rem',
                background: '#ffffff',
                color: '#000000',
                border: 'none',
                borderRadius: '12px',
                fontFamily: premiumFont.body,
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: 'pointer',
                boxShadow: '0 0 40px rgba(255, 255, 255, 0.15)',
                overflow: 'hidden',
              }}
            >
              <Sparkles size={18} strokeWidth={1.5} />
              Start Learning
              <div style={{ position: 'absolute', top: 0, left: '-100%', width: '50%', height: '100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)', transform: 'skewX(-20deg)', animation: 'glass-shine 6s infinite ease-in-out' }} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02, background: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.2)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNavigation('/roadmap')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '1.1rem 2.2rem',
                background: 'rgba(255, 255, 255, 0.02)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                fontFamily: premiumFont.body,
                fontWeight: 500,
                fontSize: '0.95rem',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'border-color 0.3s ease, background 0.3s ease',
              }}
            >
              <Map size={18} color={ACCENT} strokeWidth={1.5} />
              Explore Roadmap
            </motion.button>
          </div>
        </motion.section>

        <CinematicDivider />

        {/* ─────────────────────────────────────────────────────────
            2. MAIN FOOTER GRID
        ────────────────────────────────────────────────────────── */}
        <section
          style={{
            padding: '6rem clamp(1.5rem, 6vw, 4rem)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4rem',
            justifyContent: 'space-between',
          }}
        >
          {/* Logo & Mission Area */}
          <div style={{ flex: '1 1 320px', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem', textDecoration: 'none' }}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Hexagon size={32} color={ACCENT} strokeWidth={1.5} style={{ fill: 'rgba(0, 210, 255, 0.1)' }} />
                <div style={{ position: 'absolute', width: '12px', height: '12px', background: ACCENT, borderRadius: '50%', filter: 'blur(4px)' }} />
              </div>
              <span style={{
                fontFamily: premiumFont.heading,
                fontSize: '2rem',
                fontWeight: 600,
                color: '#ffffff',
                letterSpacing: '-0.02em',
              }}>
                Medicle
              </span>
            </Link>
            
            <p style={{
              fontFamily: premiumFont.body,
              fontSize: '0.95rem',
              color: 'rgba(255, 255, 255, 0.45)',
              lineHeight: 1.7,
              fontWeight: 300,
            }}>
              Elevating the standard of clinical education. Medicle provides AI-powered, meticulously verified resources for the next generation of healthcare professionals.
            </p>
            
            {/* Added Premium Social Icons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
              <PremiumSocialButton href="https://www.instagram.com/medicle_page/" icon={InstagramIcon} label="Instagram" />
              <PremiumSocialButton href="https://www.youtube.com/@Medicle-Info" icon={YoutubeIcon} label="YouTube" />
            </div>
          </div>

          {/* Links Grid */}
          <div style={{ flex: '2 1 600px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '3rem' }}>
            
            {/* Column 1 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h4 style={{ fontFamily: premiumFont.body, fontSize: '0.75rem', fontWeight: 600, color: '#ffffff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Platform
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <FooterLink href="/terminologies">Terminologies</FooterLink>
                <FooterLink href="/cases">Clinical Cases</FooterLink>
                <FooterLink href="/flashcards">Flashcards</FooterLink>
                <FooterLink href="/roadmap">Roadmap</FooterLink>
              </div>
            </div>

            {/* Column 2 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h4 style={{ fontFamily: premiumFont.body, fontSize: '0.75rem', fontWeight: 600, color: '#ffffff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Company
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <FooterLink href="/about">About Us</FooterLink>
                <FooterLink href="/mission">Our Mission</FooterLink>
                <FooterLink href="/contact">Contact</FooterLink>
                <FooterLink href="/brand">Brand Assets</FooterLink>
              </div>
            </div>

            {/* Column 3 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h4 style={{ fontFamily: premiumFont.body, fontSize: '0.75rem', fontWeight: 600, color: '#ffffff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Resources
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <FooterLink href="/help">Help Center</FooterLink>
                <FooterLink href="/community">Community</FooterLink>
                <FooterLink href="/releases">Release Notes</FooterLink>
              </div>
            </div>

            {/* Column 4 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h4 style={{ fontFamily: premiumFont.body, fontSize: '0.75rem', fontWeight: 600, color: '#ffffff', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Legal
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
                <FooterLink href="/terms">Terms of Service</FooterLink>
                <FooterLink href="/cookies">Cookie Policy</FooterLink>
              </div>
            </div>

          </div>
        </section>

        <CinematicDivider />

        {/* ─────────────────────────────────────────────────────────
            3. ELEGANT BOTTOM BAR
        ────────────────────────────────────────────────────────── */}
        <section
          style={{
            padding: '2.5rem clamp(1.5rem, 6vw, 4rem)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            fontFamily: premiumFont.body,
          }}
        >
          {/* Left Side */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.2rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.4)' }}>
              © 2026 Medicle. All rights reserved.
            </span>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
            <span style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.6)' }}>
              Built with precision for future clinicians.
            </span>
          </div>

          {/* Right Side: Status Badge & Version */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{
              padding: '0.3rem 0.6rem',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '6px',
              fontSize: '0.75rem',
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.04em',
            }}>
              v1.0.0
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{ position: 'relative', width: '8px', height: '8px' }}>
                <motion.div
                  animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: '#00e676',
                    borderRadius: '50%',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: '#00e676',
                    borderRadius: '50%',
                    boxShadow: '0 0 10px rgba(0, 230, 118, 0.6)',
                  }}
                />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 500 }}>
                All Systems Operational
              </span>
            </div>
          </div>
        </section>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes glass-shine {
          0% { transform: translateX(-100%) skewX(-20deg); }
          20% { transform: translateX(250%) skewX(-20deg); }
          100% { transform: translateX(250%) skewX(-20deg); }
        }
      `}} />
    </footer>
  );
}