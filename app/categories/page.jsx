'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  BookOpen,
  Layers,
  Stethoscope,
  Target,
  Activity,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

const EASE = [0.16, 1, 0.3, 1];

/* ─────────────────────────────────────────────
   Category Data (Updated List)
───────────────────────────────────────────── */
const CATEGORIES = [
  {
    slug: 'terminologies',
    title: 'Terminologies',
    description: 'Master essential medical terminology used throughout ASLP.',
    count: '128 Topics',
    Icon: BookOpen,
    accent: '#00e5ff', 
    image: 'https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'flashcards',
    title: 'Flashcards',
    description: 'Quickly memorize and test your knowledge with interactive flashcards.',
    count: 'Active Feature',
    Icon: Layers,
    accent: '#ff006e', 
    image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=800&q=80',
    isSpecial: true, 
  },
  {
    slug: 'case-practice',
    title: 'Case Practice',
    description: 'Apply your knowledge to real-world clinical scenarios and case studies.',
    count: 'Coming Soon',
    Icon: Stethoscope,
    accent: '#3a86ff', 
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'mcq-practice',
    title: 'MCQ Practice',
    description: 'Test your understanding with comprehensive multiple-choice questions.',
    count: 'Coming Soon',
    Icon: Target,
    accent: '#00b4d8', 
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'dashboard',
    title: 'Dashboard',
    description: 'Track your progress, view statistics, and manage your learning journey.',
    count: 'Overview',
    Icon: Activity,
    accent: '#48cae4', 
    image: 'https://images.unsplash.com/photo-1612776572997-76cc42e058c3?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'clinical-pearls',
    title: 'Clinical Pearls',
    description: 'High-yield facts, tips, and clinical insights for clinical excellence.',
    count: 'Coming Soon',
    Icon: Sparkles,
    accent: '#5e60ce', 
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=800&q=80',
  },
];

