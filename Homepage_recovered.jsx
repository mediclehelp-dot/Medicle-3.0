'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Brain,
  Stethoscope,
  Library,
  UserCircle,
  Search,
  ArrowRight,
  ChevronRight,
  FileText,
  Layers
} from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import FloatingParticles from '@/app/components/Effects/FloatingParticles';

/* ─────────────────────────────────────────────
   Premium Clinical-Tech Abstract Background
───────────────────────────────────────────── */
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=2000&q=80';

const Homepage = () => {
  const router = useRouter();
  const heroRef = useRef(null);
  const cardsRef = useRef([]);
  const statsRef = useRef(null);

  const [pageLoaded, setPageLoaded] = useState(false);
  const [visibleCards, setVisibleCards] = useState({});
  const [animatedStats, setAnimatedStats] = useState({});

  // Dummy playClick function to prevent runtime errors
  const playClick = () => {
    // Add audio play logic here if desired
  };

  /* ── Fire global layout reveal animation immediately upon mount ── */
  useEffect(() => {
    requestAnimationFrame(() => {
      setPageLoaded(true);
    });
  }, []);

  /* ── Generate unique stable offsets for every typography element once ── */
  const offsets = useMemo(() => {
    const getVal = () => Math.random() * 160 - 80; // random offset between -80px and 80px
    return {
      heroEyebrow: { x: getVal(), y: getVal() },
      heroLine1: { x: getVal(), y: getVal() },
      heroLine2: { x: getVal(), y: getVal() },
      heroLine3: { x: getVal(), y: getVal() },
      heroP: { x: getVal(), y: getVal() },
      heroBtns: { x: getVal(), y: getVal() },
      ecoH2: { x: getVal(), y: getVal() },
      ecoP: { x: getVal(), y: getVal() },
      searchH2: { x: getVal(), y: getVal() },
      searchP: { x: getVal(), y: getVal() },
      whyH2: { x: getVal(), y: getVal() },
      whyP: { x: getVal(), y: getVal() },
      statsH2: { x: getVal(), y: getVal() },
      statsP: { x: getVal(), y: getVal() },
      ctaH2: { x: getVal(), y: getVal() },
      ctaP: { x: getVal(), y: getVal() },
    };
  }, []);

  /* ── Shared Spring Configuration ── */
  const springTransition = (delayTime) => ({
    type: 'spring',
    stiffness: 75,
    damping: 18,
    mass: 0.9,
    delay: delayTime,
  });

  /* ── Card reveal via IntersectionObserver ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = cardsRef.current.indexOf(entry.target);
            if (idx !== -1) {
              setTimeout(() => {
                setVisibleCards((p) => ({ ...p, [idx]: true }));
              }, idx * 120);
            }
          }
        });
      },
      { threshold: 0.08, rootMargin: '60px' }
    );
    cardsRef.current.forEach((c) => c && observer.observe(c));
    return () => observer.disconnect();
  }, []);

  /* ── Stats counter ── */
  useEffect(() => {
    if (!statsRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          const targets = [
            { id: 'concepts', end: 1000 },
            { id: 'cases', end: 250 },
            { id: 'flashcards', end: 5000 },
            { id: 'tests', end: 50 },
            { id: 'images', end: 100 },
          ];
          targets.forEach(({ id, end }) => {
            let cur = 0;
            const step = end / 40;
            const interval = setInterval(() => {
              cur = Math.min(cur + step, end);
              setAnimatedStats((p) => ({ ...p, [id]: Math.floor(cur) }));
              if (cur >= end) clearInterval(interval);
            }, 25);
          });
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const ecosystemCards = [
    {
      Icon: BookOpen,
      title: 'Learn',
      subtitle: 'Master the foundations',
      items: ['Terminologies', 'Disorders', 'Anatomy', 'Physiology', 'Audiology', 'Speech Language Pathology'],
      accent: '#00d2ff',
      route: '/learn',
    },
    {
      Icon: Brain,
      title: 'Practice',
      subtitle: 'Test your knowledge',
      items: ['Flashcards', 'MCQ Practice', 'Clinical Cases', 'Spot Diagnosis', 'Viva Practice', 'Audiogram Interpretation'],
      accent: '#4F7BFF',
      route: '/coming-soon',
    },
    {
      Icon: Stethoscope,
      title: 'Clinical',
      subtitle: 'Real-world expertise',
      items: ['Diagnostic Library', 'Differential Diagnosis', 'Decision Trees', 'Treatment Planning', 'Clinical Pearls', 'Management'],
      accent: '#67A6FF',
      route: '/coming-soon',
    },
    {
      Icon: Library,
      title: 'Resources',
      subtitle: 'Comprehensive support',
      items: ['Study Notes', 'Visual Atlas', 'Research Papers', 'PDF Library', 'Video Library', 'Glossary'],
      accent: '#8BCBFF',
      route: '/coming-soon',
    },
    {
      Icon: UserCircle,
      title: 'Profile',
      subtitle: 'Track your progress',
      items: ['Dashboard', 'Bookmarks', 'Saved Topics', 'Progress', 'Achievements', 'Study Streak'],
      accent: '#4F7BFF',
      route: '/profile',
    },
    {
      Icon: FileText,
      title: 'Terminologies',
      subtitle: 'Master the vocabulary',
      items: ['A-Z Glossary', 'Prefixes', 'Suffixes', 'Root Words', 'Abbreviations'],
      accent: '#00d2ff',
      route: '/terminologies',
    },
    {
      Icon: Layers,
      title: 'Flashcards',
      subtitle: 'Active recall training',
      items: ['Spaced Repetition', 'Custom Decks', 'Analytics', 'Quick Review'],
      accent: '#67A6FF',
      route: '/flashcards',
    },
  ];

  const searchExamples = ['ABR', 'Hearing Aid', 'Down Syndrome', 'PTA', 'Cochlear Implant', 'Vestibular Neuritis'];

  const stats = [
    { id: 'concepts', label: 'Medical Concepts', suffix: '+' },
    { id: 'cases', label: 'Clinical Cases', suffix: '+' },
    { id: 'flashcards', label: 'Flashcards', suffix: '+' },
    { id: 'tests', label: 'Practice Tests', suffix: '+' },
    { id: 'images', label: 'Clinical Images', suffix: '+' },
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
        @keyframes iconHover {
          0%,100% { transform: scale(1) rotate(0deg); }
          50%      { transform: scale(1.12) rotate(-4deg); }
        }

        /* ── Typography ── */
        h1, h2, h3 {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }
        h1 { font-size: clamp(3rem, 8.5vw, 5.5rem); color: #ffffff; }
        h2 { font-size: clamp(2rem, 5.5vw, 3.5rem); color: #ffffff; }
        h3 { font-size: clamp(1.2rem, 3vw, 1.65rem); font-weight: 500; }

        p { line-height: 1.8; font-weight: 400; letter-spacing: 0.01em; color: rgba(255, 255, 255, 0.85); }
        .subtitle {
          color: rgba(255, 255, 255, 0.72);
          font-size: 1rem;
          font-weight: 400;
          letter-spacing: 0.02em;
          line-height: 1.75;
        }

        /* ── Premium gradient text ── */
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
          background: rgba(8, 14, 23, 0.45);
          backdrop-filter: blur(40px) saturate(130%);
          -webkit-backdrop-filter: blur(40px) saturate(130%);
          border: 1px solid rgba(0, 210, 255, 0.12);
          border-radius: 24px;
          box-shadow:
            0 12px 40px rgba(0, 0, 0, 0.7),
            inset 0 1px 1px rgba(255, 255, 255, 0.05);
        }
        .glass-sm {
          background: rgba(8, 14, 23, 0.35);
          backdrop-filter: blur(24px) saturate(120%);
          -webkit-backdrop-filter: blur(24px) saturate(120%);
          border: 1px solid rgba(0, 210, 255, 0.08);
          border-radius: 14px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.04);
        }

        /* ── Buttons (Fixed Blocky Shadows) ── */
        .btn-primary {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.9rem 2.25rem;
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: #ffffff;
          /* Removed backdrop-filter to prevent box-shadow clipping */
          background: linear-gradient(135deg, rgba(0, 210, 255, 0.25) 0%, rgba(8, 20, 35, 0.9) 100%);
          border: 1px solid rgba(0, 210, 255, 0.4);
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
        }
        .btn-primary:hover {
          transform: translateY(-3px);
          background: linear-gradient(135deg, rgba(0, 210, 255, 0.35) 0%, rgba(8, 20, 35, 0.95) 100%);
          border-color: rgba(0, 210, 255, 0.8);
          /* The glow will now bleed perfectly without getting cut off */
          box-shadow: 0 8px 30px rgba(0, 210, 255, 0.25), 0 0 20px rgba(0, 210, 255, 0.15);
        }
        .btn-primary:active { transform: translateY(-0.5px); }

        .btn-icon {
          transition: transform 0.3s ease;
        }
        .btn-primary:hover .btn-icon {
          transform: translateX(5px) scale(1.15);
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2.25rem;
          font-size: 0.95rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.9);
          background: rgba(11, 19, 36, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .btn-secondary:hover {
          transform: translateY(-3px);
          border-color: rgba(0, 210, 255, 0.3);
          background: rgba(8, 20, 35, 0.9);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
        }
        .btn-secondary:active { transform: translateY(-0.5px); }

        /* ── Ecosystem card hover ── */
        .eco-card {
          transition: all 0.5s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .eco-card:hover {
          transform: translateY(-8px);
          border-color: rgba(0, 210, 255, 0.25) !important;
          box-shadow:
            0 24px 60px rgba(0,0,0,0.8),
            0 0 35px rgba(0, 210, 255, 0.06),
            inset 0 1px 1px rgba(255,255,255,0.1) !important;
          background: rgba(8, 20, 35, 0.6) !important;
        }
        .eco-card:hover .card-icon {
          animation: iconHover 0.6s ease forwards;
        }

        /* ── Search pill hover ── */
        .search-pill {
          transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .search-pill:hover {
          transform: translateY(-2px);
          background: rgba(8, 20, 35, 0.5) !important;
          border-color: rgba(0, 210, 255, 0.3) !important;
          box-shadow: 0 6px 20px rgba(0, 210, 255, 0.15);
        }

        /* ── Step circle ── */
        .step-circle {
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .step-circle:hover {
          transform: scale(1.08);
          box-shadow: 0 0 24px rgba(0, 210, 255, 0.3);
        }

        ::placeholder { color: rgba(255, 255, 255, 0.4); }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ════════════════════════════════════════
          FLOATING PARTICLES (AMBIENT LAYER)
      ════════════════════════════════════════ */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.8 }}>
        <FloatingParticles count={75} layered={true} />
      </div>

     {/* ════════════════════════════════════════
          NAVBAR
      ════════════════════════════════════════ */}
      <Navbar />

      {/* ════════════════════════════════════════
          HERO (Fixed Image Background)
      ════════════════════════════════════════ */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          padding: '0 2rem',
          paddingTop: '6rem',
        }}
      >
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${HERO_IMAGE})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          zIndex: 0,
          opacity: 0.16
        }} />

        <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: '#050608', opacity: 0.3 }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'radial-gradient(circle at 50% 50%, transparent 20%, #050608 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 3, background: 'linear-gradient(to bottom, rgba(5,6,8,0.2) 0%, transparent 30%, transparent 70%, #050608 100%)' }} />

        <div style={{
          position: 'absolute',
          width: '50vw', height: '50vw',
          background: 'radial-gradient(circle, rgba(0,210,255,0.08) 0%, transparent 70%)',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(100px)',
          animation: 'ambientPulse 12s ease-in-out infinite',
          zIndex: 4,
          pointerEvents: 'none',
        }} />

        <div style={{
          position: 'absolute',
          width: '130%',
          height: '25%',
          bottom: '25%',
          left: '-15%',
          background: 'linear-gradient(to right, transparent, rgba(0,210,255,0.04) 40%, rgba(0,210,255,0.04) 60%, transparent)',
          filter: 'blur(50px)',
          animation: 'fogDrift 18s ease-in-out infinite',
          zIndex: 4,
          pointerEvents: 'none',
        }} />

        {/* Hero Content Container (Blurs removed for fluid performance) */}
        <div style={{ position: 'relative', zIndex: 10, maxWidth: '860px', textAlign: 'center' }}>
          
          <motion.div
            initial={{ ...offsets.heroEyebrow, opacity: 0, scale: 0.98 }}
            animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.heroEyebrow, opacity: 0, scale: 0.98 }}
            transition={springTransition(0.0)}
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
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#00d2ff',
              marginBottom: '2.2rem',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00d2ff', display: 'inline-block', boxShadow: '0 0 8px #00d2ff' }} />
            ASLP Learning Platform
          </motion.div>

          <h1>
            <motion.span
              style={{ display: 'block', color: '#ffffff', lineHeight: 1.15 }}
              initial={{ ...offsets.heroLine1, opacity: 0, scale: 0.98 }}
              animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.heroLine1, opacity: 0, scale: 0.98 }}
              transition={springTransition(0.08)}
            >
              The Platform for
            </motion.span>
            <motion.span
              className="gradient-text"
              style={{ display: 'block', lineHeight: 1.15 }}
              initial={{ ...offsets.heroLine2, opacity: 0, scale: 0.98 }}
              animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.heroLine2, opacity: 0, scale: 0.98 }}
              transition={springTransition(0.16)}
            >
              Audiology &amp;
            </motion.span>
            <motion.span
              style={{ display: 'block', color: '#ffffff', lineHeight: 1.15 }}
              initial={{ ...offsets.heroLine3, opacity: 0, scale: 0.98 }}
              animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.heroLine3, opacity: 0, scale: 0.98 }}
              transition={springTransition(0.24)}
            >
              Speech Excellence
            </motion.span>
          </h1>

          <motion.p
            initial={{ ...offsets.heroP, opacity: 0, scale: 0.98 }}
            animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.heroP, opacity: 0, scale: 0.98 }}
            transition={springTransition(0.32)}
            style={{
              marginTop: '2.2rem',
              fontSize: '1.2rem',
              color: 'rgba(255, 255, 255, 0.85)',
              fontWeight: '400',
              maxWidth: '560px',
              margin: '2.2rem auto 0',
              lineHeight: 1.85,
            }}
          >
            Master clinical knowledge, ace your exams, and become the clinician you're meant to be. Medicle is your complete learning ecosystem.
          </motion.p>

          <motion.div
            initial={{ ...offsets.heroBtns, opacity: 0, scale: 0.98 }}
            animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.heroBtns, opacity: 0, scale: 0.98 }}
            transition={springTransition(0.40)}
            style={{
              display: 'flex',
              gap: '1.25rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginTop: '3rem',
            }}
          >
            <button
              onClick={() => { playClick(); router.push('/library'); }}
              className="btn-primary"
              style={{ fontSize: '1rem', padding: '1.05rem 2.75rem' }}
            >
              Explore Medicle <ArrowRight size={18} strokeWidth={2} className="btn-icon" />
            </button>
            <Link
              href="/about"
              onClick={() => playClick()}
              className="btn-secondary"
              style={{ fontSize: '1rem', padding: '1.05rem 2.75rem' }}
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          ECOSYSTEM CARDS
      ════════════════════════════════════════ */}
      <section
        className="section-pad"
        style={{
          background: 'linear-gradient(180deg, #050608 0%, rgba(8,20,35,0.25) 100%)',
          position: 'relative',
          zIndex: 5,
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '200px', background: 'linear-gradient(to bottom, #050608, transparent)', pointerEvents: 'none', zIndex: 1 }} />

        <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
            <motion.h2
              initial={{ ...offsets.ecoH2, opacity: 0, scale: 0.98 }}
              animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.ecoH2, opacity: 0, scale: 0.98 }}
              transition={springTransition(0.48)}
              style={{ color: '#ffffff' }}
            >
              Explore Medicle
            </motion.h2>
            <motion.p
              className="subtitle"
              initial={{ ...offsets.ecoP, opacity: 0, scale: 0.98 }}
              animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.ecoP, opacity: 0, scale: 0.98 }}
              transition={springTransition(0.56)}
              style={{ fontSize: '1.05rem', marginTop: '1.1rem', maxWidth: '500px', margin: '1rem auto 0' }}
            >
              Everything you need throughout your ASLP journey
            </motion.p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '1.75rem' }}>
            {ecosystemCards.map((card, idx) => {
              const { Icon, title, subtitle, items, accent, route } = card;
              return (
                <div
                  key={idx}
                  ref={(el) => { if (el) cardsRef.current[idx] = el; }}
                  onClick={() => { playClick(); router.push(route); }}
                  className="glass eco-card"
                  style={{
                    opacity: visibleCards[idx] ? 1 : 0,
                    transform: visibleCards[idx] ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.98)',
                    transition: 'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)',
                    transitionDelay: `${idx * 60}ms`,
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'absolute', top: '-40px', left: '-40px', width: '160px', height: '160px', background: `radial-gradient(circle, ${accent}12 0%, transparent 70%)`, borderRadius: '50%', pointerEvents: 'none' }} />

                  <div style={{ padding: '2.5rem', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
                    <div
                      className="card-icon"
                      style={{
                        width: '52px', height: '52px',
                        borderRadius: '14px',
                        background: `linear-gradient(135deg, ${accent}18 0%, ${accent}05 100%)`,
                        border: `1px solid ${accent}25`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        marginBottom: '1.75rem',
                        boxShadow: `0 4px 16px ${accent}12`,
                      }}
                    >
                      <Icon size={22} color={accent} strokeWidth={1.5} />
                    </div>

                    <h3 style={{ marginBottom: '0.45rem', color: '#ffffff', fontSize: '1.45rem' }}>{title}</h3>
                    <p className="subtitle" style={{ marginBottom: '2rem', flex: 1, fontSize: '0.92rem', color: 'rgba(255,255,255,0.6)' }}>{subtitle}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                      {items.slice(0, 3).map((item, i) => (
                        <span
                          key={i}
                          className="glass-sm"
                          style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem', fontWeight: '500', color: 'rgba(255, 255, 255, 0.85)' }}
                        >
                          {item}
                        </span>
                      ))}
                      {items.length > 3 && (
                        <span className="glass-sm" style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem', fontWeight: '500', color: 'rgba(255, 255, 255, 0.5)' }}>
                          +{items.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          SMART SEARCH
      ════════════════════════════════════════ */}
      <ScrollRevealSection delay={640} pageLoaded={pageLoaded}>
        <section
          className="section-pad"
          style={{ background: 'linear-gradient(180deg, rgba(8,20,35,0.15) 0%, #050608 100%)', position: 'relative', zIndex: 5, borderTop: '1px solid rgba(0,210,255,0.04)' }}
        >
          <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
            <motion.h2
              initial={{ ...offsets.searchH2, opacity: 0, scale: 0.98 }}
              animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.searchH2, opacity: 0, scale: 0.98 }}
              transition={springTransition(0.64)}
              style={{ marginBottom: '1.25rem', color: '#ffffff' }}
            >
              One Search, Everything Connected
            </motion.h2>
            <motion.p
              className="subtitle"
              initial={{ ...offsets.searchP, opacity: 0, scale: 0.98 }}
              animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.searchP, opacity: 0, scale: 0.98 }}
              transition={springTransition(0.72)}
              style={{ fontSize: '1.05rem', marginBottom: '3rem', maxWidth: '540px', margin: '0 auto 3rem' }}
            >
              Search any ASLP concept and instantly access definitions, notes, flashcards, MCQs, clinical cases, and more
            </motion.p>

            <div
              className="glass"
              style={{
                padding: '1.2rem 1.75rem',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                borderColor: 'rgba(0, 210, 255, 0.16)',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 210, 255, 0.4)';
                e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 210, 255, 0.15)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0, 210, 255, 0.16)';
                e.currentTarget.style.boxShadow = '';
              }}
            >
              <Search size={18} color="rgba(0, 210, 255, 0.5)" strokeWidth={1.5} style={{ flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Search anything in ASLP…"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '1rem',
                  outline: 'none',
                  letterSpacing: '0.01em',
                }}
              />
              <ChevronRight size={16} color="rgba(0, 210, 255, 0.25)" />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginBottom: '2.5rem' }}>
              {searchExamples.map((ex, idx) => (
                <button
                  key={idx}
                  onClick={() => playClick()}
                  className="glass-sm search-pill"
                  style={{
                    padding: '0.65rem 1.35rem',
                    fontSize: '0.88rem',
                    fontWeight: '500',
                    background: 'rgba(8, 14, 23, 0.3)',
                    border: '1px solid rgba(0, 210, 255, 0.12)',
                    color: 'rgba(255, 255, 255, 0.85)',
                    cursor: 'pointer',
                  }}
                >
                  {ex}
                </button>
              ))}
            </div>

            <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.9rem', lineHeight: '1.9', letterSpacing: '0.01em' }}>
              Definitions&ensp;·&ensp;Study notes&ensp;·&ensp;Flashcards&ensp;·&ensp;MCQs&ensp;·&ensp;Clinical cases&ensp;·&ensp;Video lectures&ensp;·&ensp;Diagrams&ensp;·&ensp;Research
            </p>
          </div>
        </section>
      </ScrollRevealSection>

      {/* ════════════════════════════════════════
          WHY MEDICLE
      ════════════════════════════════════════ */}
      <ScrollRevealSection delay={800} pageLoaded={pageLoaded}>
        <section
          className="section-pad"
          style={{ background: '#050608', position: 'relative', zIndex: 5, borderTop: '1px solid rgba(255,255,255,0.02)' }}
        >
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
              <motion.h2
                initial={{ ...offsets.whyH2, opacity: 0, scale: 0.98 }}
                animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.whyH2, opacity: 0, scale: 0.98 }}
                transition={springTransition(0.80)}
                style={{ color: '#ffffff' }}
              >
                Why Medicle
              </motion.h2>
              <motion.p
                className="subtitle"
                initial={{ ...offsets.whyP, opacity: 0, scale: 0.98 }}
                animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.whyP, opacity: 0, scale: 0.98 }}
                transition={springTransition(0.88)}
                style={{ fontSize: '1.05rem', marginTop: '1rem' }}
              >
                A pathway to clinical excellence
              </motion.p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
              {[
                { step: 'Learn', desc: 'Master comprehensive ASLP concepts' },
                { step: 'Understand', desc: 'Build clinical reasoning skills' },
                { step: 'Practice', desc: 'Test knowledge with real cases' },
                { step: 'Think', desc: 'Develop clinician mindset' },
                { step: 'Become', desc: 'Excel as an ASLP professional' },
              ].map((item, idx) => (
                <div key={idx} style={{ textAlign: 'center' }}>
                  <div
                    className="step-circle"
                    style={{
                      width: '58px', height: '58px',
                      background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.1), rgba(8, 20, 35, 0.4))',
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 1.5rem',
                      border: '1px solid rgba(0, 210, 255, 0.25)',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      color: '#00d2ff',
                      letterSpacing: '0.05em',
                      cursor: 'default',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem', color: '#ffffff' }}>{item.step}</h3>
                  <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollRevealSection>

      {/* ════════════════════════════════════════
          STATISTICS
      ════════════════════════════════════════ */}
      <ScrollRevealSection delay={960} pageLoaded={pageLoaded}>
        <section
          ref={statsRef}
          className="section-pad"
          style={{ background: 'linear-gradient(180deg, #050608 0%, rgba(8,20,35,0.2) 100%)', position: 'relative', zIndex: 5, borderTop: '1px solid rgba(255,255,255,0.02)' }}
        >
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
              <motion.h2
                initial={{ ...offsets.statsH2, opacity: 0, scale: 0.98 }}
                animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.statsH2, opacity: 0, scale: 0.98 }}
                transition={springTransition(0.96)}
                style={{ color: '#ffffff' }}
              >
                By The Numbers
              </motion.h2>
              <motion.p
                className="subtitle"
                initial={{ ...offsets.statsP, opacity: 0, scale: 0.98 }}
                animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.statsP, opacity: 0, scale: 0.98 }}
                transition={springTransition(1.04)}
                style={{ fontSize: '1.05rem', marginTop: '1rem' }}
              >
                Premium content built for your success
              </motion.p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="glass"
                  style={{
                    padding: '2rem',
                    textAlign: 'center',
                  }}
                >
                  <div style={{
                    fontSize: 'clamp(2.8rem, 5vw, 4rem)',
                    fontWeight: '700',
                    background: 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    marginBottom: '0.5rem',
                    fontFamily: 'Cormorant Garamond, serif',
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                  }}>
                    {(animatedStats[stat.id] || 0).toLocaleString()}{stat.suffix}
                  </div>
                  <p className="subtitle" style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollRevealSection>

      {/* ════════════════════════════════════════
          FINAL CTA
      ════════════════════════════════════════ */}
      <ScrollRevealSection delay={1120} scaleReveal pageLoaded={pageLoaded}>
        <section
          className="section-pad"
          style={{ background: 'linear-gradient(135deg, rgba(8,20,35,0.4) 0%, #050608 100%)', position: 'relative', zIndex: 5, borderTop: '1px solid rgba(0,210,255,0.08)' }}
        >
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(0,210,255,0.06) 0%, transparent 65%)', pointerEvents: 'none', filter: 'blur(60px)' }} />

          <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <motion.h2
              initial={{ ...offsets.ctaH2, opacity: 0, scale: 0.98 }}
              animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.ctaH2, opacity: 0, scale: 0.98 }}
              transition={springTransition(1.12)}
              style={{ marginBottom: '1.5rem', color: '#ffffff' }}
            >
              Begin Your Journey to Clinical Excellence
            </motion.h2>
            <motion.p
              initial={{ ...offsets.ctaP, opacity: 0, scale: 0.98 }}
              animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1 } : { ...offsets.ctaP, opacity: 0, scale: 0.98 }}
              transition={springTransition(1.20)}
              style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.72)', marginBottom: '3rem', lineHeight: 1.85 }}
            >
              Thousands of ASLP students are already mastering their field with Medicle. Join them today.
            </motion.p>

            <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => { playClick(); router.push('/signup'); }}
                className="btn-primary"
                style={{ fontSize: '1rem', padding: '1.1rem 3rem' }}
              >
                Explore Medicle <ArrowRight size={18} className="btn-icon" />
              </button>
              <Link
                href="/about"
                onClick={() => playClick()}
                className="btn-secondary"
                style={{ fontSize: '1rem', padding: '1.1rem 3rem' }}
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>
      </ScrollRevealSection>

      {/* ════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════ */}
      <Footer />
    </div>
  );
};

/* ─────────────────────────────────────────────
   Synchronized Reveal Wrapper via Framer Motion
───────────────────────────────────────────── */
const ScrollRevealSection = ({ children, delay = 0, scaleReveal = false, pageLoaded }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: scaleReveal ? 15 : 30,
        scale: scaleReveal ? 0.98 : 1,
      }}
      animate={pageLoaded ? {
        opacity: 1,
        y: 0,
        scale: 1,
      } : {
        opacity: 0,
        y: scaleReveal ? 15 : 30,
        scale: scaleReveal ? 0.98 : 1,
      }}
      transition={{
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
        delay: delay / 1000,
      }}
    >
      {children}
    </motion.div>
  );
};

export default Homepage;