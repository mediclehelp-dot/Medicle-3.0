'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Sparkles,
  Brain,
  CheckCircle2,
  Zap,
  Volume2,
  HelpCircle,
  Activity,
  AlertCircle,
  Play,
  Pause,
  Check,
  ChevronRight,
  Eye,
  Stethoscope,
  BookOpen,
  Target,
  GraduationCap,
  ClipboardList,
  Layers,
  Settings,
  ShieldCheck,
  Calendar,
  CheckCircle,
  GitBranch,
  BookOpenCheck
} from 'lucide-react';

// HeroIllustration removed for lightweight performance on low-end hardware

// ============================================================================
// DESIGN SYSTEM TOKENS
// ============================================================================
const ACCENT = '#00d2ff';
const ACCENT_DIM = 'rgba(0, 210, 255, 0.08)';
const ACCENT_GLOW = 'rgba(0, 210, 255, 0.15)';
const BG = '#030406';
const SURFACE = 'rgba(255,255,255,0.015)';
const BORDER = 'rgba(255,255,255,0.06)';
const BORDER_HOVER = 'rgba(255,255,255,0.12)';
const TEXT_PRIMARY = '#ffffff';
const TEXT_SECONDARY = 'rgba(255,255,255,0.7)';
const TEXT_TERTIARY = 'rgba(255,255,255,0.4)';
const TEXT_MUTED = 'rgba(255,255,255,0.25)';
const GOLD = '#ffd166';
const ERROR = '#ff4b4b';

const fonts = {
  heading: '"Cormorant Garamond", serif',
  body: '"Inter", system-ui, -apple-system, sans-serif',
};

const sectionReveal = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  }
};

// ============================================================================
// MODULAR SECTION COMPONENTS REGISTRY
// ============================================================================

function DefinitionAnalogySection({ data, isFocusMode, index }) {
  const isOdd = index % 2 !== 0;
    return (
      <div className={`grid gap-8 md:gap-12 items-start ${isFocusMode ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-[1.1fr_1fr]'}`}>
        <div className={(isOdd && !isFocusMode) ? "order-1 md:order-2" : "order-1"}>
          <p style={{ fontSize: '1.15rem', lineHeight: 2, color: TEXT_SECONDARY, fontWeight: 300, marginBottom: '2.5rem' }}>
            {data.definition}
          </p>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 700, color: ACCENT, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.8rem' }}>Analogy</h4>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.8, color: TEXT_TERTIARY, fontWeight: 300, fontStyle: 'italic', margin: 0 }}>
            {data.analogy}
          </p>
        </div>
        {!isFocusMode && (
          <div className={`flex justify-center ${isOdd ? 'order-2 md:order-1' : 'order-2'}`}>
            <TermIllustration type={data.illustrationType || 'waveform'} />
          </div>
        )}
      </div>
    );
}

function PlaygroundSection({ data, title }) {
  return (
    <GlassmorphicPlayground type={data.playgroundType} title={title} />
  );
}

