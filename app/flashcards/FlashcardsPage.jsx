'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  ChevronRight, Ear, Brain, Activity, Flame, CheckCircle, 
  Play, Shuffle, RotateCcw, RefreshCw, Star, Target, BookOpen, 
  Stethoscope, Waves, Zap, Headphones, ClipboardList, TrendingUp, Award,
  Layers 
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ModeToggle from '../components/ModeToggle';

const EASE = [0.16, 1, 0.3, 1];

/* =======================================================================
   PHYSICS & TIMING FOR MODE TOGGLE (Adjusted for Slower, Fading Effect)
======================================================================= */
const SPRING_CONFIG = {
  type: 'spring',
  stiffness: 120, // Lower stiffness for a slower, smoother slide
  damping: 20,    // Adjusted damping to prevent harsh bouncing
  mass: 0.8,
  restDelta: 0.001,
};



/* =======================================================================
   ATMOSPHERE & HERO 
======================================================================= */

function Snowfall() {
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
      const count = width < 720 ? 26 : 46;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.4,
        speed: Math.random() * 0.32 + 0.08,
        drift: Math.random() * 0.4 - 0.2,
        phase: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.35 + 0.18,
      }));
    };

    const paintStatic = () => {
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((flake) => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(225, 235, 255, ${flake.opacity})`;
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
        flake.y += flake.speed;
        flake.x += Math.sin(t * 0.004 + flake.phase) * flake.drift * 0.4;
        if (flake.y > height + 4) {
          flake.y = -4;
          flake.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(225, 235, 255, ${flake.opacity})`;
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

  return <canvas ref={canvasRef} className="flashcards-snowfall" aria-hidden="true" />;
}

/* =======================================================================
   DASHBOARD COMPONENTS
======================================================================= */

const WelcomePanel = () => {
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
          <h2>Ready for another study session?</h2>
          <p>Continue strengthening your memory through spaced repetition and focused practice.</p>
        </div>
        <div className="welcome-stats">
          {[
            { icon: BookOpen, label: 'Total Cards', value: '1,248', color: '#639aff' },
            { icon: Flame, label: 'Study Streak', value: '14 Days', color: '#ff7a59' },
            { icon: CheckCircle, label: 'Cards Mastered', value: '892', color: '#00e676' },
          ].map((stat, i) => (
            <div key={i} className="medicle-glass stat-card">
              <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                <stat.icon size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const ContinueStudying = () => {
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
          <h3>Speech & Language Disorders</h3>
          <div className="continue-meta">
            <span>42 / 120 Cards Completed</span>
            <span className="dot-divider">•</span>
            <span>~15 mins remaining</span>
          </div>
          <div className="progress-track">
            <motion.div 
              className="progress-fill" 
              initial={{ width: 0 }} 
              whileInView={{ width: '35%' }} 
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: EASE, delay: 0.4 }}
            />
          </div>
        </div>
        <button className="medicle-button medicle-button-primary pulse-hover">
          Continue Learning <Play size={16} fill="currentColor" />
        </button>
      </div>
    </motion.section>
  );
};

const RandomFlashcards = () => {
  const [flipped, setFlipped] = useState([false, false, false]);

  const cards = [
    { cat: 'Audiology', diff: 'Hard', q: 'What is the characteristic audiogram configuration for noise-induced hearing loss?', a: 'A prominent "notch" typically around 4000 Hz, with recovery at 8000 Hz.' },
    { cat: 'Neurology', diff: 'Medium', q: 'Damage to which cranial nerve causes hoarseness and vocal fold paralysis?', a: 'Cranial Nerve X (Vagus Nerve), specifically the Recurrent Laryngeal branch.' },
    { cat: 'Anatomy', diff: 'Easy', q: 'What are the three smallest bones in the human body (ossicles)?', a: 'Malleus, Incus, and Stapes.' },
  ];

  const toggleFlip = (index) => {
    const newFlipped = [...flipped];
    newFlipped[index] = !newFlipped[index];
    setFlipped(newFlipped);
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.2, ease: EASE }}
      className="dashboard-section"
    >
      <div className="section-header">
        <div>
          <h3>Today's Random Challenge</h3>
          <p>Quick revision across mixed topics to test your active recall.</p>
        </div>
        <button className="medicle-button medicle-button-icon">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="random-cards-grid">
        {cards.map((card, i) => (
          <div key={i} className="flip-card-container" onClick={() => toggleFlip(i)}>
            <motion.div 
              className="flip-card-inner"
              animate={{ rotateY: flipped[i] ? 180 : 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <div className="medicle-glass flip-card-front">
                <div className="card-tags">
                  <span className="card-tag">{card.cat}</span>
                  <span className={`card-diff diff-${card.diff.toLowerCase()}`}>{card.diff}</span>
                </div>
                <p className="card-text">{card.q}</p>
                <span className="tap-hint">Tap to reveal</span>
              </div>
              <div className="medicle-glass flip-card-back">
                <p className="card-text card-answer">{card.a}</p>
                <div className="card-actions-row">
                  <button className="mini-action" onClick={(e) => { e.stopPropagation(); }}><RotateCcw size={14} /> Again</button>
                  <button className="mini-action success" onClick={(e) => { e.stopPropagation(); }}><CheckCircle size={14} /> Got It</button>
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

const QuickActions = () => {
  const actions = [
    { icon: Shuffle, title: 'Random Quiz', desc: 'Mix all categories', color: '#a084ff' },
    { icon: Play, title: 'Continue', desc: 'Resume last session', color: '#639aff' },
    { icon: Star, title: 'Favorites', desc: 'Starred flashcards', color: '#ffb347' },
    { icon: Target, title: 'Weak Topics', desc: 'Focus your practice', color: '#ff6b6b' },
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.2, ease: EASE }}
      className="dashboard-section"
    >
      <div className="quick-actions-grid">
        {actions.map((act, i) => (
          <button key={i} className="medicle-glass quick-action-btn">
            <div className="action-icon" style={{ background: `${act.color}15`, color: act.color }}>
              <act.icon size={22} />
            </div>
            <div className="action-text">
              <h4>{act.title}</h4>
              <p>{act.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </motion.section>
  );
};

const CategoryGrid = () => {
  const categories = [
    { id: 1, name: 'Audiology', icon: Ear, count: 245, time: '3h 15m', diff: 'Mixed', progress: 45, color: '#00d2ff' },
    { id: 2, name: 'Speech-Language Pathology', icon: Brain, count: 312, time: '4h 30m', diff: 'Mixed', progress: 20, color: '#639aff' },
    { id: 3, name: 'Anatomy & Physiology', icon: Activity, count: 180, time: '2h 45m', diff: 'Hard', progress: 85, color: '#a084ff' },
    { id: 4, name: 'Hearing Assessment', icon: Headphones, count: 156, time: '2h 00m', diff: 'Medium', progress: 10, color: '#ff7a59' },
    { id: 5, name: 'Speech & Language Disorders', icon: Waves, count: 420, time: '6h 00m', diff: 'Hard', progress: 35, color: '#ff6b6b' },
    { id: 6, name: 'Vestibular Sciences', icon: Zap, count: 134, time: '1h 50m', diff: 'Hard', progress: 0, color: '#00e676' },
    { id: 7, name: 'Neurology', icon: Activity, count: 210, time: '3h 00m', diff: 'Hard', progress: 60, color: '#f3a683' },
    { id: 8, name: 'Amplification & Devices', icon: Ear, count: 195, time: '2h 30m', diff: 'Medium', progress: 15, color: '#54a0ff' },
    { id: 9, name: 'Clinical Practice & Cases', icon: ClipboardList, count: 150, time: '2h 15m', diff: 'Advanced', progress: 5, color: '#5f27cd' },
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.2, ease: EASE }}
      className="dashboard-section"
    >
      <div className="section-header">
        <div>
          <h3>Flashcard Library</h3>
          <p>Deep dive into specific ASLP domains.</p>
        </div>
      </div>
      <div className="flashcards-category-grid">
        {categories.map((cat, index) => (
          <CategoryCard key={cat.id} category={cat} index={index} />
        ))}
      </div>
    </motion.section>
  );
};

const CategoryCard = ({ category, index }) => {
  const cardRef = useRef(null);
  const IconComponent = category.icon;
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  const circumference = 2 * Math.PI * 18; // r=18
  const strokeDashoffset = circumference - (category.progress / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 1, ease: EASE, delay: index * 0.06 }}
      style={{ display: 'flex', width: '100%', height: '100%' }}
    >
      <motion.button
        ref={cardRef}
        type="button"
        className="medicle-glass flashcard-category"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformPerspective: 1000, width: '100%', height: '100%' }}
      >
        <span className="category-sheen" style={{ background: `radial-gradient(circle at 50% 0%, ${category.color}15, transparent 70%)`}} />
        
        <div className="cat-header">
          <div className="cat-icon-wrap" style={{ color: category.color, borderColor: `${category.color}30`, background: `${category.color}10` }}>
            <IconComponent size={24} strokeWidth={1.5} />
          </div>
          <div className="cat-progress-ring">
            <svg width="44" height="44" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
              <motion.circle 
                cx="22" cy="22" r="18" fill="none" 
                stroke={category.color} strokeWidth="3" 
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset }}
                transition={{ duration: 1.5, ease: EASE, delay: 0.2 + (index*0.1) }}
                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
              />
            </svg>
            <span className="ring-text">{category.progress}%</span>
          </div>
        </div>

        <div className="cat-body">
          <h3>{category.name}</h3>
          <div className="cat-meta-row">
            <span>{category.count} cards</span>
            <span>•</span>
            <span>{category.time}</span>
            <span>•</span>
            <span style={{ color: category.color }}>{category.diff}</span>
          </div>
        </div>

        <div className="cat-footer">
          <span>Start Practice</span>
          <ChevronRight size={16} />
        </div>
      </motion.button>
    </motion.div>
  );
};

const LearningInsights = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.2, ease: EASE }}
      className="dashboard-section"
    >
      <div className="section-header">
        <h3>Learning Insights</h3>
      </div>
      <div className="insights-grid">
        <div className="medicle-glass insight-card">
          <TrendingUp size={20} color="#a084ff" />
          <div className="insight-data">
            <span className="data-value">84%</span>
            <span className="data-label">Average Accuracy</span>
          </div>
        </div>
        <div className="medicle-glass insight-card">
          <Award size={20} color="#ffb347" />
          <div className="insight-data">
            <span className="data-value">Anatomy</span>
            <span className="data-label">Strongest Subject</span>
          </div>
        </div>
        <div className="medicle-glass insight-card chart-card">
          <div className="chart-bars">
            {[30, 45, 20, 60, 85, 40, 75].map((h, i) => (
              <div key={i} className="chart-bar-wrap">
                <motion.div 
                  className="chart-bar" 
                  initial={{ height: 0 }} 
                  whileInView={{ height: `${h}%` }} 
                  transition={{ duration: 1, delay: i * 0.1, ease: EASE }}
                />
              </div>
            ))}
          </div>
          <span className="data-label text-center block w-full mt-3">Cards Reviewed (This Week)</span>
        </div>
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
        "The expert in anything was once a beginner. Consistency builds lifelong knowledge."
      </h2>
    </motion.section>
  );
};

