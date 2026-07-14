'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, ChevronRight, Play, BookOpen
} from 'lucide-react';
import { motion, useTransform, useScroll, AnimatePresence } from 'framer-motion';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

// IMPORTANT: Adjust this import based on your specific Next.js Supabase setup
import { supabase } from '@/lib/supabase/client'; 

const EASE = [0.16, 1, 0.3, 1];

const LEARN_BG = 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=2000&q=80';

/* =======================================================================
   ATMOSPHERE (Adapted to Learn Page Blue Particles)
======================================================================= */
function AmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    let raf = null;
    let flakes = [];
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      const count = width < 720 ? 30 : 55;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.4,
        speed: Math.random() * 0.2 + 0.05,
        drift: Math.random() * 0.4 - 0.2,
        phase: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.35 + 0.08,
      }));
    };

    const paintStatic = () => {
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((flake) => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 210, 255, ${flake.opacity})`;
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    resize();
    seed();

    if (reduceMotion) {
      paintStatic();
      const onResize = () => {
        resize();
        seed();
        paintStatic();
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    let t = 0;
    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((flake) => {
        flake.y -= flake.speed; 
        flake.x += Math.sin(t * 0.004 + flake.phase) * flake.drift * 0.4;
        if (flake.y < -4) {
          flake.y = height + 4;
          flake.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 210, 255, ${flake.opacity})`;
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    const onResize = () => {
      resize();
      seed();
    };
    window.addEventListener('resize', onResize);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="learn-particles" aria-hidden="true" />;
}

/* =======================================================================
   DASHBOARD COMPONENTS
======================================================================= */