function RealLifeDeckSection({ data, isFocusMode }) {
  return (
    <div className={`grid gap-8 md:gap-12 items-center ${isFocusMode ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
      <div>
        <RealLifeAudioDeck examples={data.examples} />
      </div>
      {!isFocusMode && (
        <div style={{ padding: '2rem', border: `1px dashed ${BORDER}`, borderRadius: '16px', textAlign: 'center', opacity: 0.6 }}>
          <Volume2 size={32} color={ACCENT} style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <div style={{ fontSize: '0.85rem', color: TEXT_TERTIARY, lineHeight: 1.5 }}>
            Click a sound card on the left to synthesize its exact frequency. Connect theory directly to environmental acoustic reality.
          </div>
        </div>
      )}
    </div>
  );
}

function ClinicalSignificanceSection({ data, isFocusMode }) {
  return (
    <div className={`grid gap-8 md:gap-12 items-start ${isFocusMode ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
      <div>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.9, color: TEXT_SECONDARY, fontWeight: 300, margin: 0 }}>
          {data.importance}
        </p>
      </div>
      <div style={{
        padding: '1.8rem', background: 'linear-gradient(135deg, rgba(0,210,255,0.02) 0%, transparent 100%)',
        borderLeft: `3px solid ${ACCENT}`, borderRadius: '0 16px 16px 0', marginTop: isFocusMode ? '1.5rem' : '0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: ACCENT, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          <Activity size={13} /> Clinical Pearl
        </div>
        <p style={{ margin: 0, fontSize: '1.05rem', fontStyle: 'italic', fontWeight: 300, color: 'rgba(255,255,255,0.95)', lineHeight: 1.7 }}>
          "{data.pearl}"
        </p>
      </div>
    </div>
  );
}

function DisorderDetailsSection({ data, isFocusMode }) {
  return (
    <div className={`grid gap-6 ${isFocusMode ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
      <div style={{ padding: '1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: ACCENT, fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.8rem' }}>
          <Layers size={14} /> Pathophysiology
        </div>
        <p style={{ margin: 0, fontSize: '0.95rem', color: TEXT_SECONDARY, lineHeight: 1.6, fontWeight: 300 }}>
          {data.pathophysiology}
        </p>
      </div>
      <div style={{ padding: '1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: ACCENT, fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.8rem' }}>
          <Activity size={14} /> Clinical Features
        </div>
        <p style={{ margin: 0, fontSize: '0.95rem', color: TEXT_SECONDARY, lineHeight: 1.6, fontWeight: 300 }}>
          {data.symptoms}
        </p>
      </div>
      <div style={{ padding: '1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: ACCENT, fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.8rem' }}>
          <Eye size={14} /> Diagnosis & Checkups
        </div>
        <p style={{ margin: 0, fontSize: '0.95rem', color: TEXT_SECONDARY, lineHeight: 1.6, fontWeight: 300 }}>
          {data.diagnosis}
        </p>
      </div>
      <div style={{ padding: '1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: ACCENT, fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.8rem' }}>
          <ShieldCheck size={14} /> Clinical Management
        </div>
        <p style={{ margin: 0, fontSize: '0.95rem', color: TEXT_SECONDARY, lineHeight: 1.6, fontWeight: 300 }}>
          {data.management}
        </p>
      </div>
    </div>
  );
}

function TestDetailsSection({ data, isFocusMode }) {
  return (
    <div className={`grid gap-8 ${isFocusMode ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-[1.2fr_1fr]'}`}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ padding: '1.2rem 1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '12px' }}>
          <h5 style={{ margin: '0 0 0.4rem 0', color: ACCENT, fontSize: '0.85rem', fontWeight: 600 }}>Purpose & Objective</h5>
          <p style={{ margin: 0, fontSize: '0.9rem', color: TEXT_SECONDARY, lineHeight: 1.5, fontWeight: 300 }}>{data.purpose}</p>
        </div>
        <div style={{ padding: '1.2rem 1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '12px' }}>
          <h5 style={{ margin: '0 0 0.4rem 0', color: ACCENT, fontSize: '0.85rem', fontWeight: 600 }}>Scientific Principle</h5>
          <p style={{ margin: 0, fontSize: '0.9rem', color: TEXT_SECONDARY, lineHeight: 1.5, fontWeight: 300 }}>{data.principle}</p>
        </div>
        <div style={{ padding: '1.2rem 1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '12px' }}>
          <h5 style={{ margin: '0 0 0.4rem 0', color: ACCENT, fontSize: '0.85rem', fontWeight: 600 }}>Clinical Interpretation</h5>
          <p style={{ margin: 0, fontSize: '0.9rem', color: TEXT_SECONDARY, lineHeight: 1.5, fontWeight: 300 }}>{data.interpretation}</p>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        <div style={{ padding: '1.5rem', background: 'rgba(0,210,255,0.01)', border: `1px solid rgba(0,210,255,0.08)`, borderRadius: '16px' }}>
          <h5 style={{ margin: '0 0 0.8rem 0', color: ACCENT, fontSize: '0.9rem', fontWeight: 700 }}>Testing Procedure</h5>
          <p style={{ margin: 0, fontSize: '0.9rem', color: TEXT_SECONDARY, lineHeight: 1.7, whiteSpace: 'pre-line', fontWeight: 300 }}>
            {data.procedure}
          </p>
        </div>
        <div style={{ padding: '1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '16px' }}>
          <h5 style={{ margin: '0 0 0.6rem 0', color: GOLD, fontSize: '0.85rem', fontWeight: 700 }}>Normal Reference Values</h5>
          <p style={{ margin: 0, fontSize: '0.9rem', color: TEXT_SECONDARY, lineHeight: 1.6, fontWeight: 300 }}>{data.normalValues}</p>
        </div>
      </div>
    </div>
  );
}

const SECTION_REGISTRY = {
  definition_analogy: DefinitionAnalogySection,
  playground: PlaygroundSection,
  real_life_deck: RealLifeDeckSection,
  clinical_significance: ClinicalSignificanceSection,
  disorder_details: DisorderDetailsSection,
  test_details: TestDetailsSection
};

const SECTION_LABELS = {
  definition_analogy: { icon: <BookOpen size={13} />, text: "Scientific Theory" },
  playground: { icon: <Target size={13} />, text: "Interactive Playground" },
  real_life_deck: { icon: <Volume2 size={13} />, text: "Show Me in Real Life" },
  clinical_significance: { icon: <Stethoscope size={13} />, text: "Clinical Significance" },
  disorder_details: { icon: <ClipboardList size={13} />, text: "Disorder Pathology Profile" },
  test_details: { icon: <Settings size={13} />, text: "Diagnostic Protocol" }
};

function SectionLabel({ icon, text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: ACCENT, fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.2rem' }}>
      {icon}
      <span>{text}</span>
    </div>
  );
}

// ============================================================================
// MAIN PRESENTATION ENGINE CLIENT
// ============================================================================
export default function LearningEngineClient({ lesson, curriculum, previous, next }) {
  const router = useRouter();
  const categorySlug = curriculum.category;
  const lessonSlug = curriculum.slug;

  // States
  const [lessonStarted, setLessonStarted] = useState(false);
  const [guessAnswer, setGuessAnswer] = useState(null);
  const [isGuessCorrect, setIsGuessCorrect] = useState(null);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [challengeAnswer, setChallengeAnswer] = useState(null);
  const [isChallengeSubmitted, setIsChallengeSubmitted] = useState(false);
  const [isMastered, setIsMastered] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const [xp, setXp] = useState(120);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [particles, setParticles] = useState([]);
  const [scheduledInterval, setScheduledInterval] = useState(null);

  const lessonRef = useRef(null);

  // Sync state with LocalStorage
  useEffect(() => {
    try {
      const m = localStorage.getItem('medicle_mastered_terms');
      if (m) {
        const p = JSON.parse(m);
        if (p.includes(lessonSlug)) setIsMastered(true);
      }
      const x = localStorage.getItem('medicle_xp');
      if (x) setXp(parseInt(x));
    } catch (e) { /* ignore local storage errors */ }
  }, [lessonSlug]);

  // Scroll listener
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) setScrollPercent((window.scrollY / total) * 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // background particle generation
  useEffect(() => {
    setParticles([...Array(10)].map((_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 2 + 0.5, dur: Math.random() * 18 + 14,
    })));
  }, []);

  const addXp = useCallback((amount) => {
    setXp(prev => {
      const nextXp = prev + amount;
      try { localStorage.setItem('medicle_xp', nextXp.toString()); } catch(e) {}
      return nextXp;
    });
  }, []);

  const markMastered = useCallback(() => {
    if (isMastered) return;
    setIsMastered(true);
    addXp(25);
    try {
      const m = localStorage.getItem('medicle_mastered_terms');
      let p = m ? JSON.parse(m) : [];
      if (!p.includes(lessonSlug)) {
        p.push(lessonSlug);
        localStorage.setItem('medicle_mastered_terms', JSON.stringify(p));
      }
    } catch(e) {}
  }, [isMastered, lessonSlug, addXp]);

  const handleGuess = (option) => {
    if (guessAnswer) return;
    setGuessAnswer(option);
    const correct = option === lesson.warmup.correctAnswer;
    setIsGuessCorrect(correct);
    if (correct) addXp(10);
    setTimeout(() => setHasUnlocked(true), 1200);
  };

  const handleChallenge = (option) => {
    if (isChallengeSubmitted) return;
    setChallengeAnswer(option);
    setIsChallengeSubmitted(true);
    if (option === lesson.assessment.correctAnswer) {
      addXp(30);
      markMastered();
      setTimeout(() => setShowCompletion(true), 800);
    }
  };

  const startLesson = () => {
    setLessonStarted(true);
    setTimeout(() => {
      lessonRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // Calculate current timeline steps progress dynamically
  const activeTimelineIndex = (() => {
    if (!lessonStarted) return 0; // Preview
    if (!hasUnlocked) return 1; // Quiz
    if (scrollPercent < 35) return 2; // Learn
    if (scrollPercent < 60) return 3; // Play
    if (scrollPercent < 80) return 4; // Clinical
    if (scrollPercent < 95) return 5; // Challenge
    return 6; // Master
  })();

  const timelineSteps = ["Preview", "Quiz", "Learn", "Play", "Clinical", "Challenge", "Master"];
  const categoryLabel = categorySlug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <div style={{ minHeight: '100vh', background: BG, color: TEXT_PRIMARY, fontFamily: fonts.body, position: 'relative' }}>

      {/* Ambient background decoration */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <motion.div
          animate={isFocusMode ? { opacity: 0 } : { opacity: 0.035, x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: '-10%', right: '-5%', width: '60vw', height: '60vw', background: `radial-gradient(circle, ${ACCENT} 0%, transparent 70%)`, filter: 'blur(120px)' }}
        />
        <div style={{ position: 'absolute', inset: 0, opacity: 0.6, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")` }} />
        {!isFocusMode && particles.map(p => (
          <motion.div key={p.id}
            animate={{ y: ['0vh', `-12vh`, '0vh'], opacity: [0.08, 0.3, 0.08] }}
            transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut', delay: p.id * 0.5 }}
            style={{ position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, width: `${p.size}px`, height: `${p.size}px`, background: '#fff', borderRadius: '50%' }}
          />
        ))}
      </div>

      {/* Reading Progress header bar */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '3px', background: 'rgba(255,255,255,0.02)', zIndex: 1000 }}>
        <motion.div style={{ height: '100%', background: `linear-gradient(90deg, ${ACCENT}, #0088ff)`, width: `${scrollPercent}%` }} />
      </div>

      {/* Top dashboard control bar */}
      <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(3,4,6,0.8)', backdropFilter: 'blur(20px)', borderBottom: `1px solid ${BORDER}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0.75rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => router.push(`/terminologies/${categorySlug}`)}
            style={{ background: 'none', border: 'none', color: TEXT_TERTIARY, cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.35rem', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = TEXT_PRIMARY}
            onMouseLeave={e => e.currentTarget.style.color = TEXT_TERTIARY}>
            <ArrowLeft size={14} /> Escape to Path
          </button>
          
          {/* Scroll progress timeline bar */}
          {!isFocusMode && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0 1rem' }}>
              {timelineSteps.map((step, idx) => {
                const isActive = idx === activeTimelineIndex;
                const isPassed = idx < activeTimelineIndex;
                return (
                  <React.Fragment key={step}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                      <div style={{
                        width: '7px', height: '7px', borderRadius: '50%',
                        background: isActive ? ACCENT : isPassed ? 'rgba(0, 210, 255, 0.4)' : 'rgba(255,255,255,0.1)',
                        boxShadow: isActive ? `0 0 10px ${ACCENT}` : 'none',
                        transition: 'all 0.3s'
                      }} />
                      {isActive && (
                        <span style={{ position: 'absolute', top: '12px', fontSize: '0.65rem', color: ACCENT, whiteSpace: 'nowrap', fontWeight: 600 }}>
                          {step}
                        </span>
                      )}
                    </div>
                    {idx < timelineSteps.length - 1 && (
                      <div style={{ width: '25px', height: '1px', background: isPassed ? 'rgba(0, 210, 255, 0.3)' : 'rgba(255,255,255,0.06)' }} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button onClick={() => setIsFocusMode(!isFocusMode)}
              style={{ padding: '0.35rem 0.7rem', background: isFocusMode ? ACCENT_DIM : 'transparent', border: `1px solid ${isFocusMode ? 'rgba(0,210,255,0.25)' : BORDER}`, borderRadius: '100px', color: isFocusMode ? TEXT_PRIMARY : TEXT_TERTIARY, fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem', transition: 'all 0.3s' }}>
              <Eye size={11} /> {isFocusMode ? 'Focus On' : 'Focus'}
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.7rem', background: 'rgba(255,209,102,0.04)', border: '1px solid rgba(255,209,102,0.12)', borderRadius: '100px', fontSize: '0.75rem', color: GOLD, fontWeight: 600 }}>
              <Zap size={11} fill={GOLD} strokeWidth={0} /> {xp} XP
            </div>
          </div>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════
          UNIVERSAL HERO COMPONENT
      ════════════════════════════════════════════════════════ */}
      <section style={{ position: 'relative', zIndex: 1, overflow: 'hidden' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem 5rem' }}>
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: TEXT_MUTED, marginBottom: '2rem' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => router.push('/terminologies')}>Syllabus</span>
            <ChevronRight size={12} />
            <span style={{ cursor: 'pointer' }} onClick={() => router.push(`/terminologies/${categorySlug}`)}>{categoryLabel}</span>
            <ChevronRight size={12} />
            <span style={{ color: TEXT_TERTIARY }}>{curriculum.title}</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.3rem 0.7rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '100px', color: TEXT_TERTIARY }}>
              {curriculum.difficulty}
            </span>
            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.3rem 0.7rem', background: 'rgba(0,210,255,0.05)', border: `1px solid rgba(0,210,255,0.15)`, borderRadius: '100px', color: ACCENT }}>
              {curriculum.learning_object || curriculum.learningObject}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: TEXT_MUTED }}>
              <Clock size={12} /> {curriculum.estimated_minutes || curriculum.estimatedTime} min
            </span>
            {/* Visual concept load indicator */}
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: TEXT_MUTED }}>
              <span style={{ height: '1px', width: '12px', background: 'rgba(255,255,255,0.15)' }} />
              Concept Load:
              <span style={{ fontFamily: 'monospace', display: 'flex', gap: '1px' }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: i < (curriculum.concept_load || curriculum.conceptLoad) ? ACCENT : 'rgba(255,255,255,0.1)' }}>█</span>
                ))}
              </span>
              <span style={{ fontSize: '0.75rem', color: ACCENT, fontWeight: 600 }}>{curriculum.concept_load || curriculum.conceptLoad}/5</span>
            </span>
          </motion.div>

          <div className={`grid gap-8 lg:gap-[4rem] items-center ${isFocusMode ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[1.2fr_1fr]'}`}>
            <div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                style={{ fontFamily: fonts.heading, fontSize: 'clamp(2rem, 6vw, 5rem)', fontWeight: 300, lineHeight: 1.05, letterSpacing: '-0.02em', margin: '0 0 1.2rem' }}>
                {curriculum.title}
              </motion.h1>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
                style={{ fontFamily: fonts.heading, fontSize: '1.35rem', fontWeight: 300, fontStyle: 'italic', color: ACCENT, margin: '0 0 2rem', lineHeight: 1.4 }}>
                "{lesson.hero.tagline}"
              </motion.p>

              {/* Learning Objectives box */}
              {lesson.learningOutcomes && lesson.learningOutcomes.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                  style={{
                    padding: '1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '16px',
                    marginBottom: '2rem', maxWidth: '580px'
                  }}
                >
                  <h4 style={{ margin: '0 0 0.8rem 0', fontSize: '0.8rem', fontWeight: 700, color: ACCENT, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    By the end of this lesson you will be able to:
                  </h4>
                  <ul style={{ padding: 0, margin: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {lesson.learningOutcomes.map((obj, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem', color: TEXT_SECONDARY, lineHeight: 1.4, fontWeight: 300 }}>
                        <Check size={14} color={ACCENT} style={{ marginTop: '3px', flexShrink: 0 }} />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {!lessonStarted ? (
                <motion.button
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
                  whileHover={{ scale: 1.02, boxShadow: `0 0 35px ${ACCENT_GLOW}` }}
                  whileTap={{ scale: 0.98 }}
                  onClick={startLesson}
                  style={{
                    padding: '1rem 2.2rem', background: `linear-gradient(135deg, rgba(0,210,255,0.12) 0%, rgba(0,136,255,0.08) 100%)`,
                    border: `1px solid rgba(0,210,255,0.25)`, borderRadius: '14px', color: TEXT_PRIMARY,
                    cursor: 'pointer', fontSize: '0.95rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                    transition: 'all 0.3s', backdropFilter: 'blur(10px)'
                  }}>
                  <BookOpen size={16} color={ACCENT} /> Start Lesson
                </motion.button>
              ) : (
                <div style={{ fontSize: '0.85rem', color: TEXT_MUTED, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Check size={14} color={ACCENT} /> Active Study Mode
                </div>
              )}
            </div>

            {!isFocusMode && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                <div className="w-full h-[320px] sm:h-[450px] lg:h-[650px] relative flex items-center justify-center overflow-hidden">
                  <img 
                    src="/constellation_moon_hero.jpg" 
                    alt="Medicle Constellation" 
                    className="max-w-full max-h-full object-contain opacity-80 mix-blend-screen"
                    style={{
                      filter: 'drop-shadow(0 0 35px rgba(0, 210, 255, 0.2))'
                    }}
                  />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          LESSON BODY: MODULAR RENDERING ENGINE
      ════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {lessonStarted && (
          <motion.div ref={lessonRef} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} style={{ position: 'relative', zIndex: 1 }}>
            
            {/* pre-lesson guess check */}
            {!hasUnlocked && (
              <section style={{ maxWidth: '660px', margin: '2rem auto 6rem', padding: '0 1rem' }}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                  className="p-6 md:p-[2.5rem]"
                  style={{
                    background: 'rgba(255,255,255,0.01)', backdropFilter: 'blur(20px)',
                    border: `1px solid ${BORDER}`, borderRadius: '24px', boxShadow: '0 40px 80px rgba(0,0,0,0.5)'
                  }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: ACCENT, fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                    <HelpCircle size={13} /> Active Guess Check
                  </div>
                  <h3 style={{ fontFamily: fonts.body, fontSize: '1.2rem', fontWeight: 500, lineHeight: 1.6, marginBottom: '2rem', color: TEXT_PRIMARY }}>
                    {lesson.warmup.question}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                    {lesson.warmup.options.map((opt, i) => {
                      const selected = guessAnswer === opt;
                      const correct = lesson.warmup.correctAnswer;
                      let bg = SURFACE, border = BORDER, color = TEXT_SECONDARY;
                      if (guessAnswer) {
                        if (opt === correct) { bg = ACCENT_DIM; border = ACCENT; color = TEXT_PRIMARY; }
                        else if (selected) { bg = 'rgba(255,75,75,0.06)'; border = ERROR; color = ERROR; }
                        else { color = TEXT_MUTED; }
                      }
                      return (
                        <button key={i} disabled={!!guessAnswer}
                          onClick={() => handleGuess(opt)}
                          style={{ padding: '1rem 1.2rem', borderRadius: '12px', border: `1px solid ${border}`, background: bg, color, textAlign: 'left', fontSize: '0.95rem', cursor: guessAnswer ? 'default' : 'pointer', transition: 'all 0.25s', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span>{opt}</span>
                          {guessAnswer && opt === correct && <CheckCircle2 size={15} color={ACCENT} />}
                          {guessAnswer && selected && opt !== correct && <AlertCircle size={15} color={ERROR} />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </section>
            )}

            {/* Rendered Modules Container */}
            <div style={{
              filter: hasUnlocked ? 'none' : 'blur(16px)',
              pointerEvents: hasUnlocked ? 'auto' : 'none',
              opacity: hasUnlocked ? 1 : 0.1,
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
              <div 
                className="px-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pb-[10rem] w-full"
                style={{ maxWidth: isFocusMode ? '720px' : '1200px', margin: '0 auto', transition: 'max-width 0.5s' }}
              >
                
                {/* DYNAMIC RENDERING LOOP */}
                {lesson.content.map((section, idx) => {
                  const Component = SECTION_REGISTRY[section.type];
                  const label = SECTION_LABELS[section.type];
                  if (!Component) return null;

                  return (
                    <motion.div 
                      key={idx}
                      initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
                      variants={sectionReveal}
                      style={{ marginBottom: '6rem', position: 'relative' }}
                    >
                      {/* AI-Ready Metadata Tag displayer on hover */}
                      {!isFocusMode && section.metadata && (
                        <div style={{
                          position: 'absolute', top: '-25px', right: 0, display: 'flex', gap: '0.4rem',
                          opacity: 0, pointerEvents: 'none', transition: 'opacity 0.25s'
                        }} className="metadata-hover-indicator">
                          <span style={{ fontSize: '0.65rem', padding: '0.15rem 0.4rem', background: 'rgba(255,255,255,0.03)', border: `1px solid ${BORDER}`, borderRadius: '4px', color: TEXT_TERTIARY }}>
                            Time: {section.metadata.estimatedTime}m
                          </span>
                          <span style={{ fontSize: '0.65rem', padding: '0.15rem 0.4rem', background: 'rgba(255,255,255,0.03)', border: `1px solid ${BORDER}`, borderRadius: '4px', color: ACCENT }}>
                            Importance: {section.metadata.importance.toUpperCase()}
                          </span>
                        </div>
                      )}
                      
                      {label && <SectionLabel icon={label.icon} text={label.text} />}
                      
                      <div 
                        onMouseEnter={(e) => {
                          const indicator = e.currentTarget.parentNode.querySelector('.metadata-hover-indicator');
                          if(indicator) indicator.style.opacity = 1;
                        }}
                        onMouseLeave={(e) => {
                          const indicator = e.currentTarget.parentNode.querySelector('.metadata-hover-indicator');
                          if(indicator) indicator.style.opacity = 0;
                        }}
                      >
                        <Component 
                          data={section.data} 
                          title={curriculum.title}
                          index={idx}
                          isFocusMode={isFocusMode}
                        />
                      </div>

                      {/* Dynamic Confidence Feedback Meter Row */}
                      <ConfidenceFeedback termSlug={lessonSlug} index={idx} />
                    </motion.div>
                  );
                })}

                {/* ────────────────────────────────────────────────────────
                    CLINICAL CONNECTION & CONNECTION NETWORK MAPS
                ──────────────────────────────────────────────────────── */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionReveal}
                  style={{ marginBottom: '6rem' }}>
                  <SectionLabel icon={<GitBranch size={13} />} text="Clinical Map & Integration" />
                  <div style={{ display: 'grid', gridTemplateColumns: isFocusMode ? '1fr' : '1.2fr 1fr', gap: '2rem' }}>
                    
                    {/* Clinical mappings */}
                    <div style={{ padding: '2rem', background: 'rgba(0,210,255,0.015)', border: `1px solid rgba(0,210,255,0.08)`, borderRadius: '20px' }}>
                      <h4 style={{ margin: '0 0 1.5rem 0', fontSize: '1.1rem', fontWeight: 600, color: TEXT_PRIMARY }}>Clinical Connections</h4>
                      <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: TEXT_SECONDARY, marginBottom: '2rem', fontWeight: 300 }}>
                        {lesson.clinicalConnection.whyItMatters}
                      </p>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: ACCENT, display: 'block', marginBottom: '0.4rem', fontWeight: 700 }}>Associated Tests</span>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                            {lesson.clinicalConnection.associatedTests.map(t => (
                              <span key={t} style={{ fontSize: '0.85rem', color: TEXT_SECONDARY }}>• {t}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: ACCENT, display: 'block', marginBottom: '0.4rem', fontWeight: 700 }}>Associated Disorders</span>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                            {lesson.clinicalConnection.associatedDisorders.map(d => (
                              <span key={d} style={{ fontSize: '0.85rem', color: TEXT_SECONDARY }}>• {d}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Conceptual Network Connections */}
                    <div style={{ padding: '2rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '20px' }}>
                      <h4 style={{ margin: '0 0 1.5rem 0', fontSize: '1.1rem', fontWeight: 600, color: TEXT_PRIMARY }}>Concept Relationships</h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        <div>
                          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: TEXT_TERTIARY, display: 'block', marginBottom: '0.3rem' }}>Prerequisites</span>
                          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                            {lesson.connections.prerequisites.map(p => (
                              <span key={p} style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: 'rgba(255,255,255,0.03)', border: `1px solid ${BORDER}`, borderRadius: '6px', color: TEXT_SECONDARY }}>{p}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: TEXT_TERTIARY, display: 'block', marginBottom: '0.3rem' }}>Builds Toward</span>
                          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                            {lesson.connections.buildsToward.map(b => (
                              <span key={b} style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: ACCENT_DIM, border: `1px solid rgba(0,210,255,0.15)`, borderRadius: '6px', color: ACCENT }}>{b}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: TEXT_TERTIARY, display: 'block', marginBottom: '0.3rem' }}>Often Confused With</span>
                          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                            {lesson.connections.oftenConfusedWith.map(c => (
                              <span key={c} style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem', background: 'rgba(255,75,75,0.04)', border: '1px solid rgba(255,75,75,0.15)', borderRadius: '6px', color: ERROR }}>{c}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.section>

                {/* ────────────────────────────────────────────────────────
                    EXAM FOCUS ARCHITECTURE
                ──────────────────────────────────────────────────────── */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionReveal}
                  style={{ marginBottom: '6rem', maxWidth: '780px', margin: '0 auto 6rem' }}>
                  <SectionLabel icon={<BookOpenCheck size={13} />} text="Exam Focus Card" />
                  <div style={{ padding: '2rem 2.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.8rem' }}>
                      <h4 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 600 }}>Syllabus Weighting</h4>
                      <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0.3rem 0.7rem', background: 'rgba(255,209,102,0.06)', border: '1px solid rgba(255,209,102,0.15)', borderRadius: '100px', color: GOLD, fontWeight: 700 }}>
                        Weight: {lesson.examFocus.importance}
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: isFocusMode ? '1fr' : '1fr 1.2fr', gap: '2rem', alignItems: 'start' }}>
                      {/* Left: previously asked */}
                      <div>
                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: TEXT_TERTIARY, display: 'block', marginBottom: '0.8rem' }}>Previously Asked In</span>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {lesson.examFocus.previouslyAsked.map((e, idx) => (
                            <span key={idx} style={{ fontSize: '0.85rem', color: TEXT_SECONDARY, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                              <Check size={12} color={ACCENT} /> {e}
                            </span>
                          ))}
                        </div>
                      </div>
                      {/* Right: typical questions */}
                      <div>
                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: TEXT_TERTIARY, display: 'block', marginBottom: '0.8rem' }}>Common Exam Prompts</span>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                          {lesson.examFocus.commonExamQuestions.map((q, idx) => (
                            <p key={idx} style={{ margin: 0, fontSize: '0.9rem', color: TEXT_SECONDARY, lineHeight: 1.5, fontStyle: 'italic', fontWeight: 300 }}>
                              "{q}"
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.section>

                {/* ────────────────────────────────────────────────────────
                    REVISION PANEL (Mnemonic + Pitfalls)
                ──────────────────────────────────────────────────────── */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionReveal}
                  style={{ marginBottom: '6rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: isFocusMode ? '1fr' : '1.1fr 1fr', gap: '3rem', alignItems: 'start' }}>
                    {/* Left: dynamic mnemonic */}
                    <div style={{ padding: '2.2rem 2.5rem', background: 'rgba(255,209,102,0.02)', border: '1px solid rgba(255,209,102,0.1)', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ position: 'absolute', top: 0, right: 0, width: '40px', height: '40px', background: 'linear-gradient(135deg, transparent 50%, rgba(255,209,102,0.06) 50%)', borderRadius: '0 20px 0 0' }} />
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                        <Sparkles size={18} color={GOLD} />
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: GOLD, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Mnemonic recall</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.85)', fontWeight: 300 }}>
                        {lesson.revision.mnemonic}
                      </p>
                    </div>
                    {/* Right: pitfalls list */}
                    <div>
                      <SectionLabel icon={<AlertCircle size={13} />} text="Common Pitfalls" />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        {lesson.revision.mistakes.map((m, idx) => (
                          <div key={idx} style={{ padding: '1rem 1.2rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '12px', fontSize: '0.9rem', color: TEXT_SECONDARY, lineHeight: 1.5, fontWeight: 300 }}>
                            {m}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.section>

                {/* CLINICAL CHALLENGE */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionReveal}
                  style={{ marginBottom: '6rem', maxWidth: '760px', margin: '0 auto 6rem' }}>
                  <SectionLabel icon={<Stethoscope size={13} />} text="Clinical Challenge" />
                  <div style={{ padding: '2.5rem', background: 'rgba(255,255,255,0.01)', border: `1px solid ${BORDER}`, borderRadius: '24px', boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>
                    <h4 style={{ margin: '0 0 2rem', fontSize: '1.1rem', fontWeight: 500, lineHeight: 1.7, color: TEXT_PRIMARY }}>
                      {lesson.assessment.scenario}
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                      {lesson.assessment.options.map((opt, i) => {
                        const selected = challengeAnswer === opt;
                        const correct = lesson.assessment.correctAnswer;
                        let bg = SURFACE, bdr = BORDER, clr = TEXT_SECONDARY;
                        if (isChallengeSubmitted) {
                          if (opt === correct) { bg = ACCENT_DIM; bdr = ACCENT; clr = TEXT_PRIMARY; }
                          else if (selected) { bg = 'rgba(255,75,75,0.06)'; bdr = ERROR; clr = ERROR; }
                          else { clr = TEXT_MUTED; }
                        }
                        return (
                          <button key={i} disabled={isChallengeSubmitted}
                            onClick={() => handleChallenge(opt)}
                            style={{ padding: '1rem 1.2rem', borderRadius: '12px', border: `1px solid ${bdr}`, background: bg, color: clr, textAlign: 'left', fontSize: '0.95rem', cursor: isChallengeSubmitted ? 'default' : 'pointer', transition: 'all 0.25s', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                            onMouseEnter={e => { if (!isChallengeSubmitted) { e.currentTarget.style.borderColor = BORDER_HOVER; } }}
                            onMouseLeave={e => { if (!isChallengeSubmitted) { e.currentTarget.style.borderColor = BORDER; } }}>
                            <span>{opt}</span>
                            {isChallengeSubmitted && opt === correct && <CheckCircle2 size={15} color={ACCENT} />}
                            {isChallengeSubmitted && selected && opt !== correct && <AlertCircle size={15} color={ERROR} />}
                          </button>
                        );
                      })}
                    </div>
                    <AnimatePresence>
                      {isChallengeSubmitted && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                          style={{ marginTop: '2rem', padding: '1.2rem 1.5rem', background: 'rgba(255,255,255,0.015)', borderLeft: `2px solid ${challengeAnswer === lesson.assessment.correctAnswer ? ACCENT : ERROR}`, borderRadius: '0 10px 10px 0', fontSize: '0.95rem', lineHeight: 1.7, color: TEXT_SECONDARY }}>
                          <strong style={{ color: TEXT_PRIMARY, display: 'block', marginBottom: '0.3rem' }}>
                            {challengeAnswer === lesson.assessment.correctAnswer ? '🎉 Correct! +30 XP' : '❌ Rationale:'}
                          </strong>
                          {lesson.assessment.explanation}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.section>

                {/* REWARD CARD SUMMARY + SPACED REPETITION SCHEDULER */}
                <AnimatePresence>
                  {showCompletion && (
                    <motion.section initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                      style={{ marginBottom: '6rem', maxWidth: '560px', margin: '0 auto 6rem', textAlign: 'center' }}>
                      <div style={{ padding: '3rem', background: 'rgba(0,210,255,0.02)', border: `1px solid rgba(0,210,255,0.12)`, borderRadius: '24px', boxShadow: `0 30px 60px rgba(0,0,0,0.5), 0 0 40px ${ACCENT_GLOW}` }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: ACCENT_DIM, border: `2px solid ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                          <CheckCircle size={28} color={ACCENT} strokeWidth={2.5} />
                        </div>
                        <h3 style={{ fontFamily: fonts.heading, fontSize: '2rem', fontWeight: 400, margin: '0 0 0.5rem' }}>Lesson Complete</h3>
                        <p style={{ color: TEXT_TERTIARY, margin: '0 0 1.5rem' }}>
                          You have mastered <strong style={{ color: TEXT_PRIMARY }}>{curriculum.title}</strong>.
                        </p>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem', background: 'rgba(255,209,102,0.06)', border: '1px solid rgba(255,209,102,0.15)', borderRadius: '100px', color: GOLD, fontSize: '0.9rem', fontWeight: 600, marginBottom: '2.5rem' }}>
                          <Zap size={14} fill={GOLD} strokeWidth={0} /> +25 Mastery XP
                        </div>

                        {/* Visual Key Takeaways Summary List */}
                        {lesson.keyTakeaways && lesson.keyTakeaways.length > 0 && (
                          <div style={{ borderTop: `1px solid ${BORDER}`, paddingTop: '2rem', textAlign: 'left', marginBottom: '2rem' }}>
                            <h4 style={{ margin: '0 0 1rem 0', fontSize: '0.85rem', fontWeight: 700, color: ACCENT, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                              Key Takeaways Checklist
                            </h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                              {lesson.keyTakeaways.map((takeaway, i) => (
                                <div key={i} style={{ display: 'flex', gap: '0.4rem', alignItems: 'flex-start', fontSize: '0.85rem', color: TEXT_SECONDARY, lineHeight: 1.4 }}>
                                  <CheckCircle2 size={13} color={ACCENT} style={{ marginTop: '2px', flexShrink: 0 }} />
                                  <span>{takeaway}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Visual Spaced Repetition scheduling card */}
                        <div style={{ borderTop: `1px solid ${BORDER}`, paddingTop: '2rem', textAlign: 'left' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: ACCENT, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                            <Calendar size={13} /> Spaced Repetition Scheduled
                          </div>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {["Tomorrow", "3 Days", "7 Days", "30 Days"].map((interval, i) => {
                              const active = scheduledInterval === interval;
                              return (
                                <button key={interval}
                                  onClick={() => {
                                    setScheduledInterval(interval);
                                    try { localStorage.setItem(`medicle_review_interval_${lessonSlug}`, interval); } catch(e) {}
                                  }}
                                  style={{
                                    flex: 1, padding: '0.65rem 0.5rem', background: active ? ACCENT_DIM : SURFACE,
                                    border: `1px solid ${active ? ACCENT : BORDER}`, borderRadius: '10px',
                                    color: active ? TEXT_PRIMARY : TEXT_TERTIARY, fontSize: '0.8rem', cursor: 'pointer',
                                    transition: 'all 0.3s', textAlign: 'center'
                                  }}>
                                  {interval}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Clinical Journey next unlock block */}
                        {next && (
                          <div style={{ marginTop: '2.5rem', padding: '1.2rem 1.5rem', background: 'rgba(255,255,255,0.015)', border: `1px solid ${BORDER}`, borderRadius: '14px', textAlign: 'left' }}>
                            <span style={{ fontSize: '0.7rem', color: ACCENT, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.4rem' }}>
                              🔓 Next Syllabus Step Unlocked
                            </span>
                            <div style={{ fontSize: '1.05rem', fontWeight: 500, color: TEXT_PRIMARY, marginBottom: '0.8rem' }}>
                              {next.title}
                            </div>
                            <button onClick={() => router.push(`/terminologies/${categorySlug}/${next.slug}`)}
                              style={{ padding: '0.5rem 1rem', background: ACCENT, border: 'none', borderRadius: '8px', color: '#000', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', transition: 'opacity 0.2s' }}
                              onMouseEnter={e => e.currentTarget.style.opacity = 0.85}
                              onMouseLeave={e => e.currentTarget.style.opacity = 1}>
                              Jump to Lesson
                            </button>
                          </div>
                        )}

                      </div>
                    </motion.section>
                  )}
                </AnimatePresence>

                {/* FOOTER PATH TRAVERSAL */}
                {!isFocusMode && (
                  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionReveal}
                    style={{ marginBottom: '6rem', borderTop: `1px solid ${BORDER}`, paddingTop: '4rem' }}>
                    <SectionLabel icon={<GraduationCap size={13} />} text="Continue Pathway" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[700px]">
                      {previous && (
                        <div onClick={() => router.push(`/terminologies/${categorySlug}/${previous.slug}`)}
                          style={{ padding: '1.5rem', background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: '16px', cursor: 'pointer', transition: 'all 0.3s' }}>
                          <span style={{ fontSize: '0.7rem', color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            <ArrowLeft size={11} /> Previous
                          </span>
                          <div style={{ fontSize: '1.1rem', fontWeight: 500, marginTop: '0.5rem' }}>{previous.title}</div>
                        </div>
                      )}
                      {next && (
                        <div onClick={() => router.push(`/terminologies/${categorySlug}/${next.slug}`)}
                          style={{ padding: '1.5rem', background: 'rgba(0,210,255,0.01)', border: `1px solid rgba(0,210,255,0.06)`, borderRadius: '16px', cursor: 'pointer', transition: 'all 0.3s', textAlign: 'right' }}>
                          <span style={{ fontSize: '0.7rem', color: ACCENT, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.35rem', justifyContent: 'flex-end' }}>
                            Next <ArrowRight size={11} />
                          </span>
                          <div style={{ fontSize: '1.1rem', fontWeight: 500, marginTop: '0.5rem' }}>{next.title}</div>
                        </div>
                      )}
                    </div>
                  </motion.section>
                )}

                {/* Scientific References */}
                {!isFocusMode && lesson.references && lesson.references.length > 0 && (
                  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionReveal}
                    style={{ borderTop: `1px solid ${BORDER}`, paddingTop: '3rem', opacity: 0.6 }}>
                    <SectionLabel icon={<BookOpen size={13} />} text="References" />
                    <ul style={{ padding: '0 0 0 1.2rem', margin: 0 }}>
                      {lesson.references.map((r, i) => (
                        <li key={i} style={{ fontSize: '0.85rem', color: TEXT_MUTED, lineHeight: 1.6, marginBottom: '0.5rem' }}>{r}</li>
                      ))}
                    </ul>
                  </motion.section>
                )}

              </div>
            </div>

            {/* Premium Quality Verification developer seal bar */}
            {!isFocusMode && (
              <footer style={{ borderTop: `1px solid ${BORDER}`, padding: '1.5rem 2rem', background: 'rgba(3,4,6,0.95)', position: 'relative', zIndex: 10 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: TEXT_MUTED, flexWrap: 'wrap', gap: '0.8rem' }}>
                  <div>
                    <span>Schema Version: {lesson.version}</span>
                    <span style={{ margin: '0 0.8rem', color: BORDER }}>|</span>
                    <span>Last Audited: {curriculum.lastReviewed || '2026-07-09'} by <strong>{lesson.reviewer}</strong></span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: lesson.reviewed ? '#00e676' : TEXT_MUTED }}>
                      <ShieldCheck size={12} /> Medically Verified
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: lesson.evidenceLevel === 'high' ? '#00e676' : TEXT_MUTED }}>
                      <ShieldCheck size={12} /> Evidence Level: {lesson.evidenceLevel.toUpperCase()}
                    </span>
                  </div>
                </div>
              </footer>
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// ============================================================================
// DYNAMIC SECTION INLINE CONFIDENCE FEEDBACK CARD
// ============================================================================
function ConfidenceFeedback({ termSlug, index }) {
  const [rated, setRated] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`medicle_confidence_${termSlug}_${index}`);
      if (stored) setRated(stored);
    } catch(e) {}
  }, [termSlug, index]);

  const recordRating = (emoji) => {
    setRated(emoji);
    try {
      localStorage.setItem(`medicle_confidence_${termSlug}_${index}`, emoji);
    } catch(e) {}
  };

  const ratings = [
    { emoji: "😵", text: "Struggling" },
    { emoji: "😕", text: "Unsure" },
    { emoji: "🙂", text: "Good" },
    { emoji: "😄", text: "Clear" }
  ];

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0.75rem 1.2rem', border: `1px solid ${BORDER}`, background: 'rgba(255,255,255,0.01)',
      borderRadius: '12px', marginTop: '1.8rem', flexWrap: 'wrap', gap: '0.6rem'
    }}>
      <span style={{ fontSize: '0.8rem', color: TEXT_TERTIARY }}>
        How well do you understand this section?
      </span>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {ratings.map(item => {
          const selected = rated === item.emoji;
          return (
            <button key={item.emoji}
              onClick={() => recordRating(item.emoji)}
              style={{
                background: selected ? 'rgba(255,255,255,0.04)' : 'transparent',
                border: `1px solid ${selected ? 'rgba(255,255,255,0.1)' : 'transparent'}`,
                borderRadius: '8px', width: '32px', height: '32px', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem', cursor: 'pointer',
                transition: 'all 0.2s', filter: rated && !selected ? 'grayscale(0.7) opacity(0.5)' : 'none'
              }}
              title={item.text}>
              {item.emoji}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// TYMPANOMETRY / WAVEFORM WIDGETS
// ============================================================================
function TermIllustration({ type }) {
  const baseStyle = {
    width: '100%', maxWidth: '340px', aspectRatio: '4/3',
    background: '#080a10', border: `1px solid ${BORDER}`, borderRadius: '16px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden', position: 'relative', margin: '0 auto'
  };

  return (
    <div style={baseStyle}>
      <svg viewBox="0 0 300 150" style={{ width: '85%', height: '70%' }}>
        <motion.path
          d="M 0,75 C 30,25 60,125 90,75 C 120,25 150,125 180,75 C 210,25 240,125 270,75 C 285,50 300,75 300,75"
          fill="none" stroke={ACCENT} strokeWidth="2" opacity="0.6"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: 'loop' }}
        />
        <line x1="0" y1="75" x2="300" y2="75" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
      </svg>
      <div style={{ position: 'absolute', bottom: '12px', right: '16px', fontSize: '0.65rem', color: TEXT_MUTED }}>Auditory Wave Propagation</div>
    </div>
  );
}

// ============================================================================
// GLASSMORPHIC PLAYGROUND CONTAINER
// ============================================================================
function GlassmorphicPlayground({ type, title }) {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height
    });
  }, []);

  const glassStyle = {
    position: 'relative', padding: '2.5rem', borderRadius: '24px', overflow: 'hidden',
    background: 'rgba(8, 12, 22, 0.75)', backdropFilter: 'blur(40px)',
    border: `1px solid ${isHovering ? 'rgba(0,210,255,0.15)' : BORDER}`,
    boxShadow: isHovering 
      ? `0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 40px ${ACCENT_GLOW}` 
      : '0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)',
    transition: 'all 0.4s ease',
    transform: isHovering ? `perspective(1000px) rotateX(${(mousePos.y - 0.5) * -3}deg) rotateY(${(mousePos.x - 0.5) * 3}deg)` : 'none',
  };

  return (
    <div ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => { setIsHovering(false); setMousePos({ x: 0.5, y: 0.5 }); }}
      style={glassStyle}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none',
        background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(0,210,255,0.04) 0%, transparent 60%)`,
        opacity: isHovering ? 1 : 0, transition: 'opacity 0.3s'
      }} />

      <PlaygroundContent type={type} title={title} />
    </div>
  );
}

// ============================================================================
// PLAYGROUND DISPATCHER CONTENT
// ============================================================================
function PlaygroundContent({ type, title }) {
  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);
  const gainRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => { return () => { try { oscRef.current?.stop(); } catch(e) {} }; }, []);

  // 1. WAVEFORM (FREQUENCY)
  if (type === 'waveform') {
    const [hz, setHz] = useState(400);
    const wavePath = useMemo(() => {
      const cycles = hz / 100;
      let d = 'M 0,80';
      for (let x = 1; x <= 400; x++) {
        const y = 80 + Math.sin((x / 400) * Math.PI * 2 * cycles) * 30;
        d += ` L ${x},${y}`;
      }
      return d;
    }, [hz]);

    useEffect(() => {
      if (isPlaying && oscRef.current && audioCtxRef.current) {
        oscRef.current.frequency.setValueAtTime(hz, audioCtxRef.current.currentTime);
      }
    }, [hz, isPlaying]);

    const toggleAudio = () => {
      try {
        if (isPlaying) { oscRef.current?.stop(); oscRef.current = null; setIsPlaying(false); return; }
        const isMuted = typeof window !== 'undefined' && window.medicleMuted;
        const globalVol = typeof window !== 'undefined' && typeof window.medicleVolume === 'number' ? window.medicleVolume : 0.5;
        const activeVolume = isMuted ? 0 : globalVol;
        if (activeVolume === 0) return;

        if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator(); const gain = ctx.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(hz, ctx.currentTime);
        gain.gain.setValueAtTime(0.06 * activeVolume, ctx.currentTime);
        osc.connect(gain); gain.connect(ctx.destination); osc.start();
        oscRef.current = osc; gainRef.current = gain; setIsPlaying(true);
      } catch(e) { console.error(e); }
    };

    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem', fontSize: '0.85rem' }}>
          <span style={{ color: TEXT_TERTIARY }}>Frequency Rate</span>
          <span style={{ color: ACCENT, fontWeight: 600, fontFamily: 'monospace' }}>{hz} Hz</span>
        </div>
        <div style={{ height: '160px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', position: 'relative', overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <svg width="100%" height="100%" viewBox="0 0 400 160" preserveAspectRatio="none">
            <line x1="0" y1="80" x2="400" y2="80" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <path d={wavePath} fill="none" stroke={ACCENT} strokeWidth="2.5" />
          </svg>
        </div>
        <input type="range" min="100" max="1200" value={hz} onChange={e => setHz(+e.target.value)}
          style={{ width: '100%', accentColor: ACCENT, cursor: 'pointer' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: TEXT_MUTED, margin: '0.5rem 0 1.2rem' }}>
          <span>Low Pitch (100 Hz)</span><span>High Pitch (1200 Hz)</span>
        </div>
        <button onClick={toggleAudio}
          style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', background: isPlaying ? ACCENT_DIM : 'rgba(255,255,255,0.03)', border: `1px solid ${isPlaying ? ACCENT : BORDER}`, color: isPlaying ? TEXT_PRIMARY : TEXT_TERTIARY, cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'all 0.3s' }}>
          {isPlaying ? <><Pause size={14} /> Stop Tone</> : <><Volume2 size={14} /> Play Tone</>}
        </button>
      </>
    );
  }

  // 2. AMPLITUDE
  if (type === 'amplitude') {
    const [db, setDb] = useState(40);
    const wavePath = useMemo(() => {
      const height = (db / 100) * 60;
      let d = 'M 0,80';
      for (let x = 1; x <= 400; x++) {
        const y = 80 + Math.sin((x / 400) * Math.PI * 8) * height;
        d += ` L ${x},${y}`;
      }
      return d;
    }, [db]);

    useEffect(() => {
      if (isPlaying && gainRef.current && audioCtxRef.current) {
        const isMuted = typeof window !== 'undefined' && window.medicleMuted;
        const globalVol = typeof window !== 'undefined' && typeof window.medicleVolume === 'number' ? window.medicleVolume : 0.5;
        const activeVolume = isMuted ? 0 : globalVol;
        gainRef.current.gain.setValueAtTime(((db / 100) * 0.25 + 0.01) * activeVolume, audioCtxRef.current.currentTime);
      }
    }, [db, isPlaying]);

    const toggleAudio = () => {
      try {
        if (isPlaying) { oscRef.current?.stop(); oscRef.current = null; setIsPlaying(false); return; }
        const isMuted = typeof window !== 'undefined' && window.medicleMuted;
        const globalVol = typeof window !== 'undefined' && typeof window.medicleVolume === 'number' ? window.medicleVolume : 0.5;
        const activeVolume = isMuted ? 0 : globalVol;
        if (activeVolume === 0) return;

        if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator(); const gain = ctx.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(440, ctx.currentTime);
        gain.gain.setValueAtTime(((db / 100) * 0.25 + 0.01) * activeVolume, ctx.currentTime);
        osc.connect(gain); gain.connect(ctx.destination); osc.start();
        oscRef.current = osc; gainRef.current = gain; setIsPlaying(true);
      } catch(e) { console.error(e); }
    };

    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem', fontSize: '0.85rem' }}>
          <span style={{ color: TEXT_TERTIARY }}>Sound Pressure Level</span>
          <span style={{ color: ACCENT, fontWeight: 600, fontFamily: 'monospace' }}>{db} dB HL</span>
        </div>
        <div style={{ height: '160px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', position: 'relative', overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <svg width="100%" height="100%" viewBox="0 0 400 160" preserveAspectRatio="none">
            <line x1="0" y1="80" x2="400" y2="80" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <path d={wavePath} fill="none" stroke={ACCENT} strokeWidth="2.5" />
          </svg>
        </div>
        <input type="range" min="5" max="100" value={db} onChange={e => setDb(+e.target.value)}
          style={{ width: '100%', accentColor: ACCENT, cursor: 'pointer' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: TEXT_MUTED, margin: '0.5rem 0 1.2rem' }}>
          <span>Quiet (5 dB)</span><span>Loud (100 dB)</span>
        </div>
        <button onClick={toggleAudio}
          style={{ width: '100%', padding: '0.8rem', borderRadius: '10px', background: isPlaying ? ACCENT_DIM : 'rgba(255,255,255,0.03)', border: `1px solid ${isPlaying ? ACCENT : BORDER}`, color: isPlaying ? TEXT_PRIMARY : TEXT_TERTIARY, cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'all 0.3s' }}>
          {isPlaying ? <><Pause size={14} /> Stop Tone</> : <><Volume2 size={14} /> Play Tone</>}
        </button>
      </>
    );
  }

  // 3. TYMPANOMETRY PRESSURE PLOTTER
  if (type === 'tympanometry') {
    const [pressure, setPressure] = useState(0);
    const curvePath = useMemo(() => {
      if (pressure < -250) return 'M 40,120 Q 200,115 360,120';
      let peakX = 200 + (pressure * 0.4);
      let peakY = pressure > 80 ? 25 : pressure < -100 ? 65 : pressure < -40 ? 75 : 45;
      return `M 40,120 Q ${peakX},${peakY} 360,120`;
    }, [pressure]);

    const tympType = useMemo(() => {
      if (pressure < -250) return { code: 'Type B', color: ERROR, name: 'Fluid / Perforation', desc: 'Flat line compliance indicating fluid or perforation.' };
      if (pressure < -100) return { code: 'Type C', color: GOLD, name: 'Negative Pressure', desc: 'Peak shifted negatively indicating early Eustachian Tube dysfunction.' };
      if (pressure > 80) return { code: 'Type Ad', color: ACCENT, name: 'Hyper-mobile', desc: 'Flaccid tympanic membrane or disarticulation.' };
      if (pressure < -40) return { code: 'Type As', color: '#ff9f1c', name: 'Stiffened', desc: 'Shallow compliance curve suggesting otosclerosis.' };
      return { code: 'Type A', color: '#fff', name: 'Normal Compliance', desc: 'Normal eardrum movement and middle-ear pressure.' };
    }, [pressure]);

    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem', fontSize: '0.85rem' }}>
          <span style={{ color: TEXT_TERTIARY }}>Pressure Sweep</span>
          <span style={{ color: tympType.color, fontWeight: 600, fontFamily: 'monospace' }}>{pressure} daPa</span>
        </div>
        <div style={{ height: '160px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', position: 'relative', overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <svg width="100%" height="100%" viewBox="0 0 400 140" preserveAspectRatio="none">
            <line x1="200" y1="0" x2="200" y2="140" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 3" />
            <path d={curvePath} fill="none" stroke={tympType.color} strokeWidth="3" />
          </svg>
        </div>
        <input type="range" min="-350" max="150" value={pressure} onChange={e => setPressure(+e.target.value)}
          style={{ width: '100%', accentColor: tympType.color, cursor: 'pointer' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: TEXT_MUTED, margin: '0.5rem 0 1.2rem' }}>
          <span>Negative pressure</span><span>Positive pressure</span>
        </div>
        <div style={{ padding: '1rem 1.2rem', background: 'rgba(255,255,255,0.01)', borderLeft: `3px solid ${tympType.color}`, borderRadius: '0 10px 10px 0' }}>
          <div style={{ fontWeight: 600, fontSize: '0.9rem', color: TEXT_PRIMARY, marginBottom: '0.3rem' }}>{tympType.code}: {tympType.name}</div>
          <p style={{ margin: 0, fontSize: '0.8rem', color: TEXT_TERTIARY, lineHeight: 1.5 }}>{tympType.desc}</p>
        </div>
      </>
    );
  }

  // DEFAULT FALLBACK
  return (
    <div style={{ padding: '2.5rem', textAlign: 'center' }}>
      <Brain size={24} color={ACCENT} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
      <div style={{ fontSize: '0.85rem', color: TEXT_MUTED }}>Interactive playground element</div>
    </div>
  );
}

// ============================================================================
// REAL LIFE AUDIO DECK
// ============================================================================
function RealLifeAudioDeck({ examples }) {
  const [playing, setPlaying] = useState(null);
  const ctxRef = useRef(null);
  const oscRef = useRef(null);

  const startTone = (hz, name) => {
    try {
      stopTone();
      const isMuted = typeof window !== 'undefined' && window.medicleMuted;
      const globalVol = typeof window !== 'undefined' && typeof window.medicleVolume === 'number' ? window.medicleVolume : 0.5;
      const activeVolume = isMuted ? 0 : globalVol;
      if (activeVolume === 0) return;

      if (!ctxRef.current) ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = ctxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(hz, ctx.currentTime);
      gain.gain.setValueAtTime(0.07 * activeVolume, ctx.currentTime);
      osc.connect(gain); gain.connect(ctx.destination); osc.start();
      oscRef.current = osc; setPlaying(name);
      setTimeout(() => { if (oscRef.current === osc) stopTone(); }, 2000);
    } catch(e) { console.error(e); }
  };

  const stopTone = () => {
    try { oscRef.current?.stop(); oscRef.current?.disconnect(); } catch(e) {}
    oscRef.current = null; setPlaying(null);
  };

  useEffect(() => { return () => { try { oscRef.current?.stop(); } catch(e) {} }; }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {examples.map((item, i) => {
        const active = playing === item.name;
        return (
          <div key={i}
            style={{ padding: '1rem 1.2rem', background: SURFACE, border: `1px solid ${active ? ACCENT : BORDER}`, borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{item.name}</div>
              <div style={{ fontSize: '0.7rem', color: ACCENT, fontWeight: 600, marginTop: '0.15rem', fontFamily: 'monospace' }}>
                {item.hz ? `${item.hz} Hz` : `${item.db} dB`}
              </div>
            </div>
            <button
              onClick={() => active ? stopTone() : startTone(item.hz || 440, item.name)}
              style={{ width: '36px', height: '36px', borderRadius: '50%', background: active ? ACCENT_DIM : 'rgba(255,255,255,0.03)', border: `1px solid ${active ? ACCENT : BORDER}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {active ? <Pause size={13} color={ACCENT} /> : <Play size={13} color="#fff" fill="#fff" />}
            </button>
          </div>
        );
      })}
    </div>
  );
}
