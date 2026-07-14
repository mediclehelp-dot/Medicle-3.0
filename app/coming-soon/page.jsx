'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, BookOpen, Brain, Target, Sparkles, Hexagon } from 'lucide-react';

// Make sure to adjust this import path based on your actual folder structure
import Footer from '@/app/components/Footer'; 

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
// ANIMATION VARIANTS
// ============================================================================
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: EASE } 
  },
};

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================
export default function ComingSoon() {
  const router = useRouter();

  return (
    <>
      <main
        style={{
          position: 'relative',
          minHeight: '100vh',
          background: '#030406',
          color: '#ffffff',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6rem clamp(1.5rem, 4vw, 3rem)',
        }}
      >
        {/* ─────────────────────────────────────────────────────────
            BACKGROUND: AMBIENT LIGHTING & PARTICLES
        ────────────────────────────────────────────────────────── */}
        {/* Radial Top Glow */}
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
        
        {/* Cinematic Ambient Fog Bottom */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '400px',
            background: `linear-gradient(180deg, transparent 0%, rgba(0, 210, 255, 0.03) 100%)`,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Premium Matte Noise Texture */}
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

        {/* Floating Cyan Particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            animate={{
              y: ['-100%', '100%'],
              x: Math.random() * 20 - 10,
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 5,
            }}
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              background: ACCENT,
              borderRadius: '50%',
              filter: 'blur(1px)',
              boxShadow: `0 0 10px ${ACCENT}`,
              zIndex: 0,
            }}
          />
        ))}

        {/* ─────────────────────────────────────────────────────────
            MAIN CONTENT CONTAINER
        ────────────────────────────────────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          style={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            maxWidth: '900px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          {/* 1. Holographic Blueprint Illustration */}
          <motion.div variants={itemVariants} style={{ marginBottom: '2rem', position: 'relative' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: '-20px',
                border: `1px dashed rgba(0, 210, 255, 0.2)`,
                borderRadius: '50%',
              }}
            />
            <div style={{
              width: '80px',
              height: '80px',
              background: 'rgba(0, 210, 255, 0.05)',
              border: '1px solid rgba(0, 210, 255, 0.15)',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(0, 210, 255, 0.1)',
              transform: 'rotate(45deg)',
            }}>
              <motion.div 
                animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transform: 'rotate(-45deg)' }}
              >
                 <Hexagon size={36} color={ACCENT} strokeWidth={1} style={{ fill: 'rgba(0, 210, 255, 0.1)' }} />
              </motion.div>
            </div>
          </motion.div>

          {/* 2. Headline */}
          <motion.h1
            variants={itemVariants}
            style={{
              fontFamily: premiumFont.heading,
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 500,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              marginBottom: '1.5rem',
              color: '#ffffff',
            }}
          >
            We're Building Something <br className="hidden md:block" />
            <span style={{
              background: `linear-gradient(270deg, ${ACCENT}, #ffffff, ${ACCENT})`,
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              animation: 'gradient-flow 4s linear infinite',
            }}>
              Amazing
            </span>
          </motion.h1>

          {/* 3. Description */}
          <motion.p
            variants={itemVariants}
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
            This part of Medicle is still under development. We're taking the time to build every feature carefully so that when it arrives, it genuinely helps you become a better clinician.
            <br /><br />
            Until then, there's already plenty waiting for you.
          </motion.p>

          {/* 4. CTA Buttons */}
          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '5rem' }}>
            
            {/* Primary Button */}
            <motion.button
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              onClick={() => router.push('/learn')}
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.02 },
                tap: { scale: 0.98 }
              }}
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
              {/* Star Icon Animated Wrapper */}
              <motion.div
                variants={{
                  initial: { 
                    rotate: 0, 
                    scale: 1,
                    color: '#000000',
                    filter: 'drop-shadow(0px 0px 0px rgba(255, 184, 0, 0))'
                  },
                  hover: { 
                    rotate: 360, 
                    scale: [1, 1.25, 1],
                    color: '#F5A623', 
                    filter: 'drop-shadow(0px 0px 6px rgba(245, 166, 35, 0.6))'
                  }
                }}
                transition={{
                  rotate: { duration: 0.9, ease: EASE },
                  scale: { duration: 0.5, ease: "easeInOut" },
                  color: { duration: 0.3 },
                  filter: { duration: 0.3 }
                }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Sparkles size={18} strokeWidth={1.5} color="currentColor" />
              </motion.div>
              
              Start Learning →
              
              {/* Infinite Glass Shine Animation */}
              <div style={{ position: 'absolute', top: 0, left: '-100%', width: '50%', height: '100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)', transform: 'skewX(-20deg)', animation: 'glass-shine 6s infinite ease-in-out' }} />
            </motion.button>

            {/* Secondary Button */}
            <motion.button
              whileHover={{ scale: 1.02, background: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.2)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push('/')}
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
              <ArrowLeft size={18} strokeWidth={1.5} color="rgba(255,255,255,0.6)" />
              Return Home
            </motion.button>
          </motion.div>

          {/* 5. Feature Section: ✨ While You Wait */}
          <motion.div variants={itemVariants} style={{ width: '100%', marginBottom: '4rem' }}>
            <h3 style={{
              fontFamily: premiumFont.body,
              fontSize: '0.85rem',
              fontWeight: 600,
              color: ACCENT,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '2rem',
            }}>
              ✨ While You Wait
            </h3>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
              width: '100%',
            }}>
              {/* Card 1 */}
              <FeatureCard 
                icon={<BookOpen size={20} color={ACCENT} strokeWidth={1.5} />}
                title="Terminologies"
                description="Master the essential concepts every clinician needs."
                onClick={() => router.push('/terminologies')}
              />
              {/* Card 2 */}
              <FeatureCard 
                icon={<Brain size={20} color={ACCENT} strokeWidth={1.5} />}
                title="Flashcards"
                description="Strengthen your memory using active recall."
                onClick={() => router.push('/flashcards')}
              />
              {/* Card 3 */}
              <FeatureCard 
                icon={<Target size={20} color={ACCENT} strokeWidth={1.5} />}
                title="Practice"
                description="Sharpen your clinical thinking with interactive exercises."
                // No onClick handler indicates it's non-interactive/upcoming
              />
            </div>
          </motion.div>

          {/* 6. Progress Section */}
          <motion.div variants={itemVariants} style={{ width: '100%', maxWidth: '500px', marginBottom: '5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
              <span style={{ fontFamily: premiumFont.body, fontSize: '0.85rem', color: '#ffffff', fontWeight: 500 }}>
                Medicle is constantly growing.
              </span>
              <motion.div 
                animate={{ opacity: [0.4, 1, 0.4] }} 
                transition={{ duration: 2, repeat: Infinity }}
                style={{ width: '6px', height: '6px', background: ACCENT, borderRadius: '50%', boxShadow: `0 0 8px ${ACCENT}` }}
              />
            </div>
            
            {/* Animated Indeterminate Progress Bar */}
            <div style={{
              width: '100%',
              height: '4px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '100px',
              overflow: 'hidden',
              position: 'relative',
              marginBottom: '1rem',
            }}>
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  width: '40%',
                  background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
                  borderRadius: '100px',
                }}
              />
            </div>
            
            <p style={{ fontFamily: premiumFont.body, fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.4)' }}>
              New learning modules and features are being added regularly.
            </p>
          </motion.div>

          {/* 7. Quote */}
          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: premiumFont.heading,
              fontSize: '1.2rem',
              fontStyle: 'italic',
              color: 'rgba(255, 255, 255, 0.3)',
              letterSpacing: '0.02em',
            }}
          >
            "Every great clinician starts with strong fundamentals."
          </motion.p>

        </motion.div>

        {/* Embedded CSS for animations */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes glass-shine {
            0% { transform: translateX(-100%) skewX(-20deg); }
            20% { transform: translateX(250%) skewX(-20deg); }
            100% { transform: translateX(250%) skewX(-20deg); }
          }
          @keyframes gradient-flow {
            0% { background-position: 100% 50%; }
            100% { background-position: -100% 50%; }
          }
        `}} />
      </main>

      {/* Render the unified Footer underneath the main viewport content */}
      <Footer />
    </>
  );
}

// ============================================================================
// HELPER: FEATURE CARD COMPONENT
// ============================================================================
function FeatureCard({ icon, title, description, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -5, background: 'rgba(255, 255, 255, 0.04)', borderColor: 'rgba(255, 255, 255, 0.15)' }}
      whileTap={onClick ? { scale: 0.98 } : {}}
      style={{
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '16px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        textAlign: 'left',
        backdropFilter: 'blur(12px)',
        transition: 'all 0.3s ease',
        cursor: onClick ? 'pointer' : 'default', // Ensures standard pointer only when clickable
      }}
    >
      <div style={{
        background: 'rgba(0, 210, 255, 0.05)',
        border: '1px solid rgba(0, 210, 255, 0.1)',
        padding: '0.6rem',
        borderRadius: '12px',
        marginBottom: '1rem',
      }}>
        {icon}
      </div>
      <h4 style={{
        fontFamily: premiumFont.body,
        fontSize: '1rem',
        fontWeight: 600,
        color: '#ffffff',
        marginBottom: '0.5rem',
      }}>
        {title}
      </h4>
      <p style={{
        fontFamily: premiumFont.body,
        fontSize: '0.85rem',
        color: 'rgba(255, 255, 255, 0.5)',
        lineHeight: 1.5,
      }}>
        {description}
      </p>
    </motion.div>
  );
}