const WelcomeAndSearch = () => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const searchInputRef = useRef(null);

  const QUICK_PILLS = ['ABR', 'PTA', 'Cochlear Implant', 'Dysarthria', 'Down Syndrome'];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowPopup(false);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.2, ease: EASE }}
      className="dashboard-section"
    >
      <div className="welcome-header">
        <div className="welcome-text">
          <h2>Ready to expand your knowledge?</h2>
          <p>Build your foundational understanding of clinical excellence and practice.</p>
        </div>
        
        <div className="welcome-search-wrapper" style={{ position: 'relative', width: '100%', maxWidth: '600px', flex: 1 }}>
          <AnimatePresence>
            {showPopup && (
              <motion.div
                initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ type: 'spring', stiffness: 80, damping: 20 }}
                style={{
                  position: 'absolute',
                  bottom: '100%',
                  left: '20px',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.7rem 1.35rem',
                  background: 'rgba(8, 14, 23, 0.65)',
                  backdropFilter: 'blur(24px) saturate(140%)',
                  WebkitBackdropFilter: 'blur(24px) saturate(140%)',
                  border: '1px solid rgba(0, 210, 255, 0.3)',
                  borderRadius: '100px',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.6), 0 0 24px rgba(0,210,255,0.18)',
                  zIndex: 20,
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap'
                }}
              >
                <Search size={14} color="#00d2ff" style={{ filter: 'drop-shadow(0 0 4px rgba(0,210,255,0.5))' }} />
                <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#ffffff', letterSpacing: '0.01em' }}>
                  Press Escape to clear
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <div
            className="medicle-glass"
            style={{
              padding: '1.1rem 1.65rem',
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.9rem',
              borderColor: searchFocused ? 'rgba(0,210,255,0.45)' : 'rgba(150, 175, 235, 0.12)',
              boxShadow: searchFocused
                ? '0 0 32px rgba(0,210,255,0.2), 0 20px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)'
                : '0 20px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
              transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
            }}
          >
            <Search size={18} color={searchFocused ? "#00d2ff" : "rgba(255,255,255,0.4)"} strokeWidth={2} style={{ flexShrink: 0, transition: 'color 0.3s' }} />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search anatomy, cochlea, aphasia, PTA…"
              onFocus={() => { setSearchFocused(true); setShowPopup(true); }}
              onBlur={() => { setSearchFocused(false); setShowPopup(false); }}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                color: '#ffffff',
                fontSize: '1rem',
                outline: 'none',
                letterSpacing: '0.01em',
                fontFamily: 'Inter, sans-serif',
              }}
            />
            <ChevronRight size={15} color="rgba(255,255,255,0.2)" strokeWidth={2} />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            {QUICK_PILLS.map((pill, i) => (
              <button
                key={i}
                className="search-pill"
                style={{
                  padding: '0.55rem 1.2rem',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '100px',
                  fontSize: '0.85rem',
                  fontWeight: '500',
                  color: 'rgba(255,255,255,0.8)',
                  cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  backdropFilter: 'blur(12px)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(0,210,255,0.1)';
                  e.currentTarget.style.borderColor = 'rgba(0,210,255,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                }}
              >
                {pill}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const ContinueReading = () => {
  const router = useRouter();
  const [progressData, setProgressData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!session) {
          setIsLoading(false);
          return;
        }

        // Adjust table ('user_progress') and columns to match your exact schema
        const { data, error } = await supabase
          .from('user_progress') 
          .select('topic_title, completed_sections, total_sections, mins_remaining, url')
          .eq('user_id', session.user.id)
          .order('last_accessed', { ascending: false })
          .limit(1)
          .single();

        if (!error && data) {
          setProgressData(data);
        }
      } catch (err) {
        console.error('Error fetching reading progress:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProgress();
  }, [supabase]);

  if (isLoading) {
    return (
      <motion.section className="dashboard-section">
        <div className="medicle-glass feature-card continue-card" style={{ opacity: 0.6 }}>
          <div className="continue-content">
            <div className="continue-eyebrow skeleton-box" style={{ width: '120px', height: '14px' }} />
            <div className="skeleton-box" style={{ width: '250px', height: '24px', margin: '8px 0 16px' }} />
            <div className="skeleton-box" style={{ width: '180px', height: '14px', marginBottom: '24px' }} />
            <div className="progress-track skeleton-box" />
          </div>
        </div>
      </motion.section>
    );
  }

  if (!progressData) {
    // FALLBACK: User hasn't started learning yet
    return (
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
        className="dashboard-section"
      >
        <div className="medicle-glass feature-card continue-card empty-state-card">
          <div className="empty-state-content">
            <div className="empty-icon-wrapper">
              <BookOpen size={28} color="#00d2ff" />
            </div>
            <h3>You haven't started learning yet!</h3>
            <p>Dive into the knowledge base to build your clinical foundation and track your progress right here.</p>
            <button 
              onClick={() => router.push('/categories')}
              className="medicle-button medicle-button-primary pulse-hover"
              style={{ marginTop: '16px' }}
            >
              Browse Categories <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </motion.section>
    );
  }

  // ACTIVE PROGRESS
  // Using dynamic data from Supabase, with mathematical progress calculation
  const progressPercent = Math.round((progressData.completed_sections / progressData.total_sections) * 100) || 0;

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
      className="dashboard-section"
    >
      <div className="medicle-glass feature-card continue-card">
        <div className="continue-content">
          <div className="continue-eyebrow">
            <span className="live-dot" /> Pick up where you left off
          </div>
          <h3>{progressData.topic_title || 'Cranial Nerves & Neurophysiology'}</h3>
          <div className="continue-meta">
            <span>Section {progressData.completed_sections || 0} / {progressData.total_sections || 0} Completed</span>
            <span className="dot-divider">•</span>
            <span>~{progressData.mins_remaining || 0} mins remaining</span>
          </div>
          <div className="progress-track">
            <motion.div 
              className="progress-fill" 
              initial={{ width: 0 }} 
              whileInView={{ width: `${progressPercent}%` }} 
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: EASE, delay: 0.4 }}
            />
          </div>
        </div>
        <button 
          onClick={() => router.push(progressData.url || '/categories')}
          className="medicle-button medicle-button-primary pulse-hover"
        >
          Continue Reading <Play size={16} fill="currentColor" />
        </button>
      </div>
    </motion.section>
  );
};

const DailyMotivation = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.5, ease: EASE }}
      className="dashboard-section motivation-section"
    >
      <h2 className="quote-text">
        "Every great clinician begins with understanding. Build your foundation before applying it to practice."
      </h2>
    </motion.section>
  );
};