/* ─────────────────────────────────────────────
   Category Tile Component
───────────────────────────────────────────── */
const CategoryTile = ({ cat, index, onNavigate }) => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  const col = index % 3;
  const row = Math.floor(index / 3);
  const stagger = col * 0.08 + row * 0.06;

  const specialAnimation = cat.isSpecial ? {
    y: [0, -6, 0],
    opacity: [0.8, 1, 0.8], 
    boxShadow: [
      `0 12px 40px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.06), 0 0 15px rgba(255,0,110,0.2)`,
      `0 20px 50px rgba(255,0,110,0.25), inset 0 1px 1px rgba(255,255,255,0.15), 0 0 30px rgba(255,0,110,0.4)`,
      `0 12px 40px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.06), 0 0 15px rgba(255,0,110,0.2)`
    ],
    borderColor: [
      'rgba(255,0,110,0.3)',
      'rgba(255,0,110,0.8)',
      'rgba(255,0,110,0.3)'
    ]
  } : {};

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? (cat.isSpecial && !hovered ? specialAnimation : { opacity: 1, y: 0 }) : {}}
      transition={
        cat.isSpecial && !hovered
        ? { duration: 3, repeat: Infinity, ease: "easeInOut", delay: stagger }
        : { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: stagger }
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onNavigate(cat.slug)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onNavigate(cat.slug); }}
      aria-label={`Explore ${cat.title}`}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '20px',
        cursor: 'pointer',
        background: 'rgba(5, 9, 16, 0.45)',
        backdropFilter: 'blur(48px) saturate(140%)',
        WebkitBackdropFilter: 'blur(48px) saturate(140%)',
        border: `1px solid ${hovered ? cat.accent + '80' : 'rgba(255,255,255,0.05)'}`,
        boxShadow: hovered && !cat.isSpecial
          ? `0 24px 60px rgba(0,0,0,0.85), 0 0 40px ${cat.accent}20, inset 0 1px 1px rgba(255,255,255,0.12)`
          : `0 12px 40px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.06)`,
        transform: hovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0px) scale(1)',
        transition: cat.isSpecial ? 'transform 0.4s ease' : 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
        minHeight: '260px',
        display: 'flex',
        flexDirection: 'column',
        outline: 'none',
      }}
    >
      {cat.isSpecial && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ position: 'absolute', top: '15px', right: '15px', zIndex: 20, opacity: hovered ? 1 : 0.6 }}
        >
          <Sparkles size={20} color={cat.accent} />
        </motion.div>
      )}

      <div style={{
        position: 'absolute',
        inset: '-20px', 
        backgroundImage: `url(${cat.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transform: hovered ? 'scale(1.08)' : 'scale(1.0)',
        transition: 'transform 1.2s cubic-bezier(0.16,1,0.3,1)',
        opacity: 0.15,
        filter: 'blur(3px)',
        willChange: 'transform',
      }} />

      <div style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(160deg, rgba(5,9,16,0.6) 0%, rgba(3,5,10,0.95) 100%)`,
        transition: 'opacity 0.8s ease',
      }} />

      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(circle at 50% 0%, ${cat.accent}25 0%, transparent 70%)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.6s ease',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(1.6rem, 2.5vw, 2rem)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        flex: 1,
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '14px',
          background: hovered ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(12px)',
          border: `1px solid ${hovered ? cat.accent + '70' : 'rgba(255,255,255,0.08)'}`,
          boxShadow: hovered 
            ? `0 0 30px ${cat.accent}40, inset 0 1px 1px rgba(255,255,255,0.3)` 
            : `inset 0 1px 1px rgba(255,255,255,0.1)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.6rem',
          transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
          flexShrink: 0,
        }}>
          <cat.Icon 
            size={22} 
            color={hovered ? '#ffffff' : cat.accent} 
            strokeWidth={1.8} 
            style={{ 
              filter: hovered ? `drop-shadow(0 0 10px ${cat.accent})` : 'none',
              transition: 'all 0.6s ease'
            }} 
          />
        </div>

        <h3 style={{
          fontFamily: 'Cormorant Garamond, Georgia, serif',
          fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
          fontWeight: '700',
          color: '#ffffff',
          letterSpacing: '-0.015em',
          lineHeight: 1.2,
          marginBottom: '0.8rem',
        }}>
          {cat.title}
        </h3>

        <p style={{
          fontSize: '0.9rem',
          color: 'rgba(255,255,255,0.6)',
          lineHeight: 1.6,
          marginBottom: 'auto',
          paddingBottom: '1.6rem',
          flex: 1,
        }}>
          {cat.description}
        </p>

        <div style={{
          height: '1px',
          width: '100%',
          background: `linear-gradient(90deg, transparent, ${cat.accent}${hovered ? '80' : '30'}, transparent)`,
          marginBottom: '1.2rem',
          transition: 'background 0.6s ease',
        }} />

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: '700',
            letterSpacing: '0.1em',
            color: cat.isSpecial ? '#ff006e' : (hovered ? '#ffffff' : cat.accent),
            opacity: hovered ? 1 : 0.85,
            textTransform: 'uppercase',
            transition: 'all 0.6s ease',
          }}>
            {cat.count}
          </span>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.85rem',
            fontWeight: '600',
            color: hovered ? '#ffffff' : 'rgba(255,255,255,0.4)',
            transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
          }}>
            <span style={{ letterSpacing: hovered ? '0.05em' : '0.02em', transition: 'all 0.6s ease' }}>
              Explore
            </span>
            <ArrowRight
              size={16}
              strokeWidth={2.5}
              color={hovered ? cat.accent : 'rgba(255,255,255,0.3)'}
              style={{ 
                transform: `translateX(${hovered ? '8px' : '0px'})`,
                transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)' 
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ─────────────────────────────────────────────
   Ambient Particles for Hero
───────────────────────────────────────────── */
function AmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let W, H;
    const resize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const pts = Array.from({ length: 45 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.2 + 0.4,
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.1,
      o: Math.random() * 0.3 + 0.1,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,210,255,${p.o})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  
  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.6 }} />;
}

/* ─────────────────────────────────────────────
   Main Page Component
───────────────────────────────────────────── */
export default function LearnCategoriesPage() {
  const router = useRouter();
  const { scrollY } = useScroll();
  
  // Parallax constraints adapted for buttery smooth performance
  const heroY = useTransform(scrollY, [0, 500], [0, -220]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const [pageLoaded, setPageLoaded] = useState(false);
  useEffect(() => { requestAnimationFrame(() => setPageLoaded(true)); }, []);
  const spring = (d) => ({ type: 'spring', stiffness: 80, damping: 20, mass: 1, delay: d });

  /* ── Connected Routing Logic ── */
  const handleNavigation = (slug) => {
    switch (slug) {
      case 'terminologies':
        router.push('/terminologies');
        break;
      case 'flashcards':
        router.push('/flashcards');
        break;
      case 'dashboard':
        router.push('/dashboard');
        break;
      default:
        // Case Practice, MCQ Practice, Clinical Pearls route to coming soon
        router.push('/coming-soon');
        break;
    }
  };

  return (
    <div className="categories-page">
      {/* GLOBAL NAVBAR */}
      <Navbar />

      {/* FIXED HERO (Animates Up and Fades on Scroll) */}
      <div className="categories-hero">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, ease: EASE }}
          style={{ position: 'absolute', inset: 0, zIndex: 1 }}
        >
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url('https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=2000&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'saturate(0.6) brightness(0.4) contrast(1.2)'
          }} />
        </motion.div>

        <motion.div 
          className="categories-hero-wash" 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: EASE, delay: 0.2 }}
        />
        <motion.div 
          className="categories-hero-vignette"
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
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            willChange: 'transform, opacity' // Hardware acceleration for smooth scroll
          }}
        >
          <div className="categories-hero-content">
            <motion.div
              initial={{ y: 15, opacity: 0, filter: 'blur(5px)' }}
              animate={pageLoaded ? { y: 0, opacity: 1, filter: 'blur(0px)' } : {}}
              transition={spring(0.5)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 1rem',
                background: 'rgba(0,210,255,0.06)',
                border: '1px solid rgba(0,210,255,0.2)',
                borderRadius: '100px',
                fontSize: '0.75rem',
                fontWeight: '600',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#00d2ff',
                marginBottom: '1.25rem',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00d2ff', display: 'inline-block', boxShadow: '0 0 10px #00d2ff' }} />
              Knowledge Dashboard
            </motion.div>

            <motion.h1
              initial={{ y: 25, opacity: 0, filter: 'blur(12px)' }}
              animate={pageLoaded ? { y: 0, opacity: 1, filter: 'blur(0px)' } : {}}
              transition={spring(0.65)}
              className="hero-title"
            >
              Choose What You Want <span className="gradient-text">to Study</span>
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0, filter: 'blur(8px)' }}
              animate={pageLoaded ? { y: 0, opacity: 1, filter: 'blur(0px)' } : {}}
              transition={spring(0.8)}
              className="hero-description"
            >
              Select a category to begin learning, tracking your progress, and mastering essential facts.
            </motion.p>
          </div>
          
          <motion.div 
            className="categories-scroll-cue"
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
        <section className="dashboard-section grid-section">
          <div
            className="cat-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
            }}
          >
            <AnimatePresence>
              {CATEGORIES.map((cat, i) => (
                <CategoryTile key={cat.slug} cat={cat} index={i} onNavigate={handleNavigation} />
              ))}
            </AnimatePresence>
          </div>
        </section>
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
          --night-base: #070a13;
          --glass-fill: rgba(18, 23, 42, 0.46);
          --glass-border: rgba(150, 175, 235, 0.12);
          --glass-border-strong: rgba(160, 185, 245, 0.25);
        }

        * { box-sizing: border-box; }

        .categories-page {
          min-height: 100vh;
          color: var(--ink-0);
          background: var(--night-base);
          position: relative;
          overflow-x: hidden;
          font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
        }

        /* HERO STYLES */
        .categories-hero { position: fixed; inset: 0; height: 100vh; width: 100%; overflow: hidden; z-index: 1; }
        .categories-hero-wash { position: fixed; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(120% 90% at 18% 22%, rgba(0, 210, 255, 0.12), transparent 56%), radial-gradient(80% 70% at 86% 86%, rgba(72, 60, 150, 0.14), transparent 60%), linear-gradient(180deg, rgba(7, 10, 20, 0.22) 0%, rgba(7, 10, 22, 0.5) 46%, rgba(6, 8, 18, 0.9) 100%); }
        .categories-hero-vignette { position: fixed; inset: 0; z-index: 3; pointer-events: none; background: radial-gradient(120% 85% at 50% 100%, rgba(5, 7, 14, 0.95) 0%, rgba(5, 7, 14, 0.3) 62%, transparent 100%); }
        .categories-hero-content { position: absolute; inset: 0; width: 100%; height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 15px; padding: 0 7vw; pointer-events: none; }
        
        .hero-title { margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: clamp(2.4rem, 6vw, 4.5rem); line-height: 1.15; font-weight: 600; letter-spacing: -0.02em; color: var(--ink-0); text-shadow: 0 20px 60px rgba(4, 6, 14, 0.55); text-align: center; }
        .hero-description { margin: 0; max-width: 550px; font-size: 1.1rem; font-weight: 400; line-height: 1.65; color: var(--ink-1); text-align: center; }
        
        .categories-scroll-cue { position: absolute; left: 50%; bottom: 36px; width: 22px; height: 36px; border-radius: 14px; border: 1.5px solid rgba(0, 210, 255, 0.3); transform: translateX(-50%); pointer-events: none; }
        .categories-scroll-cue span { position: absolute; top: 7px; left: 50%; width: 3px; height: 7px; margin-left: -1.5px; border-radius: 2px; background: rgba(0, 210, 255, 0.7); animation: scrollCueDrop 2.4s ease-in-out infinite; }

        @keyframes scrollCueDrop {
          0% { opacity: 0; transform: translateY(0); }
          30% { opacity: 1; }
          70% { opacity: 1; transform: translateY(12px); }
          100% { opacity: 0; transform: translateY(14px); }
        }
        
        @keyframes gradientDrift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .gradient-text {
          background: linear-gradient(120deg, #ffffff 0%, #e0f4fa 30%, #00d2ff 70%, #ffffff 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientDrift 8s linear infinite;
        }

        /* ---------------------------------------------------
           DASHBOARD ARCHITECTURE 
        ---------------------------------------------------- */
        
        .dashboard-layout {
          position: relative;
          z-index: 20;
          margin-top: 100vh;
          margin-bottom: 80px; /* Space added above the footer */
          background: var(--night-base);
          padding: 80px clamp(16px, 5vw, 64px) 80px; 
          display: flex;
          flex-direction: column;
          gap: 60px; 
          max-width: 1400px;
          margin-left: auto;
          margin-right: auto;
          border-radius: 40px; /* Applies curved corners to the bottom as well */
          box-shadow: 0 -30px 100px rgba(0,0,0,0.8), 0 30px 100px rgba(0,0,0,0.6); /* Added shadow to the bottom */
        }

        .dashboard-layout::before {
          content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
          background: radial-gradient(120% 40% at 50% 0%, rgba(0, 210, 255, 0.05), transparent 60%);
        }

        .dashboard-section { position: relative; width: 100%; z-index: 1; }
        .grid-section { max-width: 1260px; margin: 0 auto; }

        @media (max-width: 900px) {
          .cat-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .cat-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}