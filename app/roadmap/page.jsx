'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Activity,
  Clock,
  Sparkles,
  ArrowRight,
  Microscope,
  Search,
  BookOpen,
  LayoutDashboard
} from 'lucide-react';
import Navbar from '../components/Navbar';

/* ─────────────────────────────────────────────
   Premium Clinical-Tech Abstract Background
───────────────────────────────────────────── */
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=2000&q=80';

const RoadmapPage = () => {
  const router = useRouter();
  const particlesRef = useRef(null);

  const [pageLoaded, setPageLoaded] = useState(false);

  /* ── Fire global layout reveal animation immediately upon mount ── */
  useEffect(() => {
    requestAnimationFrame(() => {
      setPageLoaded(true);
    });
  }, []);

  /* ── Shared Spring Configuration ── */
  const springTransition = (delayTime) => ({
    type: 'spring',
    stiffness: 75,
    damping: 18,
    mass: 0.9,
    delay: delayTime,
  });

  /* ── Canvas particle field ── */
  useEffect(() => {
    const canvas = particlesRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let W, H;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.0 + 0.4,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.12,
      o: Math.random() * 0.4 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 210, 255, ${p.o})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  /* ── Handle Contact Button Click ── */
  const handleContactClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const timelineData = [
    {
      id: 'completed',
      title: 'Foundation Complete',
      desc: 'The foundations of Medicle have been established. These features are already available and continuously refined.',
      icon: CheckCircle2,
      color: '#10b981', // Softer green glow
      items: [
        'Premium Homepage',
        'About Medicle',
        'Authentication',
        'Contact System',
        'Terminologies',
        'Responsive Layout',
        'Premium UI System'
      ],
      customStyle: {
        scale: 0.96, // Slightly smaller
        shadow: '0 12px 30px rgba(16, 185, 129, 0.08)',
        border: 'rgba(16, 185, 129, 0.15)',
        bg: 'rgba(8, 14, 23, 0.45)',
        hoverLift: '-2px',
        hoverShadow: '0 20px 40px rgba(16, 185, 129, 0.15), 0 0 20px rgba(16, 185, 129, 0.05)'
      }
    },
    {
      id: 'building',
      title: 'The Next Chapter',
      subtitle: 'Currently Building',
      desc: 'These features are actively under development and will define the next stage of Medicle.',
      icon: Activity,
      color: '#00d2ff', // Brighter blue glow
      hasPulse: true,
      items: [
        'Clinical Practice Cases',
        'Interactive Flashcards',
        'Advanced Search',
        'Student Dashboard'
      ],
      customStyle: {
        scale: 1.03, // Largest, visual focal point
        shadow: '0 20px 50px rgba(0, 210, 255, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.1)',
        border: 'rgba(0, 210, 255, 0.35)',
        bg: 'linear-gradient(145deg, rgba(8, 20, 35, 0.7) 0%, rgba(5, 6, 8, 0.5) 100%)',
        hoverLift: '-6px',
        hoverShadow: '0 30px 60px rgba(0, 210, 255, 0.25), 0 0 30px rgba(0, 210, 255, 0.15)',
        isFloating: true
      }
    },
    {
      id: 'next',
      title: 'Expanding the Learning Experience',
      subtitle: 'Coming Next',
      desc: 'Once the core learning tools are complete, Medicle will begin connecting everything into one intelligent learning ecosystem.',
      icon: Clock,
      color: '#ffffff', // Clean white
      items: [
        'Bookmarks',
        'Saved Collections',
        'Progress Tracking',
        'Learning Streaks',
        'Personal Notes',
        'Resource Library'
      ],
      customStyle: {
        scale: 1, // Normal
        shadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
        border: 'rgba(255, 255, 255, 0.06)', // Thinner, lighter border
        bg: 'rgba(8, 14, 23, 0.3)',
        hoverLift: '-3px',
        hoverShadow: '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 15px rgba(255, 255, 255, 0.05)'
      }
    },
    {
      id: 'future',
      title: 'The Long-Term Vision',
      subtitle: 'Future Vision',
      desc: 'These ideas represent where Medicle hopes to go in the future.',
      icon: Sparkles,
      color: '#a855f7', // Subtle blue-violet
      isGradient: true,
      items: [
        'AI Study Assistant',
        'Clinical Simulations',
        'Adaptive Learning Paths',
        'Voice-based Revision',
        'Audiogram Simulator',
        'Speech Disorder Visualizer',
        'Collaborative Learning',
        'Research Hub'
      ],
      customStyle: {
        scale: 1, // Normal
        shadow: '0 12px 40px rgba(168, 85, 247, 0.06)',
        border: 'rgba(168, 85, 247, 0.15)',
        bg: 'rgba(8, 12, 24, 0.4)',
        hoverLift: '-4px',
        hoverShadow: '0 24px 50px rgba(168, 85, 247, 0.12), 0 0 25px rgba(168, 85, 247, 0.08)'
      }
    }
  ];

  return (
    <div style={{
      background: '#050608',
      minHeight: '100vh',
      color: '#ffffff',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      overflowX: 'hidden',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,300;0,14..32,400;0,14..32,500;0,14..32,600;0,14..32,700;1,14..32,400&family=Cormorant+Garamond:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        html { scroll-behavior: smooth; background-color: #050608; }

        @keyframes gradientDrift {
          0%   { background-position: 0% 50%;   }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%;   }
        }
        @keyframes ambientPulse {
          0%, 100% { opacity: 0.3; transform: scale(1);    }
          50%       { opacity: 0.5; transform: scale(1.05); }
        }
        @keyframes fogDrift {
          0%   { transform: translateX(0) translateY(0);   opacity: 0.1; }
          33%  { transform: translateX(2%) translateY(-1%); opacity: 0.15; }
          66%  { transform: translateX(-1%) translateY(1%); opacity: 0.1; }
          100% { transform: translateX(0) translateY(0);   opacity: 0.1; }
        }
        @keyframes floatingCard {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes gentlePulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.15); opacity: 1; }
        }

        /* ── Typography ── */
        h1, h2, h3, h4 {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }
        h1 { font-size: clamp(2.8rem, 7vw, 4.5rem); color: #ffffff; }
        h2 { font-size: clamp(2.2rem, 5.5vw, 3.8rem); color: #ffffff; }
        h3 { font-size: clamp(1.4rem, 3vw, 2rem); font-weight: 500; }

        p { line-height: 1.8; font-weight: 400; letter-spacing: 0.01em; color: rgba(255, 255, 255, 0.85); }
        
        .gradient-text {
          background: linear-gradient(120deg, #ffffff 0%, #e0f4fa 30%, #00d2ff 70%, #ffffff 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientDrift 8s linear infinite;
        }

        /* ── Section spacing ── */
        .section-pad { padding: clamp(5rem, 12vw, 9rem) clamp(1.5rem, 5vw, 6rem); }

        /* ── Glassmorphism ── */
        .glass {
          backdrop-filter: blur(40px) saturate(130%);
          -webkit-backdrop-filter: blur(40px) saturate(130%);
          border-radius: 24px;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-color 0.5s ease, background 0.5s ease;
          will-change: transform;
        }
        
        .glass-sm {
          background: rgba(8, 14, 23, 0.35);
          backdrop-filter: blur(24px) saturate(120%);
          -webkit-backdrop-filter: blur(24px) saturate(120%);
          border: 1px solid rgba(0, 210, 255, 0.08);
          border-radius: 14px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.04);
        }

        /* ── Buttons ── */
        .btn-primary {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2.25rem;
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: #ffffff;
          background: linear-gradient(135deg, rgba(0, 210, 255, 0.2) 0%, rgba(8, 20, 35, 0.6) 100%);
          border: 1px solid rgba(0, 210, 255, 0.4);
          border-radius: 14px;
          cursor: pointer;
          backdrop-filter: blur(20px);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      background 0.4s ease,
                      border-color 0.4s ease;
          will-change: transform;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          background: linear-gradient(135deg, rgba(0, 210, 255, 0.3) 0%, rgba(8, 20, 35, 0.7) 100%);
          border-color: rgba(0, 210, 255, 0.7);
          box-shadow: 0 0 30px rgba(0, 210, 255, 0.35);
        }
        .btn-primary:active { transform: translateY(-0.5px); }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2.25rem;
          font-size: 0.95rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.9);
          background: rgba(11, 19, 36, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          cursor: pointer;
          backdrop-filter: blur(20px);
          text-decoration: none;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.4s ease,
                      background 0.4s ease;
          will-change: transform;
        }
        .btn-secondary:hover {
          transform: translateY(-2px);
          border-color: rgba(0, 210, 255, 0.3);
          background: rgba(8, 20, 35, 0.7);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        }
        .btn-secondary:active { transform: translateY(-0.5px); }

        /* ── Community Card Hover ── */
        .community-card {
          transition:
            transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.4s ease,
            background 0.4s ease;
          will-change: transform;
          border: 1px solid rgba(0, 210, 255, 0.08);
          border-radius: 24px;
        }
        .community-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0, 210, 255, 0.3) !important;
          box-shadow:
            0 24px 60px rgba(0,0,0,0.8),
            0 0 35px rgba(0, 210, 255, 0.1),
            inset 0 1px 1px rgba(255,255,255,0.1) !important;
          background: rgba(8, 20, 35, 0.6) !important;
        }

        /* ── Focus Card Hover ── */
        .focus-card {
          background: rgba(8, 14, 23, 0.45);
          backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          padding: 2rem;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-color 0.5s ease, background 0.5s ease;
        }
        .focus-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0, 210, 255, 0.25);
          background: rgba(8, 18, 30, 0.6);
          box-shadow: 0 12px 30px rgba(0,0,0,0.5), 0 0 20px rgba(0, 210, 255, 0.08);
        }

        /* ── Alternating Timeline Layout ── */
        .timeline-wrapper {
          position: relative;
          max-width: 1000px;
          margin: 0 auto;
          padding: 2rem 0;
        }
        .timeline-bg-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: rgba(255, 255, 255, 0.04);
          transform: translateX(-50%);
          z-index: 0;
        }
        .timeline-active-line {
          position: absolute;
          left: 50%;
          top: 0;
          width: 2px;
          background: linear-gradient(to bottom, transparent, #10b981 10%, #00d2ff 40%, #ffffff 70%, #a855f7 90%, transparent);
          transform: translateX(-50%);
          z-index: 1;
        }
        .timeline-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8rem;
          position: relative;
          width: 100%;
          z-index: 2;
        }
        .timeline-item:last-child {
          margin-bottom: 0;
        }
        .timeline-item:nth-child(odd) {
          flex-direction: row;
        }
        .timeline-item:nth-child(even) {
          flex-direction: row-reverse;
        }
        .timeline-content {
          width: calc(50% - 60px);
        }
        .timeline-spacer {
          width: calc(50% - 60px);
        }
        .timeline-icon-wrapper {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          z-index: 3;
        }
        
        @media (max-width: 768px) {
          .timeline-bg-line, .timeline-active-line {
            left: 24px;
            transform: none;
          }
          .timeline-item, .timeline-item:nth-child(odd), .timeline-item:nth-child(even) {
            flex-direction: column !important;
            align-items: flex-start !important;
            margin-bottom: 5rem;
          }
          .timeline-content {
            width: 100%;
            padding-left: 70px;
          }
          .timeline-spacer {
            display: none;
          }
          .timeline-icon-wrapper {
            left: 24px;
            transform: translateX(-50%);
            top: 24px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ════════════════════════════════════════
          FLOATING CANVAS PARTICLES
      ════════════════════════════════════════ */}
      <canvas
        ref={particlesRef}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0.25,
        }}
      />

      <Navbar />

      {/* ════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════ */}
      <section
        style={{
          position: 'relative',
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          padding: '0 2.5rem',
          paddingTop: '6rem',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${HERO_IMAGE})`, backgroundSize: 'cover', backgroundPosition: 'center 30%', zIndex: 0, opacity: 0.16 }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(180deg, #050608 0%, rgba(5,6,8,0.7) 60%, #050608 100%)' }} />
        
        <div style={{
          position: 'absolute',
          width: '60vw', height: '60vw',
          background: 'radial-gradient(circle, rgba(0,210,255,0.06) 0%, transparent 60%)',
          top: '40%', left: '50%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(100px)',
          animation: 'ambientPulse 14s ease-in-out infinite',
          zIndex: 2,
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 10, maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={pageLoaded ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 20, filter: 'blur(8px)' }}
            transition={springTransition(0.1)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1.1rem',
              background: 'rgba(0, 210, 255, 0.08)',
              border: '1px solid rgba(0, 210, 255, 0.25)',
              borderRadius: '100px',
              fontSize: '0.8rem',
              fontWeight: '600',
              letterSpacing: '0.06em',
              color: '#00d2ff',
              marginBottom: '2rem',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            <motion.span
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00d2ff', display: 'inline-block', boxShadow: '0 0 10px #00d2ff' }}
            />
            Currently in Active Development
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={pageLoaded ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 20, filter: 'blur(8px)' }}
            transition={springTransition(0.2)}
            style={{ lineHeight: '1.15', marginBottom: '1.5rem' }}
          >
            Building Medicle, <br />
            <span className="gradient-text">One Step at a Time</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={pageLoaded ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 20, filter: 'blur(8px)' }}
            transition={springTransition(0.3)}
          >
            <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.85)', marginBottom: '1rem', lineHeight: '1.8', maxWidth: '640px', margin: '0 auto 1rem' }}>
              Medicle is evolving alongside the ASLP community.
            </p>
            <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: '1.8', maxWidth: '640px', margin: '0 auto' }}>
              Every improvement is driven by curiosity, feedback, and one simple goal: <span style={{ color: '#00d2ff' }}>to help future clinicians learn with greater confidence.</span>
            </p>
          </motion.div>

          {/* Premium Roadmap Indicator */}
          <div style={{ marginTop: '3.5rem', display: 'flex', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
              {/* Completed */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', width: '80px' }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={pageLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ delay: 0.5, duration: 0.6, type: 'spring' }}
                  style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)', zIndex: 2 }}
                />
                <motion.span initial={{ opacity: 0 }} animate={pageLoaded ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.6 }} style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', fontWeight: '500' }}>Completed</motion.span>
              </div>

              {/* Line 1 */}
              <div style={{ width: '60px', height: '2px', background: 'rgba(255,255,255,0.1)', marginTop: '-24px', position: 'relative' }}>
                <motion.div initial={{ width: 0 }} animate={pageLoaded ? { width: '100%' } : { width: 0 }} transition={{ delay: 0.7, duration: 0.5, ease: 'easeInOut' }} style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: 'linear-gradient(90deg, #10b981, #00d2ff)' }} />
              </div>

              {/* Building */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', width: '80px' }}>
                <div style={{ position: 'relative', width: '8px', height: '8px', zIndex: 2 }}>
                  <motion.div initial={{ opacity: 0, scale: 0 }} animate={pageLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }} transition={{ delay: 1.1, duration: 0.6, type: 'spring' }} style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#00d2ff', boxShadow: '0 0 12px rgba(0, 210, 255, 0.8)' }} />
                  <motion.div animate={pageLoaded ? { scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] } : {}} transition={{ delay: 1.1, duration: 2, repeat: Infinity, ease: 'easeInOut' }} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', borderRadius: '50%', background: '#00d2ff' }} />
                </div>
                <motion.span initial={{ opacity: 0 }} animate={pageLoaded ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 1.2 }} style={{ fontSize: '0.75rem', color: '#00d2ff', fontWeight: '600' }}>Building</motion.span>
              </div>

              {/* Line 2 */}
              <div style={{ width: '60px', height: '2px', background: 'rgba(255,255,255,0.1)', marginTop: '-24px', position: 'relative' }}>
                <motion.div initial={{ width: 0 }} animate={pageLoaded ? { width: '100%' } : { width: 0 }} transition={{ delay: 1.3, duration: 0.5, ease: 'easeInOut' }} style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: 'linear-gradient(90deg, #00d2ff, rgba(255,255,255,0.4))' }} />
              </div>

              {/* Next */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', width: '80px' }}>
                <motion.div initial={{ opacity: 0, scale: 0 }} animate={pageLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }} transition={{ delay: 1.7, duration: 0.6, type: 'spring' }} style={{ width: '8px', height: '8px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.4)', background: '#050608', zIndex: 2 }} />
                <motion.span initial={{ opacity: 0 }} animate={pageLoaded ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 1.8 }} style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontWeight: '500' }}>Next</motion.span>
              </div>

              {/* Line 3 */}
              <div style={{ width: '60px', height: '2px', background: 'rgba(255,255,255,0.1)', marginTop: '-24px', position: 'relative' }}>
                <motion.div initial={{ width: 0 }} animate={pageLoaded ? { width: '100%' } : { width: 0 }} transition={{ delay: 1.9, duration: 0.5, ease: 'easeInOut' }} style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: 'rgba(255,255,255,0.2)' }} />
              </div>

              {/* Future */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', width: '80px' }}>
                <motion.div initial={{ opacity: 0, scale: 0 }} animate={pageLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }} transition={{ delay: 2.3, duration: 0.6, type: 'spring' }} style={{ width: '8px', height: '8px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', background: '#050608', zIndex: 2 }} />
                <motion.span initial={{ opacity: 0 }} animate={pageLoaded ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 2.4 }} style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontWeight: '500' }}>Future</motion.span>
              </div>

            </div>
          </div>
          
        </div>
      </section>

      {/* ════════════════════════════════════════
          MAIN ROADMAP (TIMELINE)
      ════════════════════════════════════════ */}
      <section style={{ position: 'relative', padding: '6rem 2.5rem', background: '#050608', zIndex: 5, overflow: 'hidden' }}>
        
        {/* Abstract Background Element (Subtle Neural/Wireframe vibe) */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.03, zIndex: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <svg viewBox="0 0 800 800" style={{ width: '120%', height: '120%', minWidth: '1000px' }}>
            <g stroke="#00d2ff" strokeWidth="1" fill="none">
              <circle cx="400" cy="400" r="300" strokeDasharray="4 8" />
              <circle cx="400" cy="400" r="200" strokeDasharray="2 6" opacity="0.5" />
              <path d="M100,400 Q400,100 700,400 T100,400" opacity="0.3" />
              <path d="M400,100 Q700,400 400,700 T400,100" opacity="0.3" />
              <line x1="100" y1="400" x2="700" y2="400" strokeDasharray="1 10" />
              <line x1="400" y1="100" x2="400" y2="700" strokeDasharray="1 10" />
            </g>
          </svg>
        </div>

        <div className="timeline-wrapper">
          
          {/* Static Background Line */}
          <div className="timeline-bg-line" />
          
          {/* Animated Glow Line */}
          <motion.div
            className="timeline-active-line"
            initial={{ height: 0 }}
            animate={pageLoaded ? { height: '100%' } : { height: 0 }}
            transition={{ duration: 3, ease: 'easeInOut', delay: 0.5 }}
          />

          {timelineData.map((stage, idx) => {
            const IconComp = stage.icon;
            // Delay sequence based on line drawing down
            const delaySequence = [0.8, 1.5, 2.2, 2.9]; 
            const nodeDelay = delaySequence[idx] || 0.5;

            return (
              <div key={stage.id} className="timeline-item">
                
                {/* Center Node Icon */}
                <div className="timeline-icon-wrapper">
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={pageLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ delay: nodeDelay, duration: 0.5, type: 'spring' }}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: '#050608',
                      border: `1px solid ${stage.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 0 20px ${stage.color}40`,
                      position: 'relative'
                    }}
                  >
                    {stage.hasPulse && (
                      <motion.div
                        animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: stage.color, opacity: 0.2 }}
                      />
                    )}
                    <IconComp
                      size={20}
                      color={stage.isGradient ? '#ffffff' : stage.color}
                      strokeWidth={2}
                      style={{ filter: stage.isGradient ? `drop-shadow(0 0 5px ${stage.color})` : `drop-shadow(0 0 5px ${stage.color}80)` }}
                    />
                  </motion.div>
                </div>

                {/* Content Card */}
                <motion.div
                  className="timeline-content glass"
                  initial={{ opacity: 0, y: 20 }}
                  animate={pageLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={springTransition(nodeDelay + 0.2)}
                  style={{
                    padding: '3rem 2.5rem',
                    background: stage.customStyle.bg,
                    borderColor: stage.customStyle.border,
                    boxShadow: stage.customStyle.shadow,
                    transform: `scale(${stage.customStyle.scale})`,
                    animation: stage.customStyle.isFloating ? 'floatingCard 6s ease-in-out infinite' : 'none',
                    position: 'relative',
                    zIndex: 4,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = `scale(${stage.customStyle.scale}) translateY(${stage.customStyle.hoverLift})`;
                    e.currentTarget.style.boxShadow = stage.customStyle.hoverShadow;
                    e.currentTarget.style.borderColor = stage.color;
                    e.currentTarget.style.background = stage.id === 'building' ? 'linear-gradient(145deg, rgba(8, 20, 35, 0.85) 0%, rgba(5, 6, 8, 0.6) 100%)' : `rgba(8, 14, 23, 0.65)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = `scale(${stage.customStyle.scale})`;
                    e.currentTarget.style.boxShadow = stage.customStyle.shadow;
                    e.currentTarget.style.borderColor = stage.customStyle.border;
                    e.currentTarget.style.background = stage.customStyle.bg;
                  }}
                >
                  {/* Subtle Background Glow for Future Vision */}
                  {stage.id === 'future' && (
                    <div style={{ position: 'absolute', top: '50%', left: '50%', width: '150%', height: '150%', background: 'radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 60%)', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: -1 }} />
                  )}

                  {stage.subtitle && (
                    <span style={{ fontSize: '0.8rem', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', color: stage.color, display: 'block', marginBottom: '0.75rem' }}>
                      {stage.subtitle}
                    </span>
                  )}
                  <h3 style={{ color: '#ffffff', marginBottom: '1rem', fontSize: '1.5rem' }}>{stage.title}</h3>
                  <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', lineHeight: '1.7' }}>
                    {stage.desc}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {stage.items.map((item, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {stage.hasPulse ? (
                          <motion.span
                            animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                            style={{ width: '6px', height: '6px', borderRadius: '50%', background: stage.color, display: 'inline-block', flexShrink: 0, boxShadow: `0 0 8px ${stage.color}` }}
                          />
                        ) : (
                          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: stage.color, opacity: stage.id === 'completed' ? 0.8 : 0.4, flexShrink: 0 }} />
                        )}
                        <span style={{ fontSize: '0.95rem', color: stage.id === 'completed' ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.9)', fontWeight: stage.id === 'completed' ? '400' : '500' }}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Empty Spacer to push content to one side */}
                <div className="timeline-spacer" />
                
              </div>
            );
          })}
        </div>
      </section>

      {/* ════════════════════════════════════════
          CURRENT FOCUS SECTION
      ════════════════════════════════════════ */}
      <section style={{ padding: '8rem 2.5rem', background: '#050608', position: 'relative', zIndex: 5, borderTop: '1px solid rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={pageLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={springTransition(1.0)}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <span style={{ fontSize: '0.8rem', fontWeight: '700', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#00d2ff', display: 'block', marginBottom: '1rem' }}>Current Focus</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>What We're Working On Right Now</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={pageLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={springTransition(1.2)}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}
          >
            {[
              { title: 'Clinical Practice Cases', desc: 'Building interactive diagnostic scenarios inspired by real clinical reasoning.', icon: Microscope },
              { title: 'Advanced Search', desc: 'Making terminology and resources instantly accessible.', icon: Search },
              { title: 'Interactive Flashcards', desc: 'Helping students retain concepts through active recall.', icon: BookOpen },
              { title: 'Student Dashboard', desc: 'Creating one place to monitor learning progress.', icon: LayoutDashboard }
            ].map((card, i) => {
              const IconComp = card.icon;
              return (
                <div key={i} className="focus-card" style={{ position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '2px', background: 'linear-gradient(90deg, transparent, rgba(0,210,255,0.2), transparent)' }} />
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(0,210,255,0.1)', border: '1px solid rgba(0,210,255,0.2)' }}>
                      <IconComp size={16} color="#00d2ff" />
                      <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} style={{ position: 'absolute', top: '-1px', right: '-1px', width: '6px', height: '6px', borderRadius: '50%', background: '#00d2ff', boxShadow: '0 0 6px #00d2ff' }} />
                    </div>
                  </div>
                  
                  <h3 style={{ color: '#ffffff', fontSize: '1.25rem', marginBottom: '0.75rem' }}>{card.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>{card.desc}</p>
                </div>
              );
            })}
          </motion.div>

        </div>
      </section>

      {/* ════════════════════════════════════════
          COMMUNITY SECTION
      ════════════════════════════════════════ */}
      <section style={{ padding: '8rem 2.5rem', background: 'linear-gradient(180deg, #050608 0%, rgba(8,20,35,0.2) 100%)', position: 'relative', zIndex: 5, borderTop: '1px solid rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={pageLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={springTransition(1.3)}
            style={{ textAlign: 'center', marginBottom: '4.5rem' }}
          >
            <h2 style={{ marginBottom: '1.25rem' }}>Built With Students, Not Just For Students</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: '1.8' }}>
              Some of Medicle's best ideas don't begin with us—they begin with students. Every suggestion, question, and conversation helps shape what this platform becomes.
              <br /><br />
              If you think something could make learning better, we'd genuinely love to hear it.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={pageLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={springTransition(1.4)}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}
          >
            {[
              { title: 'Feature Requests', desc: 'Suggest ideas that could improve the learning experience.' },
              { title: 'Bug Reports', desc: 'Help us make Medicle more reliable.' },
              { title: 'General Feedback', desc: 'Tell us what you enjoy and what could be improved.' }
            ].map((card, i) => (
              <div
                key={i}
                className="glass community-card"
                style={{
                  padding: '2.5rem',
                  cursor: 'pointer',
                  textAlign: 'center',
                  background: 'rgba(8, 14, 23, 0.4)'
                }}
                onClick={handleContactClick}
              >
                <h3 style={{ color: '#ffffff', fontSize: '1.35rem', marginBottom: '1rem' }}>{card.title}</h3>
                <div style={{ height: '1px', width: '40px', background: 'rgba(0,210,255,0.3)', margin: '0 auto 1rem' }} />
                <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.65)' }}>{card.desc}</p>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* ════════════════════════════════════════
          EMOTIONAL CLIMAX SECTION
      ════════════════════════════════════════ */}
      <section style={{ padding: '10rem 2.5rem', background: '#050608', position: 'relative', zIndex: 5, overflow: 'hidden' }}>
        
        {/* Soft Ambient Light */}
        <div style={{ position: 'absolute', width: '60vw', height: '40vw', background: 'radial-gradient(ellipse, rgba(0,210,255,0.05) 0%, transparent 60%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', filter: 'blur(100px)', pointerEvents: 'none', zIndex: 0 }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ maxWidth: '840px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}
        >
          <h2 style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', lineHeight: '1.2', marginBottom: '2.5rem', color: '#ffffff', fontFamily: 'Cormorant Garamond, Georgia, serif' }}>
            Today's roadmap becomes tomorrow's learning experience.
          </h2>
          <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.65)', lineHeight: '1.85', maxWidth: '640px', margin: '0 auto' }}>
            Every feature begins with an idea, grows through feedback, and becomes another step toward helping future clinicians learn with confidence.
          </p>
        </motion.div>
      </section>

      {/* ════════════════════════════════════════
          FINAL CTA & FOOTER TRANSITION
      ════════════════════════════════════════ */}
      <section style={{ padding: '6rem 2.5rem 8rem', background: 'linear-gradient(180deg, #050608 0%, rgba(5,9,15,0.8) 50%, #050608 100%)', position: 'relative', zIndex: 5 }}>
        
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}
        >
          <h2 style={{ marginBottom: '1.5rem', fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)' }}>
            Every Great Platform <br />
            Starts Somewhere.
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.72)', marginBottom: '3.5rem', lineHeight: '1.85' }}>
            Medicle is still in its early chapters, but every improvement brings us one step closer to creating a better way to learn Audiology and Speech-Language Pathology.
            <br /><br />
            Whether you're here to learn, explore, or simply follow the journey, we're grateful to have you with us.
          </p>

          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => router.push('/signup')}
              className="btn-primary"
              style={{ fontSize: '1rem', padding: '1.1rem 3rem' }}
            >
              Get Started <ArrowRight size={16} />
            </button>
            <button
              onClick={handleContactClick}
              className="btn-secondary"
              style={{ fontSize: '1rem', padding: '1.1rem 3rem' }}
            >
              Contact Us
            </button>
          </div>
        </motion.div>
      </section>

      {/* ════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════ */}
      <footer style={{
        padding: '4rem 2rem',
        borderTop: '1px solid rgba(0, 210, 255, 0.04)',
        background: '#050608',
        position: 'relative',
        zIndex: 5,
      }}>
        <div style={{ position: 'absolute', top: '-1px', left: '0', right: '0', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,210,255,0.15), transparent)' }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.6rem', fontWeight: '700', fontFamily: 'Cormorant Garamond, serif', background: 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: '0.25rem' }}>
              medicle
            </div>
            <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.02em' }}>
              Reason Like a Clinician.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link href="/" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}>Home</Link>
            <Link href="/about" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}>About</Link>
            <Link href="/roadmap" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}>Roadmap</Link>
            <Link href="/login" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}>Sign In</Link>
            <Link href="/signup" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = '#fff'} onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}>Get Started</Link>
          </div>

          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.03em', textAlign: 'center' }}>
            © 2026 Medicle. Built with curiosity for future clinicians.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RoadmapPage;