/* =======================================================================
   MAIN PAGE LAYOUT
======================================================================= */

export default function LearnPage() {
  const router = useRouter();
  const { scrollY } = useScroll();
  
  const heroY = useTransform(scrollY, [0, 600], [0, -100]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <div className="learn-page">
      {/* GLOBAL NAVBAR */}
      <Navbar />

      {/* FIXED HERO */}
      <div className="learn-hero">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, ease: EASE }}
          style={{ position: 'absolute', inset: 0, zIndex: 1 }}
        >
          <div 
            style={{ 
              position: 'absolute', 
              inset: 0, 
              backgroundImage: `url(${LEARN_BG})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center',
              filter: 'saturate(0.86) brightness(0.78) contrast(1.04)' 
            }} 
          />
        </motion.div>

        <motion.div 
          className="learn-hero-wash" 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: EASE, delay: 0.2 }}
        />
        <motion.div 
          className="learn-hero-vignette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 2, ease: EASE, delay: 0.3 }}
        />
        <AmbientParticles />

        <motion.div 
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10,
            pointerEvents: 'none',
            y: heroY,
            opacity: heroOpacity,
            willChange: 'transform, opacity' 
          }}
        >
          <div className="learn-hero-content">
            <motion.p 
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
            >
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              Read · Learn · Master
            </motion.p>
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 25, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.65 }}
            >
              Knowledge Hub
            </motion.h1>
            <motion.p 
              className="hero-description"
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.8 }}
            >
              Build the foundation of clinical excellence. 
              <br />
              Master core concepts before applying them in real clinical practice.
            </motion.p>

            {/* Start Learning Button Connected to Categories */}
            <motion.button 
              onClick={() => router.push('/categories')}
              className="hero-start-btn"
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.95 }}
              style={{ pointerEvents: 'auto' }}
            >
              Start Learning <ChevronRight size={18} />
            </motion.button>
          </div>
          
          <motion.div 
            className="learn-scroll-cue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 1.4 }}
          >
            <span />
          </motion.div>
        </motion.div>
      </div>

      {/* DASHBOARD CONTENT */}
      <div className="dashboard-layout">
        <WelcomeAndSearch />
        <ContinueReading />
        <DailyMotivation />
      </div>

      {/* GLOBAL FOOTER */}
      <div style={{ position: 'relative', zIndex: 20 }}>
        <Footer />
      </div>

      <style>{`
        :root {
          --ink-0: #eef2fb;
          --ink-1: rgba(222, 230, 250, 0.86);
          --ink-2: rgba(196, 208, 232, 0.68);
          --ink-3: rgba(170, 184, 214, 0.5);
          --night-base: #050608;
          --glass-fill: rgba(18, 23, 42, 0.46);
          --glass-border: rgba(150, 175, 235, 0.12);
          --glass-border-strong: rgba(160, 185, 245, 0.25);
        }

        * { box-sizing: border-box; }

        .learn-page {
          min-height: 100vh;
          color: var(--ink-0);
          background: var(--night-base);
          position: relative;
          overflow-x: hidden;
          font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
        }

        /* HERO STYLES */
        .learn-hero { position: fixed; inset: 0; height: 100dvh; width: 100%; overflow: hidden; z-index: 1; }
        .learn-hero-wash { position: fixed; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(120% 90% at 18% 22%, rgba(0, 210, 255, 0.1), transparent 56%), linear-gradient(180deg, rgba(5, 6, 8, 0.3) 0%, rgba(5, 6, 8, 0.5) 46%, rgba(5, 6, 8, 0.9) 100%); }
        .learn-hero-vignette { position: fixed; inset: 0; z-index: 3; pointer-events: none; background: radial-gradient(120% 85% at 50% 100%, rgba(5, 6, 8, 0.95) 0%, rgba(5, 6, 8, 0.3) 62%, transparent 100%); }
        .learn-particles { position: fixed; inset: 0; width: 100%; height: 100dvh; z-index: 4; pointer-events: none; mix-blend-mode: screen; }
        
        .learn-hero-content { position: absolute; inset: 0; width: 100%; height: 100dvh; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 22px; padding: 0 clamp(1.5rem, 7vw, 4rem); max-width: 720px; pointer-events: none; }
        
        .hero-eyebrow { display: inline-flex; align-items: center; gap: 10px; margin: 0; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.32em; text-transform: uppercase; color: #00d2ff; opacity: 0.8; }
        .hero-eyebrow-dot { width: 5px; height: 5px; border-radius: 50%; background: #00d2ff; box-shadow: 0 0 10px 2px rgba(0, 210, 255, 0.55); }
        .hero-title { margin: 0; font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem, 9vw, 6.4rem); line-height: 0.96; font-weight: 600; letter-spacing: -0.02em; color: var(--ink-0); text-shadow: 0 20px 60px rgba(0, 0, 0, 0.8); }
        .hero-description { margin: 0; max-width: 480px; font-size: 1.1rem; font-weight: 400; line-height: 1.7; color: var(--ink-1); }
        
        /* Hero Start Button Styling */
        .hero-start-btn {
          margin-top: 12px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 16px 36px;
          border-radius: 100px;
          background: rgba(0, 210, 255, 0.08);
          border: 1px solid rgba(0, 210, 255, 0.3);
          color: #ffffff;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 10px 30px rgba(0, 210, 255, 0.15), inset 0 0 15px rgba(0, 210, 255, 0.1);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .hero-start-btn:hover {
          background: rgba(0, 210, 255, 0.15);
          box-shadow: 0 15px 40px rgba(0, 210, 255, 0.25), inset 0 0 20px rgba(0, 210, 255, 0.2);
          transform: translateY(-3px);
          border-color: rgba(0, 210, 255, 0.6);
        }

        .learn-scroll-cue { position: absolute; left: 50%; bottom: 36px; width: 22px; height: 36px; border-radius: 14px; border: 1.5px solid rgba(0, 210, 255, 0.3); transform: translateX(-50%); pointer-events: none; }
        .learn-scroll-cue span { position: absolute; top: 7px; left: 50%; width: 3px; height: 7px; margin-left: -1.5px; border-radius: 2px; background: rgba(0, 210, 255, 0.7); animation: scrollCueDrop 2.4s ease-in-out infinite; }

        @keyframes scrollCueDrop {
          0% { opacity: 0; transform: translateY(0); }
          30% { opacity: 1; }
          70% { opacity: 1; transform: translateY(12px); }
          100% { opacity: 0; transform: translateY(14px); }
        }

        /* ---------------------------------------------------
           DASHBOARD ARCHITECTURE 
        ---------------------------------------------------- */
        
        .dashboard-layout {
          position: relative;
          z-index: 20;
          margin-top: 100dvh;
          background: var(--night-base);
          padding: clamp(40px, 8vw, 80px) clamp(16px, 5vw, 64px) clamp(40px, 8vw, 80px); 
          display: flex;
          flex-direction: column;
          gap: clamp(60px, 12vw, 120px);
          max-width: 1400px;
          margin-left: auto;
          margin-right: auto;
          border-top-left-radius: 40px;
          border-top-right-radius: 40px;
          box-shadow: 0 -30px 100px rgba(0,0,0,0.8);
        }

        .dashboard-layout::before {
          content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
          background: radial-gradient(120% 40% at 50% 0%, rgba(0, 210, 255, 0.05), transparent 60%);
        }

        .dashboard-section { position: relative; width: 100%; z-index: 1; }

        /* Core Glass Class */
        .medicle-glass {
          background: linear-gradient(150deg, rgba(8, 14, 23, 0.6), rgba(5, 6, 8, 0.5));
          border: 1px solid var(--glass-border);
          box-shadow: 0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 20px 40px rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-radius: 24px;
        }

        /* Shared Typography */
        h2 { font-size: clamp(2rem, 4vw, 2.75rem); font-family: 'Cormorant Garamond', serif; font-weight: 600; letter-spacing: -0.02em; margin: 0 0 12px; }
        h3 { font-size: 1.35rem; font-weight: 600; margin: 0 0 8px; letter-spacing: -0.01em; }
        p { color: var(--ink-2); line-height: 1.6; margin: 0; }

        /* Buttons */
        .medicle-button { display: inline-flex; align-items: center; justify-content: center; gap: 10px; font-weight: 600; padding: 14px 28px; border-radius: 100px; border: none; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); font-size: 0.95rem; }
        .medicle-button:hover { transform: translateY(-2px); }
        .medicle-button-primary { background: #eef2fb; color: #070a13; }
        
        /* ================== WELCOME & SEARCH ================== */
        .welcome-header { display: flex; flex-direction: column; gap: 24px; align-items: stretch; }
        @media (min-width: 1024px) {
          .welcome-header { flex-direction: row; justify-content: space-between; align-items: center; gap: 40px; }
        }
        .welcome-text { max-width: 500px; text-align: center; }
        @media (min-width: 1024px) {
          .welcome-text { text-align: left; }
        }

        /* ================== CONTINUE READING ================== */
        .continue-card {
          padding: clamp(20px, 4vw, 40px);
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 24px;
          background: linear-gradient(135deg, rgba(10, 20, 35, 0.6), rgba(5, 10, 20, 0.5));
          border-color: rgba(0, 210, 255, 0.2);
        }
        @media (min-width: 768px) {
          .continue-card {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            gap: 30px;
          }
        }
        .continue-eyebrow { display: flex; align-items: center; gap: 10px; font-size: 0.85rem; color: #00d2ff; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; }
        .live-dot { width: 8px; height: 8px; background: #00d2ff; border-radius: 50%; box-shadow: 0 0 12px #00d2ff; animation: pulseDot 2s infinite; }
        @keyframes pulseDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } }
        .continue-meta { display: flex; align-items: center; gap: 12px; font-size: 0.95rem; color: var(--ink-2); margin-bottom: 24px; }
        .dot-divider { color: var(--ink-3); }
        .progress-track { width: 100%; max-width: 100%; height: 6px; background: rgba(255,255,255,0.06); border-radius: 6px; overflow: hidden; }
        @media (min-width: 768px) {
          .progress-track { max-width: 400px; }
        }
        
        /* Loading Skeleton for Continue */
        .skeleton-box { background: rgba(255,255,255,0.08); border-radius: 6px; animation: skeletonPulse 1.5s ease-in-out infinite alternate; }
        @keyframes skeletonPulse { from { opacity: 0.6; } to { opacity: 1; } }

        /* Empty State */
        .empty-state-card { justify-content: center; text-align: center; border-style: dashed; padding: 60px 40px; }
        .empty-state-content { display: flex; flex-direction: column; align-items: center; max-width: 450px; margin: 0 auto; }
        .empty-icon-wrapper { width: 64px; height: 64px; border-radius: 50%; background: rgba(0, 210, 255, 0.1); display: flex; align-items: center; justify-content: center; margin-bottom: 20px; box-shadow: 0 0 20px rgba(0, 210, 255, 0.15); }
        .empty-state-card p { margin-bottom: 24px; font-size: 1rem; }

        /* ================== MOTIVATION ================== */
        .motivation-section { text-align: center; padding: 60px 0; }
        .quote-text { font-size: clamp(1.8rem, 3vw, 2.5rem); font-weight: 400; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; color: var(--ink-1); max-width: 800px; margin: 0 auto; line-height: 1.4; opacity: 0.8; }
      `}</style>
    </div>
  );
}