const FinalCTA = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.2, ease: EASE }}
      className="dashboard-section final-cta-section"
    >
      <div className="medicle-glass cta-banner">
        <div className="cta-content">
          <h2>Challenge Yourself Today</h2>
          <p>You have 120 cards due for review based on your spaced repetition schedule.</p>
          <div className="cta-actions">
            <button className="medicle-button medicle-button-primary">Review Due Cards</button>
            <button className="medicle-button medicle-button-secondary">Browse All</button>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

/* =======================================================================
   MAIN PAGE LAYOUT
======================================================================= */

export default function FlashcardsPage() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -220]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroBlur = useTransform(scrollY, [0, 400], ['blur(0px)', 'blur(5px)']);

  return (
    <div className="flashcards-page">
      {/* GLOBAL NAVBAR */}
      <Navbar />

      {/* MODE TOGGLE POSITIONED BENEATH NAVBAR */}
      <div className="mode-toggle-container">
        <ModeToggle active="flashcards" />
      </div>

      {/* FIXED HERO (Animates Up and Fades on Scroll) */}
      <div className="flashcards-hero">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, ease: EASE }}
          style={{ position: 'absolute', inset: 0, zIndex: 1 }}
        >
          <Image src="/flashcards.png" alt="Flashcards room" fill priority style={{ objectFit: 'cover' }} />
        </motion.div>

        <motion.div 
          className="flashcards-hero-wash" 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: EASE, delay: 0.2 }}
        />
        <motion.div 
          className="flashcards-hero-vignette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 2, ease: EASE, delay: 0.3 }}
        />
        <Snowfall />

        <motion.div 
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10,
            pointerEvents: 'none',
            y: heroY,
            opacity: heroOpacity,
            filter: heroBlur
          }}
        >
          <div className="flashcards-hero-content">
            <motion.p 
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
            >
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              Master · Recall · Excel
            </motion.p>
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 25, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.65 }}
            >
              Flashcards
            </motion.h1>
            <motion.p 
              className="hero-description"
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.8 }}
            >
              Reinforce your knowledge. Strengthen your memory.
              <br />
              One card at a time.
            </motion.p>
          </div>
          <motion.div 
            className="flashcards-scroll-cue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 1.4 }}
          >
            <span />
          </motion.div>
        </motion.div>
      </div>

      {/* DASHBOARD CONTENT (Starts below 100vh) */}
      <div className="dashboard-layout">
        <WelcomePanel />
        <ContinueStudying />
        <QuickActions />
        <RandomFlashcards />
        <CategoryGrid />
        <LearningInsights />
        <DailyMotivation />
        <FinalCTA />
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

        .flashcards-page {
          min-height: 100vh;
          color: var(--ink-0);
          background: var(--night-base);
          position: relative;
          overflow-x: hidden;
          font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
        }

        /* TOGGLE POSITIONING */
        .mode-toggle-container {
          position: absolute;
          top: 110px;
          right: 7vw;
          z-index: 50;
        }

        /* HERO STYLES (Preserved) */
        .flashcards-hero { position: fixed; inset: 0; height: 100vh; width: 100%; overflow: hidden; z-index: 1; }
        .flashcards-hero img { position: fixed !important; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: saturate(0.86) brightness(0.78) contrast(1.04); }
        .flashcards-hero-wash { position: fixed; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(120% 90% at 18% 22%, rgba(96, 120, 200, 0.16), transparent 56%), radial-gradient(80% 70% at 86% 86%, rgba(72, 60, 150, 0.14), transparent 60%), linear-gradient(180deg, rgba(7, 10, 20, 0.22) 0%, rgba(7, 10, 22, 0.4) 46%, rgba(6, 8, 18, 0.86) 100%); }
        .flashcards-hero-vignette { position: fixed; inset: 0; z-index: 3; pointer-events: none; background: radial-gradient(120% 85% at 50% 100%, rgba(5, 7, 14, 0.92) 0%, rgba(5, 7, 14, 0.2) 62%, transparent 100%); }
        .flashcards-snowfall { position: fixed; inset: 0; width: 100%; height: 100vh; z-index: 4; pointer-events: none; mix-blend-mode: screen; }
        .flashcards-hero-content { position: absolute; inset: 0; width: 100%; height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 22px; padding: 0 7vw; max-width: 720px; pointer-events: none; }
        .hero-eyebrow { display: inline-flex; align-items: center; gap: 10px; margin: 0; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.32em; text-transform: uppercase; color: var(--ink-2); }
        .hero-eyebrow-dot { width: 5px; height: 5px; border-radius: 50%; background: rgba(150, 185, 255, 0.9); box-shadow: 0 0 10px 2px rgba(130, 170, 255, 0.55); }
        .hero-title { margin: 0; font-size: clamp(3.6rem, 9vw, 6.4rem); line-height: 0.96; font-weight: 600; letter-spacing: -0.045em; color: var(--ink-0); text-shadow: 0 20px 60px rgba(4, 6, 14, 0.55); }
        .hero-description { margin: 0; max-width: 460px; font-size: 1.05rem; font-weight: 400; line-height: 1.65; color: var(--ink-1); }
        .flashcards-scroll-cue { position: absolute; left: 50%; bottom: 36px; width: 22px; height: 36px; border-radius: 14px; border: 1.5px solid rgba(210, 222, 250, 0.3); transform: translateX(-50%); pointer-events: none; }
        .flashcards-scroll-cue span { position: absolute; top: 7px; left: 50%; width: 3px; height: 7px; margin-left: -1.5px; border-radius: 2px; background: rgba(220, 230, 250, 0.7); animation: scrollCueDrop 2.4s ease-in-out infinite; }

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
          margin-top: 100vh; /* Pushes content exactly below hero */
          background: var(--night-base);
          /* Adjusted bottom padding to 80px so transition to Footer is seamless */
          padding: 80px clamp(16px, 5vw, 64px) 80px; 
          display: flex;
          flex-direction: column;
          gap: 120px; /* Breathes heavily */
          max-width: 1400px;
          margin-left: auto;
          margin-right: auto;
          border-top-left-radius: 40px;
          border-top-right-radius: 40px;
          box-shadow: 0 -30px 100px rgba(0,0,0,0.8);
        }

        .dashboard-layout::before {
          content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
          background: radial-gradient(120% 40% at 50% 0%, rgba(100, 130, 255, 0.05), transparent 60%);
        }

        .dashboard-section { position: relative; width: 100%; z-index: 1; }

        /* Core Glass Class */
        .medicle-glass {
          background: linear-gradient(150deg, rgba(28, 34, 60, 0.5), rgba(18, 22, 42, 0.4));
          border: 1px solid var(--glass-border);
          box-shadow: 0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 20px 40px rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-radius: 24px;
        }

        /* Shared Typography */
        h2 { font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 600; letter-spacing: -0.02em; margin: 0 0 12px; }
        h3 { font-size: 1.35rem; font-weight: 600; margin: 0 0 8px; letter-spacing: -0.01em; }
        p { color: var(--ink-2); line-height: 1.6; margin: 0; }
        
        .section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 40px; flex-wrap: wrap; gap: 20px; }
        .section-header h3 { font-size: 1.8rem; }

        /* Buttons */
        .medicle-button { display: inline-flex; align-items: center; justify-content: center; gap: 10px; font-weight: 600; padding: 14px 28px; border-radius: 100px; border: none; cursor: pointer; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); font-size: 0.95rem; }
        .medicle-button:hover { transform: translateY(-2px); }
        .medicle-button-primary { background: #eef2fb; color: #070a13; }
        .medicle-button-secondary { background: rgba(255,255,255,0.06); color: var(--ink-0); border: 1px solid var(--glass-border); }
        .medicle-button-secondary:hover { background: rgba(255,255,255,0.1); border-color: var(--glass-border-strong); }
        .medicle-button-icon { padding: 10px 20px; background: rgba(255,255,255,0.04); color: var(--ink-1); border: 1px solid transparent; border-radius: 12px; }

        /* ================== WELCOME PANEL ================== */
        .welcome-header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 40px; }
        .welcome-text { max-width: 500px; }
        .welcome-stats { display: flex; gap: 16px; flex-wrap: wrap; }
        .stat-card { display: flex; align-items: center; gap: 16px; padding: 20px 24px; min-width: 200px; }
        .stat-icon { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .stat-info { display: flex; flex-direction: column; }
        .stat-value { font-size: 1.5rem; font-weight: 700; color: var(--ink-0); line-height: 1; margin-bottom: 4px; }
        .stat-label { font-size: 0.8rem; color: var(--ink-2); text-transform: uppercase; font-weight: 600; letter-spacing: 0.05em; }

        /* ================== CONTINUE STUDYING ================== */
        .continue-card { padding: 40px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 30px; background: linear-gradient(135deg, rgba(38, 48, 85, 0.6), rgba(20, 24, 46, 0.5)); border-color: rgba(100, 150, 255, 0.2); }
        .continue-eyebrow { display: flex; align-items: center; gap: 10px; font-size: 0.85rem; color: #639aff; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; }
        .live-dot { width: 8px; height: 8px; background: #639aff; border-radius: 50%; box-shadow: 0 0 12px #639aff; animation: pulseDot 2s infinite; }
        @keyframes pulseDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } }
        .continue-meta { display: flex; align-items: center; gap: 12px; font-size: 0.95rem; color: var(--ink-2); margin-bottom: 24px; }
        .dot-divider { color: var(--ink-3); }
        .progress-track { width: 100%; max-width: 400px; height: 6px; background: rgba(255,255,255,0.06); border-radius: 6px; overflow: hidden; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, #639aff, #a084ff); border-radius: 6px; }

        /* ================== QUICK ACTIONS ================== */
        .quick-actions-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
        .quick-action-btn { display: flex; align-items: center; gap: 20px; padding: 24px; text-align: left; transition: all 0.3s ease; cursor: pointer; }
        .quick-action-btn:hover { border-color: var(--glass-border-strong); transform: translateY(-4px); background: rgba(255,255,255,0.05); }
        .action-icon { width: 48px; height: 48px; border-radius: 14px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .action-text h4 { margin: 0 0 4px; font-size: 1.05rem; font-weight: 600; color: var(--ink-0); }
        .action-text p { font-size: 0.85rem; }

        /* ================== RANDOM CARDS (FLIP) ================== */
        .random-cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; }
        .flip-card-container { perspective: 1000px; height: 260px; cursor: pointer; }
        .flip-card-inner { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; }
        .flip-card-front, .flip-card-back { position: absolute; width: 100%; height: 100%; backface-visibility: hidden; padding: 32px; display: flex; flex-direction: column; }
        .flip-card-back { transform: rotateY(180deg); background: linear-gradient(135deg, rgba(40, 50, 90, 0.8), rgba(20, 25, 45, 0.9)); border-color: rgba(100, 150, 255, 0.3); }
        .card-tags { display: flex; justify-content: space-between; margin-bottom: 20px; }
        .card-tag { font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ink-3); }
        .card-diff { font-size: 0.75rem; font-weight: 600; padding: 4px 10px; border-radius: 100px; }
        .diff-easy { background: rgba(0, 230, 118, 0.15); color: #00e676; }
        .diff-medium { background: rgba(255, 179, 71, 0.15); color: #ffb347; }
        .diff-hard { background: rgba(255, 107, 107, 0.15); color: #ff6b6b; }
        .card-text { font-size: 1.15rem; font-weight: 500; line-height: 1.5; color: var(--ink-0); margin: auto 0; }
        .card-answer { color: #fff; font-size: 1.1rem; }
        .tap-hint { font-size: 0.8rem; color: var(--ink-3); text-align: center; margin-top: auto; opacity: 0.6; }
        .card-actions-row { display: flex; gap: 12px; margin-top: auto; justify-content: space-between; }
        .mini-action { flex: 1; padding: 10px; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 0.85rem; font-weight: 600; background: rgba(255,255,255,0.1); border: none; border-radius: 8px; color: #fff; cursor: pointer; transition: background 0.2s; }
        .mini-action:hover { background: rgba(255,255,255,0.15); }
        .mini-action.success { background: rgba(0, 230, 118, 0.2); color: #00e676; }
        .mini-action.success:hover { background: rgba(0, 230, 118, 0.3); }

        /* ================== CATEGORIES GRID ================== */
        .flashcards-category-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 24px;
          width: 100%;
        }
        @media (min-width: 768px) {
          .flashcards-category-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .flashcards-category-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        
        .flashcard-category { 
          padding: 32px; 
          display: flex; 
          flex-direction: column; 
          align-items: flex-start; 
          text-align: left; 
          cursor: pointer; 
          transition: border-color 0.4s ease, box-shadow 0.4s ease; 
          overflow: hidden; 
          height: 100%; 
          width: 100%; 
        }
        .flashcard-category:hover { border-color: var(--glass-border-strong); box-shadow: 0 1px 0 rgba(255,255,255,0.08) inset, 0 30px 60px rgba(0,0,0,0.5); }
        .category-sheen { position: absolute; inset: 0; opacity: 0; transition: opacity 0.5s ease; pointer-events: none; }
        .flashcard-category:hover .category-sheen { opacity: 1; }
        
        .cat-header { display: flex; justify-content: space-between; width: 100%; margin-bottom: 24px; align-items: center; }
        .cat-icon-wrap { width: 52px; height: 52px; border-radius: 16px; display: flex; align-items: center; justify-content: center; border: 1px solid; transition: transform 0.4s ease; }
        .flashcard-category:hover .cat-icon-wrap { transform: scale(1.1); }
        
        .cat-progress-ring { position: relative; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; }
        .ring-text { position: absolute; font-size: 0.65rem; font-weight: 700; color: var(--ink-1); }
        
        .cat-body {
          flex: 1; /* Pushes footer down and allows identical sizing */
          display: flex;
          flex-direction: column;
          width: 100%;
        }
        
        .cat-body h3 { font-size: 1.25rem; line-height: 1.3; margin-bottom: 12px; }
        .cat-meta-row { display: flex; align-items: center; gap: 8px; font-size: 0.8rem; font-weight: 600; color: var(--ink-3); margin-bottom: 30px; }
        
        .cat-footer { 
          display: flex; 
          align-items: center; 
          gap: 6px; 
          font-size: 0.9rem; 
          font-weight: 600; 
          color: var(--ink-2); 
          transition: color 0.3s ease; 
          margin-top: auto; 
        }
        .flashcard-category:hover .cat-footer { color: #fff; }
        .cat-footer svg { transition: transform 0.3s ease; }
        .flashcard-category:hover .cat-footer svg { transform: translateX(4px); }

        /* ================== INSIGHTS ================== */
        .insights-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        @media (max-width: 900px) { .insights-grid { grid-template-columns: 1fr; } }
        .insight-card { padding: 30px; display: flex; align-items: center; gap: 20px; }
        .chart-card { grid-column: span 1; flex-direction: column; align-items: flex-start; justify-content: flex-end; }
        @media (min-width: 900px) { .chart-card { grid-row: span 2; } .insights-grid { grid-template-rows: repeat(2, 1fr); grid-template-columns: repeat(2, 1fr); } }
        .insight-data { display: flex; flex-direction: column; }
        .data-value { font-size: 2rem; font-weight: 600; color: var(--ink-0); margin-bottom: 4px; }
        .data-label { font-size: 0.85rem; color: var(--ink-3); text-transform: uppercase; font-weight: 600; letter-spacing: 0.05em; }
        .chart-bars { display: flex; align-items: flex-end; gap: 8px; height: 100px; width: 100%; margin-top: auto; }
        .chart-bar-wrap { flex: 1; background: rgba(255,255,255,0.05); height: 100%; border-radius: 4px; display: flex; align-items: flex-end; overflow: hidden; }
        .chart-bar { width: 100%; background: #639aff; border-radius: 4px; }

        /* ================== MOTIVATION ================== */
        .motivation-section { text-align: center; padding: 60px 0; }
        .quote-text { font-size: clamp(1.8rem, 3vw, 2.5rem); font-weight: 400; font-family: Georgia, serif; font-style: italic; color: var(--ink-1); max-width: 800px; margin: 0 auto; line-height: 1.4; opacity: 0.8; }

        /* ================== FINAL CTA ================== */
        .cta-banner { padding: 60px; text-align: center; background: radial-gradient(circle at 50% 100%, rgba(100, 150, 255, 0.15), transparent 70%); }
        .cta-content { max-width: 600px; margin: 0 auto; }
        .cta-content p { margin-bottom: 30px; font-size: 1.1rem; }
        .cta-actions { display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; }
      `}</style>
    </div>
  );
}