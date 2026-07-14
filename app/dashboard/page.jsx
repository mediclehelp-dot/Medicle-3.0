'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Brain,
  Stethoscope,
  Library,
  Bookmark,
  ArrowRight,
  ChevronRight,
  Zap,
  BarChart2,
  Clock,
  Star,
  Award,
  Target,
  Volume2,
  Activity,
  Headphones,
  Waves,
  CheckCircle,
  PlayCircle,
  TrendingUp,
  LayoutDashboard,
  FlaskConical,
  XCircle
} from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import { supabase } from "@/lib/supabase/client";
import { useAuth } from '@/app/hooks/useAuth';

/* ─────────────────────────────────────────────
   Helper: Inline Skeleton
───────────────────────────────────────────── */
const Skeleton = ({ width = '100%', height = '1em', borderRadius = '4px' }) => (
  <div style={{
    width,
    height,
    borderRadius,
    background: 'rgba(255,255,255,0.08)',
    animation: 'ambientPulse 1.5s ease-in-out infinite'
  }} />
);

/* ─────────────────────────────────────────────
   Dashboard
───────────────────────────────────────────── */
const Dashboard = () => {
  const particlesRef = useRef(null);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [hoveredTile, setHoveredTile] = useState(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  // ── Backend State ────────────────────────────────────────────────────────
  const { user, loading: authLoading } = useAuth();
  const [loadingData, setLoadingData] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    profile: null,
    stats: null,
    module: null,
    analytics: null,
    bookmarks: [],
    achievements: [],
    insight: null,
    challenge: null,
  });

  // ── Mount Animation ──
  useEffect(() => {
    requestAnimationFrame(() => setPageLoaded(true));
  }, []);

  // ── Fetch Dashboard Data ──
  useEffect(() => {
    if (authLoading) return;
    if (!user) return;

    async function fetchDashboardData() {
      try {
        setLoadingData(true);
        
        const [
          { data: profile },
          { data: stats },
          { data: module },
          { data: analytics },
          { data: bookmarks },
          { data: achievements },
          { data: insight },
          { data: challenge }
        ] = await Promise.all([
          supabase.from('profiles').select('full_name, username, semester').eq('id', user.id).single(),
          supabase.from('user_stats').select('*').eq('user_id', user.id).single(),
          supabase.from('current_module').select('*').eq('user_id', user.id).single(), // Returns null if no active module
          supabase.from('weekly_analytics').select('*').eq('user_id', user.id).single(),
          supabase.from('bookmarks').select('*').eq('user_id', user.id).limit(4),
          supabase.from('achievements').select('badge_id').eq('user_id', user.id),
          supabase.from('daily_insights').select('*').order('created_at', { ascending: false }).limit(1).single(),
          supabase.from('daily_challenges').select('*').order('created_at', { ascending: false }).limit(1).single()
        ]);

        setDashboardData({
          profile: profile || null,
          stats: stats || { streak: 0, concepts_learned: 0, cases_solved: 0, flashcards_reviewed: 0 },
          module: module || null, // Deliberately null to trigger empty state if not found
          analytics: analytics || { 
            weekly_data: [0, 0, 0, 0, 0, 0, 0], 
            retention_rate: 0, 
            learning_time_hrs: 0, 
            trend: '+0%' 
          },
          bookmarks: bookmarks || [],
          achievements: achievements || [],
          insight: insight || { 
            title: 'The Hidden Asymmetry', 
            subtitle: 'in Sensorineural Loss', 
            description: 'Asymmetric SNHL warrants workup for retrocochlear pathology. Knowing when to move beyond PTA remains a cornerstone of clinical audiology.', 
            read_time_min: 5, 
            category: 'Audiology' 
          },
          challenge: challenge || { 
            question: 'No daily challenge available right now. Check back later!', 
            options: [], 
            correct_answer: null,
            explanation: ''
          }
        });
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setLoadingData(false);
      }
    }

    fetchDashboardData();
  }, [user, authLoading]);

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

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.1,
      o: Math.random() * 0.35 + 0.05,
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

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
    animate: pageLoaded ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 28, filter: 'blur(8px)' },
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay },
  });

  /* ── Dynamic Greetings & Personalization ── */
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Good Morning';
    if (hour >= 12 && hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };
  const greeting = getGreeting();

  const getDisplayName = () => {
    const p = dashboardData.profile;
    if (!p) return 'Clinician';
    if (p.full_name && p.full_name.trim().length > 0) return p.full_name;
    if (p.username && p.username.trim().length > 0) return p.username;
    return 'Clinician';
  };
  const displayName = getDisplayName();

  const statsConfig = [
    { icon: '🔥', label: 'Day Streak', value: dashboardData.stats?.streak, unit: 'days' },
    { icon: '📚', label: 'Concepts Learned', value: dashboardData.stats?.concepts_learned, unit: 'total' },
    { icon: '🩺', label: 'Clinical Cases', value: dashboardData.stats?.cases_solved, unit: 'solved' },
    { icon: '🧠', label: 'Flashcards Reviewed', value: dashboardData.stats?.flashcards_reviewed, unit: 'cards' },
  ];

  const quickTilesConfig = [
    { Icon: BookOpen, label: 'Terminologies', meta: `${dashboardData.stats?.concepts_learned || 0} concepts`, sub: 'Recently updated', color: '#00d2ff', glow: 'rgba(0,210,255,0.15)', tall: true },
    { Icon: Brain, label: 'Flashcards', meta: `${dashboardData.stats?.flashcards_reviewed || 0} reviewed`, sub: `${dashboardData.analytics?.retention_rate || 0}% retention`, color: '#4F7BFF', glow: 'rgba(79,123,255,0.15)' },
    { Icon: Stethoscope, label: 'Clinical Cases', meta: `${dashboardData.stats?.cases_solved || 0} completed`, sub: 'Intermediate tier', color: '#67A6FF', glow: 'rgba(103,166,255,0.15)' },
    { Icon: Bookmark, label: 'Bookmarks', meta: `${dashboardData.bookmarks?.length || 0} saved`, sub: 'Quick access', color: '#8BCBFF', glow: 'rgba(139,203,255,0.15)' },
    { Icon: LayoutDashboard, label: 'Progress', meta: dashboardData.profile?.semester || 'Semester IV', sub: 'On track', color: '#00d2ff', glow: 'rgba(0,210,255,0.15)', tall: true },
  ];

  const baseAchievements = [
    { id: 'first_case', icon: '🏅', title: 'First Clinical Case', desc: 'Completed your first case study' },
    { id: '7_streak', icon: '⚡', title: '7-Day Streak', desc: 'Studied 7 consecutive days' },
    { id: 'scholar', icon: '🎯', title: 'Audiology Scholar', desc: 'Mastered 100 audiology concepts' },
    { id: 'flash_master', icon: '🧠', title: 'Flashcard Master', desc: 'Reviewed 500 flashcards' },
  ];

  const mergedAchievements = baseAchievements.map(ach => ({
    ...ach,
    earned: dashboardData.achievements.some(ea => ea.badge_id === ach.id)
  }));
  const earnedCount = mergedAchievements.filter(a => a.earned).length;

  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const retentionCircumference = 238.76; 
  const retentionOffset = retentionCircumference - ((dashboardData.analytics?.retention_rate || 0) / 100) * retentionCircumference;

  const noModule = !dashboardData.module || dashboardData.module.status === 'Not Started';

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

        *, *::before, *::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; background-color: #050608; }

        @keyframes gradientDrift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes ambientPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%       { opacity: 0.55; transform: scale(1.06); }
        }
        @keyframes waveScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes spiralSpin {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes progressFill {
          from { width: 0%; }
          to   { width: var(--target-width); }
        }
        @keyframes lineGlow {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 0.9; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes floatSubtle {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-2px); }
        }
        @keyframes slowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ringExpand {
          0%   { transform: scale(0.85); opacity: 0; }
          15%  { opacity: 0.5; }
          100% { transform: scale(1.35); opacity: 0; }
        }
        @keyframes scanSweep {
          0%   { transform: translateY(-110%); opacity: 0; }
          10%  { opacity: 0.55; }
          90%  { opacity: 0.55; }
          100% { transform: translateY(110%); opacity: 0; }
        }
        @keyframes shimmerBorder {
          0%   { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes ringRotate {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes badgeGlow {
          0%, 100% { box-shadow: 0 0 0 rgba(0,210,255,0); }
          50%       { box-shadow: 0 0 22px rgba(0,210,255,0.35); }
        }

        h1, h2, h3, h4 {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }
        h1 { font-size: clamp(3.4rem, 9vw, 6.6rem); color: #ffffff; letter-spacing: -0.03em; }
        h2 { font-size: clamp(1.7rem, 3.8vw, 2.6rem); color: #ffffff; }
        h3 { font-size: clamp(1.1rem, 2.5vw, 1.4rem); font-weight: 500; }
        h4 { font-size: 0.95rem; font-weight: 600; letter-spacing: 0.04em; color: rgba(255,255,255,0.5); text-transform: uppercase; font-family: 'Inter', sans-serif; }
        p { line-height: 1.8; font-weight: 400; letter-spacing: 0.01em; color: rgba(255,255,255,0.75); }

        .eyebrow {
          font-size: 0.72rem; font-weight: 600; letter-spacing: 0.2em;
          color: rgba(0,210,255,0.7); text-transform: uppercase;
          display: inline-flex; align-items: center; gap: 0.55rem;
        }
        .eyebrow::before {
          content: ''; width: 14px; height: 1px;
          background: linear-gradient(90deg, rgba(0,210,255,0.8), transparent);
        }

        .gradient-text {
          background: linear-gradient(120deg, #ffffff 0%, #e0f4fa 30%, #00d2ff 70%, #ffffff 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientDrift 8s linear infinite;
        }

        .glass {
          background: rgba(8, 14, 23, 0.55);
          backdrop-filter: blur(44px) saturate(140%);
          -webkit-backdrop-filter: blur(44px) saturate(140%);
          border: 1px solid rgba(0, 210, 255, 0.12);
          border-radius: 26px;
          box-shadow: 0 18px 50px rgba(0,0,0,0.7), inset 0 1px 1px rgba(255,255,255,0.06), inset 0 0 40px rgba(0,210,255,0.015);
          position: relative;
        }
        .glass-sm {
          background: rgba(8, 14, 23, 0.42);
          backdrop-filter: blur(26px) saturate(125%);
          -webkit-backdrop-filter: blur(26px) saturate(125%);
          border: 1px solid rgba(0, 210, 255, 0.09);
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.05);
        }
        .glass::before {
          content: '';
          position: absolute; inset: 0; border-radius: inherit; padding: 1px;
          background: linear-gradient(160deg, rgba(0,210,255,0.18), rgba(255,255,255,0.03) 35%, transparent 60%, rgba(79,123,255,0.1) 100%);
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }

        .scan-sweep {
          position: absolute; left: 0; right: 0; height: 40%;
          background: linear-gradient(180deg, transparent, rgba(0,210,255,0.08), transparent);
          animation: scanSweep 7s ease-in-out infinite;
          pointer-events: none;
        }

        .btn-primary {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.85rem 2rem; font-size: 0.9rem; font-weight: 600;
          letter-spacing: 0.02em; color: #ffffff;
          background: linear-gradient(135deg, rgba(0,210,255,0.2) 0%, rgba(8,20,35,0.6) 100%);
          border: 1px solid rgba(0,210,255,0.4); border-radius: 14px; cursor: pointer;
          backdrop-filter: blur(20px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
          transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s cubic-bezier(0.16,1,0.3,1), background 0.35s ease, border-color 0.35s ease;
          will-change: transform;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          background: linear-gradient(135deg, rgba(0,210,255,0.3) 0%, rgba(8,20,35,0.7) 100%);
          border-color: rgba(0,210,255,0.7);
          box-shadow: 0 0 30px rgba(0,210,255,0.35);
        }
        .btn-primary:active { transform: translateY(-0.5px); }

        .card-hover {
          transition: transform 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.5s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease;
          will-change: transform;
        }
        .card-hover:hover {
          transform: translateY(-6px);
          border-color: rgba(0,210,255,0.22) !important;
          box-shadow: 0 24px 60px rgba(0,0,0,0.75), 0 0 40px rgba(0,210,255,0.06), inset 0 1px 1px rgba(255,255,255,0.08) !important;
        }

        .quick-tile {
          transition: transform 0.45s cubic-bezier(0.16,1,0.3,1), box-shadow 0.45s ease, border-color 0.4s ease;
          will-change: transform;
          cursor: pointer;
        }
        .quick-tile:hover {
          transform: translateY(-8px) scale(1.02);
        }

        .bookmark-row {
          transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), background 0.3s ease, border-color 0.3s ease;
        }
        .bookmark-row:hover {
          transform: translateX(4px);
          background: rgba(0,210,255,0.05) !important;
          border-color: rgba(0,210,255,0.18) !important;
        }

        .diag-option {
          transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .diag-option:hover {
          transform: translateX(4px);
          background: rgba(0,210,255,0.07) !important;
          border-color: rgba(0,210,255,0.25) !important;
        }

        .medal-ring { animation: ringRotate 14s linear infinite; }
        .medal-earned { animation: badgeGlow 4.5s ease-in-out infinite; }
        .achievement-card { transition: transform 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.5s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease, opacity 0.4s ease; }
        .achievement-card:hover { transform: translateY(-4px); }

        .progress-bar-fill {
          height: 100%;
          border-radius: 100px;
          background: linear-gradient(90deg, rgba(0,210,255,0.7) 0%, rgba(79,123,255,0.9) 100%);
          box-shadow: 0 0 12px rgba(0,210,255,0.4);
          animation: progressFill 1.6s cubic-bezier(0.16,1,0.3,1) forwards;
          animation-delay: 0.8s;
          width: 0;
        }

        .waveform-scroll { animation: waveScroll 8s linear infinite; }

        .empty-state-card {
          border: 1px dashed rgba(255,255,255,0.1);
          border-radius: 16px;
          padding: 2.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.01);
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ── Floating Particles ── */}
      <canvas
        ref={particlesRef}
        style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.22 }}
      />

      {/* ── Blueprint Grid Layer ── */}
      <svg style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', width: '100%', height: '100%', opacity: 0.05 }}>
        <defs>
          <pattern id="dashboardBpGrid" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M 64 0 L 0 0 0 64" fill="none" stroke="rgba(0,210,255,0.6)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dashboardBpGrid)" />
      </svg>

      {/* ── Ambient Glow Orbs ── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: '60vw', height: '60vw', top: '-15vw', left: '-10vw', background: 'radial-gradient(circle, rgba(0,210,255,0.07) 0%, transparent 65%)', animation: 'ambientPulse 9s ease-in-out infinite', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', width: '50vw', height: '50vw', top: '30vh', right: '-15vw', background: 'radial-gradient(circle, rgba(79,123,255,0.06) 0%, transparent 65%)', animation: 'ambientPulse 13s ease-in-out infinite 3s', filter: 'blur(80px)' }} />
        <div style={{ position: 'absolute', width: '40vw', height: '40vw', bottom: '5vh', left: '20vw', background: 'radial-gradient(circle, rgba(0,210,255,0.05) 0%, transparent 65%)', animation: 'ambientPulse 11s ease-in-out infinite 6s', filter: 'blur(70px)' }} />
      </div>

      <Navbar />

      <main className="relative w-full max-w-[1340px] mx-auto z-10 flex flex-col gap-6">
        {/* ══════════════════════════════════════════════════════
            HERO  — 70vh
        ══════════════════════════════════════════════════════ */}
        <section 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[4.5rem] pt-[calc(8rem+env(safe-area-inset-top))] px-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))]"
        style={{
          position: 'relative', minHeight: '80dvh',
          alignItems: 'center', paddingBottom: 'clamp(5rem, 9vw, 7rem)', zIndex: 2,
        }}
      >

        {/* ── LEFT ── */}
        <div>
          <motion.div {...fadeUp(0.1)} style={{ marginBottom: '1rem' }}>
            <span className="eyebrow">Dashboard · {loadingData ? <Skeleton width="80px" /> : (dashboardData.profile?.semester || 'Semester')}</span>
          </motion.div>

          <motion.div {...fadeUp(0.2)}>
            <h2 style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400, fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)', marginBottom: '0.3rem', letterSpacing: '-0.01em' }}>
              {greeting},
            </h2>
            <h1 className="gradient-text" style={{ marginBottom: '1.4rem', lineHeight: 0.98 }}>
              {loadingData ? <Skeleton width="200px" height="1.1em" /> : `${displayName}.`}
            </h1>
            <p style={{ fontSize: 'clamp(1.05rem, 1.9vw, 1.35rem)', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: '460px', fontStyle: 'italic', fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
              Continue becoming the clinician<br />you're meant to be.
            </p>
          </motion.div>

          {/* Stat Cards */}
          <motion.div
            {...fadeUp(0.4)}
            className="grid grid-cols-2 gap-[1.15rem] mt-[3.4rem] w-full max-w-[480px]"
          >
            {statsConfig.map((s, i) => (
              <motion.div
                key={s.label}
                className="glass-sm card-hover"
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                animate={pageLoaded ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.5 + i * 0.1 }}
                style={{ padding: '1.1rem 1.25rem', animation: `float ${4 + i * 0.7}s ease-in-out infinite ${i * 0.4}s` }}
              >
                <div style={{ fontSize: '1.4rem', marginBottom: '0.35rem' }}>{s.icon}</div>
                <div style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, fontFamily: "'Cormorant Garamond', Georgia, serif",
                  background: 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', lineHeight: 1,
                }}>
                  {loadingData ? <Skeleton width="40px" height="1em" /> : s.value}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', marginTop: '0.2rem', letterSpacing: '0.04em' }}>
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT — Animated Audiogram Visual ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, filter: 'blur(12px)' }}
          animate={pageLoaded ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {/* Ambient Glows */}
          <div style={{ position: 'absolute', width: '120%', height: '120%', borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,210,255,0.08) 0%, transparent 65%)', filter: 'blur(30px)', animation: 'ambientPulse 7s ease-in-out infinite' }} />
          {[0, 1.6, 3.2].map((delay, i) => (
            <div key={i} style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', border: '1px solid rgba(0,210,255,0.3)', animation: `ringExpand 4.8s ease-out infinite ${delay}s`, pointerEvents: 'none' }} />
          ))}

          {/* Main Floating Disc Container */}
          <div style={{ 
            position: 'relative', width: 'clamp(280px, 85vw, 360px)', height: 'clamp(280px, 85vw, 360px)', borderRadius: '50%', 
            border: '1px solid rgba(0,210,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 60px rgba(0, 210, 255, 0.1), inset 0 0 20px rgba(0, 210, 255, 0.05)',
            animation: 'floatSubtle 6s ease-in-out infinite',
          }}>
            
            {/* Spinning Background Rings */}
            <div style={{ position: 'absolute', inset: 0, animation: 'slowSpin 100s linear infinite', borderRadius: '50%', pointerEvents: 'none' }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', overflow: 'hidden' }}>
                <div className="scan-sweep" />
              </div>
              <div style={{ position: 'absolute', inset: '20px', borderRadius: '50%', border: '1px dashed rgba(0,210,255,0.08)' }} />
              <div style={{ position: 'absolute', inset: '60px', borderRadius: '50%', border: '1px solid rgba(0,210,255,0.06)' }} />
              <div className="medal-ring" style={{ position: 'absolute', inset: 0 }}>
                <div style={{ position: 'absolute', top: '6px', left: '50%', width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(0,210,255,0.7)', boxShadow: '0 0 8px rgba(0,210,255,0.6)' }} />
                <div style={{ position: 'absolute', bottom: '6px', left: '50%', width: '3px', height: '3px', borderRadius: '50%', background: 'rgba(79,123,255,0.6)' }} />
              </div>
            </div>

            {/* Static Inner SVG to keep text readable */}
            <svg width="61%" height="61%" viewBox="0 0 220 220" fill="none" style={{ position: 'relative', zIndex: 1 }}>
              <path d="M110 30 C160 30, 195 65, 195 110 C195 155, 160 190, 110 190 C60 190, 25 155, 25 110 C25 65, 60 30, 110 30" stroke="url(#cochleaGrad)" strokeWidth="1.5" fill="none" opacity="0.7" />
              <path d="M110 50 C148 50, 175 77, 175 110 C175 143, 148 170, 110 170 C72 170, 45 143, 45 110 C45 77, 72 50, 110 50" stroke="rgba(0,210,255,0.4)" strokeWidth="1" fill="none" />
              <path d="M110 70 C136 70, 155 89, 155 110 C155 131, 136 150, 110 150 C84 150, 65 131, 65 110 C65 89, 84 70, 110 70" stroke="rgba(0,210,255,0.3)" strokeWidth="1" fill="none" />
              <path d="M110 88 C122 88, 132 98, 132 110 C132 122, 122 132, 110 132 C98 132, 88 122, 88 110 C88 98, 98 88, 110 88" stroke="rgba(79,123,255,0.5)" strokeWidth="1" fill="none" />
              <circle cx="110" cy="110" r="5" fill="rgba(0,210,255,0.6)" />
              <circle cx="110" cy="110" r="10" stroke="rgba(0,210,255,0.25)" strokeWidth="1" fill="none" />
              <line x1="25" y1="110" x2="195" y2="110" stroke="rgba(0,210,255,0.08)" strokeWidth="0.8" />
              <line x1="110" y1="25" x2="110" y2="195" stroke="rgba(0,210,255,0.08)" strokeWidth="0.8" />
              <circle cx="60" cy="80" r="3.5" fill="rgba(0,210,255,0.7)" />
              <circle cx="85" cy="72" r="3.5" fill="rgba(0,210,255,0.7)" />
              <circle cx="110" cy="68" r="3.5" fill="rgba(0,210,255,0.7)" />
              <circle cx="135" cy="75" r="3.5" fill="rgba(79,123,255,0.8)" />
              <circle cx="160" cy="90" r="3.5" fill="rgba(79,123,255,0.8)" />
              <polyline points="60,80 85,72 110,68 135,75 160,90" stroke="rgba(0,210,255,0.5)" strokeWidth="1.2" fill="none" />
              <path d="M55 155 Q65 145, 75 155 Q85 165, 95 155 Q105 145, 110 155 Q115 162, 120 155 Q130 145, 140 155 Q150 165, 160 155" stroke="rgba(0,210,255,0.35)" strokeWidth="1" fill="none" />
              <text x="38" y="100" fill="rgba(0,210,255,0.4)" fontSize="7" fontFamily="Inter, sans-serif">250</text>
              <text x="63" y="100" fill="rgba(0,210,255,0.4)" fontSize="7" fontFamily="Inter, sans-serif">500</text>
              <text x="90" y="100" fill="rgba(0,210,255,0.4)" fontSize="7" fontFamily="Inter, sans-serif">1k</text>
              <text x="118" y="100" fill="rgba(0,210,255,0.4)" fontSize="7" fontFamily="Inter, sans-serif">2k</text>
              <text x="147" y="100" fill="rgba(0,210,255,0.4)" fontSize="7" fontFamily="Inter, sans-serif">4k</text>
              <text x="20" y="82" fill="rgba(255,255,255,0.25)" fontSize="6" fontFamily="Inter, sans-serif">dB HL</text>
              <defs>
                <linearGradient id="cochleaGrad" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#4F7BFF" stopOpacity="0.4" />
                </linearGradient>
              </defs>
            </svg>

            {/* Badges kept outside rotating container */}
            <div className="glass-sm" style={{ position: 'absolute', bottom: '-10px', right: '20px', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.72rem', color: 'rgba(255,255,255,0.8)', animation: 'float 5s ease-in-out infinite' }}>
              <Headphones size={12} color="#00d2ff" />
              Audiogram · Bilateral
            </div>
            <div className="glass-sm" style={{ position: 'absolute', top: '-10px', left: '10px', padding: '0.4rem 0.85rem', fontSize: '0.68rem', color: 'rgba(0,210,255,0.7)', letterSpacing: '0.1em', animation: 'float 6s ease-in-out infinite 1s' }}>
              250 Hz — 8 kHz
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════
          MAIN LEARNING WORKSPACE
      ══════════════════════════════════════════════════════ */}
      <section 
        className="px-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))]"
        style={{ position: 'relative', zIndex: 2, paddingBottom: 'clamp(4.75rem, 9vw, 7rem)' }}
      >
        <motion.div {...fadeUp(0.1)}>
          <h4 style={{ marginBottom: '1.5rem' }}>Current Module</h4>
        </motion.div>

        <motion.div className="glass card-hover flex flex-col lg:grid lg:grid-cols-[1fr_420px]" {...fadeUp(0.2)} style={{ padding: 0, overflow: 'hidden', minHeight: '340px' }}>
          {noModule ? (
             /* EMPTY STATE (CASE A) */
             <>
               <div style={{ padding: 'clamp(2rem, 4vw, 3.5rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                 <h2 style={{ marginBottom: '0.75rem', fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}>
                   No module started yet
                 </h2>
                 <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', maxWidth: '420px', marginBottom: '2.5rem', lineHeight: 1.7 }}>
                   Start your learning journey by exploring Medicle's comprehensive library of audiology and speech-language pathology modules.
                 </p>
                 <div>
                   <Link href="/learn">
                     <button className="btn-primary" disabled={loadingData}>
                       <Library size={16} /> Explore Library
                     </button>
                   </Link>
                 </div>
               </div>
               
               <div style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, rgba(0,210,255,0.06) 0%, rgba(79,123,255,0.04) 100%)', borderLeft: '1px solid rgba(0,210,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 <svg width="420" height="340" viewBox="0 0 420 340" style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
                    <defs>
                      <pattern id="bpGridEmpty" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                        <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(0,210,255,0.4)" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="420" height="340" fill="url(#bpGridEmpty)" />
                 </svg>

                 {/* Premium Isometric Book Blueprint */}
                 <svg width="240" height="240" viewBox="0 0 240 240" fill="none" style={{ position: 'relative', zIndex: 1, opacity: 0.8 }}>
                    <path d="M120 40 L200 80 L120 120 L40 80 Z" stroke="url(#bookGrad)" strokeWidth="1.5" fill="rgba(0,210,255,0.05)" strokeLinejoin="round"/>
                    <path d="M40 80 L40 160 L120 200 L120 120" stroke="rgba(0,210,255,0.4)" strokeWidth="1.5" fill="rgba(0,210,255,0.02)" strokeLinejoin="round"/>
                    <path d="M200 80 L200 160 L120 200" stroke="rgba(79,123,255,0.4)" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                    
                    <path d="M55 95 L120 130 L185 95" stroke="rgba(0,210,255,0.2)" strokeWidth="1" fill="none"/>
                    <path d="M55 115 L120 150 L185 115" stroke="rgba(0,210,255,0.2)" strokeWidth="1" fill="none"/>
                    <path d="M55 135 L120 170 L185 135" stroke="rgba(0,210,255,0.2)" strokeWidth="1" fill="none"/>

                    <circle cx="120" cy="40" r="3" fill="rgba(0,210,255,0.8)" />
                    <circle cx="200" cy="80" r="2" fill="rgba(79,123,255,0.8)" />
                    <circle cx="40" cy="80" r="2" fill="rgba(0,210,255,0.8)" />
                    <circle cx="120" cy="200" r="3" fill="rgba(0,210,255,0.6)" />
                    <line x1="120" y1="20" x2="120" y2="40" stroke="rgba(0,210,255,0.3)" strokeDasharray="2 2" />
                    <line x1="120" y1="200" x2="120" y2="220" stroke="rgba(0,210,255,0.3)" strokeDasharray="2 2" />

                    <defs>
                      <linearGradient id="bookGrad" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#4F7BFF" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>
                 </svg>
                 <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,210,255,0.3), transparent)' }} />
               </div>
             </>
          ) : (
             /* ACTIVE MODULE (CASE B) */
             <>
                <div style={{ padding: 'clamp(2rem, 4vw, 3.5rem)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <span className="glass-sm" style={{ padding: '0.3rem 0.8rem', fontSize: '0.7rem', color: '#00d2ff', letterSpacing: '0.1em', borderRadius: '100px' }}>
                      {loadingData ? <Skeleton width="60px" /> : dashboardData.module.category}
                    </span>
                    <span className="glass-sm" style={{ padding: '0.3rem 0.8rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em', borderRadius: '100px' }}>
                      {loadingData ? <Skeleton width="80px" /> : dashboardData.module.difficulty}
                    </span>
                  </div>

                  <h2 style={{ marginBottom: '0.75rem', fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}>
                    {loadingData ? <Skeleton width="70%" height="1.2em" /> : dashboardData.module.title}
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', maxWidth: '420px', marginBottom: '2rem', lineHeight: 1.7 }}>
                    {loadingData ? (
                      <><Skeleton width="100%" /><div style={{height: '6px'}}/><Skeleton width="90%" /><div style={{height: '6px'}}/><Skeleton width="70%" /></>
                    ) : dashboardData.module.description}
                  </p>

                  <div style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                      <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>Module Progress</span>
                      <span style={{ fontSize: '0.78rem', color: '#00d2ff', fontWeight: 600 }}>
                        {loadingData ? <Skeleton width="30px" /> : `${dashboardData.module.progress}%`}
                      </span>
                    </div>
                    <div style={{ height: '4px', borderRadius: '100px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                      {!loadingData && <div className="progress-bar-fill" style={{ '--target-width': `${dashboardData.module.progress || 0}%` }} />}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <button className="btn-primary" disabled={loadingData}>
                      {dashboardData.module.status === 'Completed' ? (
                        <><Target size={15} /> Choose Next Module</>
                      ) : (
                        <><PlayCircle size={15} /> Resume Learning</>
                      )}
                    </button>
                    {dashboardData.module.status !== 'Completed' && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
                        <Clock size={13} />
                        {loadingData ? <Skeleton width="100px" /> : `~${dashboardData.module.time_remaining_min} min remaining`}
                      </div>
                    )}
                  </div>
                </div>

                <div 
                  className="border-t lg:border-t-0 lg:border-l border-[rgba(0,210,255,0.08)] flex items-center justify-center relative overflow-hidden" 
                  style={{
                    background: 'linear-gradient(135deg, rgba(0,210,255,0.06) 0%, rgba(79,123,255,0.04) 100%)',
                    minHeight: '280px',
                  }}
                >
                  <svg width="100%" height="100%" viewBox="0 0 420 340" style={{ position: 'absolute', inset: 0, opacity: 0.2 }}>
                    <defs>
                      <pattern id="bpGrid" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                        <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(0,210,255,0.4)" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="420" height="340" fill="url(#bpGrid)" />
                  </svg>
                  <svg width="240" height="240" viewBox="0 0 240 240" fill="none" style={{ position: 'relative', zIndex: 1 }}>
                    <path d="M120 20 C170 20, 210 60, 210 110 C210 145, 190 175, 155 190 C145 194, 138 200, 135 215 C132 225, 125 230, 118 226 C111 222, 110 213, 114 205 C118 197, 122 188, 118 178 C108 162, 95 148, 95 125 C95 108, 103 95, 115 88" stroke="url(#earGrad)" strokeWidth="2" fill="none" strokeLinecap="round" />
                    <path d="M130 45 C158 45, 185 70, 185 100 C185 128, 165 150, 140 158" stroke="rgba(0,210,255,0.35)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                    <path d="M140 70 C158 70, 170 85, 170 100 C170 115, 158 128, 144 133" stroke="rgba(0,210,255,0.25)" strokeWidth="1" fill="none" strokeLinecap="round" />
                    <rect x="95" y="100" width="30" height="12" rx="6" fill="rgba(0,210,255,0.08)" stroke="rgba(0,210,255,0.3)" strokeWidth="1" />
                    <line x1="65" y1="106" x2="95" y2="106" stroke="rgba(0,210,255,0.2)" strokeWidth="1" strokeDasharray="3,3" />
                    <rect x="30" y="85" width="38" height="42" rx="6" fill="rgba(8,14,23,0.6)" stroke="rgba(79,123,255,0.4)" strokeWidth="1" />
                    <circle cx="42" cy="102" r="4" fill="rgba(0,210,255,0.3)" stroke="rgba(0,210,255,0.6)" strokeWidth="1" />
                    <circle cx="54" cy="99" r="3" fill="rgba(0,210,255,0.2)" stroke="rgba(0,210,255,0.5)" strokeWidth="1" />
                    <circle cx="63" cy="103" r="3.5" fill="rgba(79,123,255,0.3)" stroke="rgba(79,123,255,0.6)" strokeWidth="1" />
                    <line x1="46" y1="102" x2="51" y2="99" stroke="rgba(0,210,255,0.5)" strokeWidth="1" />
                    <line x1="57" y1="99" x2="60" y2="102" stroke="rgba(0,210,255,0.5)" strokeWidth="1" />
                    <ellipse cx="22" cy="118" rx="16" ry="12" stroke="rgba(0,210,255,0.3)" strokeWidth="1" fill="rgba(0,210,255,0.04)" />
                    <ellipse cx="22" cy="118" rx="10" ry="7" stroke="rgba(0,210,255,0.2)" strokeWidth="0.8" fill="none" />
                    <circle cx="22" cy="118" r="3" fill="rgba(0,210,255,0.2)" />
                    <text x="33" y="136" fill="rgba(79,123,255,0.5)" fontSize="6" fontFamily="Inter, sans-serif">Middle Ear</text>
                    <text x="8" y="138" fill="rgba(0,210,255,0.4)" fontSize="6" fontFamily="Inter, sans-serif">Cochlea</text>
                    <text x="95" y="126" fill="rgba(0,210,255,0.4)" fontSize="6" fontFamily="Inter, sans-serif">EAC</text>
                    <defs>
                      <linearGradient id="earGrad" x1="0" y1="0" x2="210" y2="240" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#00d2ff" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#4F7BFF" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,210,255,0.3), transparent)' }} />
                </div>
             </>
          )}
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════
          ANALYTICS
      ══════════════════════════════════════════════════════ */}
      <section 
        className="px-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))]"
        style={{ position: 'relative', zIndex: 2, paddingBottom: 'clamp(4.75rem, 9vw, 7rem)' }}
      >
        <motion.div {...fadeUp(0.1)} style={{ marginBottom: '1.5rem' }}>
          <h4>Analytics</h4>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-[1.25rem]">
          {/* Weekly Progress */}
          <motion.div className="glass card-hover" {...fadeUp(0.15)} style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Study Rhythm</h3>
                <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>Study sessions, last 7 days</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#00d2ff', fontSize: '0.8rem' }}>
                {loadingData ? <Skeleton width="40px" /> : <><TrendingUp size={13} /> {dashboardData.analytics?.trend}</>}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.6rem', height: '80px' }}>
              {dashboardData.analytics?.weekly_data?.map((h, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
                  <div style={{
                    width: '100%', height: `${(h / 100) * 70}px`,
                    background: i === 5 ? 'linear-gradient(180deg, #00d2ff, rgba(0,210,255,0.3))' : 'linear-gradient(180deg, rgba(0,210,255,0.4), rgba(0,210,255,0.08))',
                    borderRadius: '4px 4px 2px 2px',
                    boxShadow: i === 5 ? '0 0 14px rgba(0,210,255,0.4)' : 'none',
                    transition: 'height 1s cubic-bezier(0.16,1,0.3,1)',
                  }} />
                  <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)' }}>{weekDays[i]}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Retention Rate */}
          <motion.div className="glass card-hover" {...fadeUp(0.2)} style={{ padding: '2rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1.2rem' }}>Retention Curve</p>
            <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '90px', height: '90px', margin: '0 auto 1.2rem' }}>
              <svg width="90" height="90" viewBox="0 0 90 90" style={{ position: 'absolute' }}>
                <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(0,210,255,0.08)" strokeWidth="6" />
                <circle cx="45" cy="45" r="38" fill="none" stroke="url(#retGrad)" strokeWidth="6"
                  strokeDasharray={retentionCircumference} strokeDashoffset={loadingData ? retentionCircumference : retentionOffset}
                  strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 6px rgba(0,210,255,0.5))', transition: 'stroke-dashoffset 1.5s ease-out' }}
                />
                <defs>
                  <linearGradient id="retGrad" x1="0" y1="0" x2="90" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#00d2ff" />
                    <stop offset="100%" stopColor="#4F7BFF" />
                  </linearGradient>
                </defs>
              </svg>
              <span style={{ fontSize: '1.3rem', fontWeight: 700, fontFamily: "'Cormorant Garamond', Georgia, serif", background: 'linear-gradient(135deg, #ffffff, #00d2ff)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
                {loadingData ? '--' : `${dashboardData.analytics?.retention_rate}%`}
              </span>
            </div>
            <h3 style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>Flashcard Retention Curve</h3>
          </motion.div>

          {/* Learning Time */}
          <motion.div className="glass card-hover" {...fadeUp(0.25)} style={{ padding: '2rem' }}>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>Learning Time</p>
            <div style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 700, fontFamily: "'Cormorant Garamond', Georgia, serif", background: 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', lineHeight: 1, marginBottom: '0.4rem' }}>
              {loadingData ? <Skeleton width="60px" height="1em" /> : <>{dashboardData.analytics?.learning_time_hrs}<span style={{ fontSize: '1rem', opacity: 0.6 }}> hrs</span></>}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', marginBottom: '1.2rem' }}>This week</p>
            <svg width="100%" height="40" viewBox="0 0 140 40" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(0,210,255,0.3)" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
              <polyline points="0,32 20,24 40,28 60,16 80,20 100,10 120,14 140,8" stroke="rgba(0,210,255,0.6)" strokeWidth="1.5" fill="none" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 4px rgba(0,210,255,0.5))' }} />
              <polygon points="0,32 20,24 40,28 60,16 80,20 100,10 120,14 140,8 140,40 0,40" fill="url(#lineGrad)" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          QUICK ACCESS
      ══════════════════════════════════════════════════════ */}
      <section 
        className="px-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))]"
        style={{ position: 'relative', zIndex: 2, paddingBottom: 'clamp(4.75rem, 9vw, 7rem)' }}
      >
        <motion.div {...fadeUp(0.1)} style={{ marginBottom: '1.5rem' }}>
          <h4>Quick Access</h4>
        </motion.div>

        <div className="grid grid-cols-2 md:flex md:flex-wrap gap-[1.15rem] items-start">
          {quickTilesConfig.map((tile, i) => (
            <motion.div
              key={tile.label}
              className="glass quick-tile"
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={pageLoaded ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.08 }}
              onMouseEnter={() => setHoveredTile(i)}
              onMouseLeave={() => setHoveredTile(null)}
              style={{
                flex: '1 1 175px', maxWidth: '230px', padding: tile.tall ? '2.1rem 1.6rem' : '1.85rem 1.6rem',
                minHeight: tile.tall ? '220px' : '188px', display: 'flex', flexDirection: 'column',
                borderColor: hoveredTile === i ? `${tile.color}33` : undefined,
                boxShadow: hoveredTile === i ? `0 20px 50px rgba(0,0,0,0.7), 0 0 30px ${tile.glow}` : undefined,
              }}
            >
              <div style={{
                width: '44px', height: '44px', borderRadius: '14px', background: `linear-gradient(135deg, ${tile.color}20, rgba(8,14,23,0.6))`, border: `1px solid ${tile.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.2rem', transition: 'box-shadow 0.4s ease',
                boxShadow: hoveredTile === i ? `0 0 20px ${tile.glow}` : 'none',
              }}>
                <tile.Icon size={20} color={tile.color} />
              </div>
              <h3 style={{ fontSize: '0.95rem', marginBottom: '0.65rem', color: '#ffffff' }}>{tile.label}</h3>

              <div style={{ marginTop: 'auto' }}>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: "'Cormorant Garamond', Georgia, serif", color: tile.color, lineHeight: 1.2 }}>
                  {loadingData ? <Skeleton width="60px" /> : tile.meta}
                </div>
                <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1.1rem', marginTop: '0.15rem' }}>
                  {loadingData ? <Skeleton width="90px" /> : tile.sub}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: tile.color, fontSize: '0.75rem', fontWeight: 600 }}>
                  Open <ArrowRight size={12} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CLINICAL INSIGHT + DIAGNOSTIC CHALLENGE
      ══════════════════════════════════════════════════════ */}
      <section 
        className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-[1.5rem] px-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))]"
        style={{ position: 'relative', zIndex: 2, paddingBottom: 'clamp(4.75rem, 9vw, 7rem)' }}
      >
        {/* TODAY'S CLINICAL INSIGHT */}
        <motion.div className="glass card-hover" {...fadeUp(0.1)} style={{ padding: 0, overflow: 'hidden', position: 'relative', background: 'linear-gradient(135deg, rgba(0,210,255,0.04) 0%, rgba(8,14,23,0.5) 60%, rgba(79,123,255,0.03) 100%)' }}>
          <div style={{ height: '3px', background: 'linear-gradient(90deg, rgba(0,210,255,0.6), rgba(79,123,255,0.6), transparent)' }} />
          <div style={{ padding: 'clamp(2rem, 3.5vw, 3rem)' }}>
            <span className="eyebrow">Today's Clinical Insight</span>
            <h2 style={{ marginTop: '1.3rem', marginBottom: '1.1rem', fontSize: 'clamp(1.5rem, 3vw, 2.3rem)', lineHeight: 1.18, maxWidth: '500px' }}>
              {loadingData ? <Skeleton width="80%" height="1.1em" /> : dashboardData.insight?.title}<br />
              <span className="gradient-text">{loadingData ? <Skeleton width="60%" height="1.1em" /> : dashboardData.insight?.subtitle}</span>
            </h2>
            <p style={{ fontSize: 'clamp(0.95rem, 1.3vw, 1.05rem)', color: 'rgba(255,255,255,0.6)', lineHeight: 1.85, marginBottom: '2.2rem', maxWidth: '460px', fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}>
              {loadingData ? (
                <><Skeleton width="100%" /><div style={{height: '8px'}}/><Skeleton width="90%" /><div style={{height: '8px'}}/><Skeleton width="50%" /></>
              ) : dashboardData.insight?.description}
            </p>
            <div style={{ overflow: 'hidden', height: '32px', marginBottom: '2rem', opacity: 0.5 }}>
              <svg className="waveform-scroll" width="800" height="32" viewBox="0 0 800 32" style={{ display: 'block' }}>
                <path d="M0,16 Q10,4 20,16 Q30,28 40,16 Q50,4 60,16 Q70,28 80,16 Q90,4 100,16 Q110,28 120,16 Q130,4 140,16 Q150,28 160,16 Q170,4 180,16 Q190,28 200,16 Q210,4 220,16 Q230,28 240,16 Q250,4 260,16 Q270,28 280,16 Q290,4 300,16 Q310,28 320,16 Q330,4 340,16 Q350,28 360,16 Q370,4 380,16 Q390,28 400,16 Q410,4 420,16 Q430,28 440,16 Q450,4 460,16 Q470,28 480,16 Q490,4 500,16 Q510,28 520,16 Q530,4 540,16 Q550,28 560,16 Q570,4 580,16 Q590,28 600,16 Q610,4 620,16 Q630,28 640,16 Q650,4 660,16 Q670,28 680,16 Q690,4 700,16 Q710,28 720,16 Q730,4 740,16 Q750,28 760,16 Q770,4 780,16 Q790,28 800,16" stroke="rgba(0,210,255,0.5)" strokeWidth="1.2" fill="none" />
              </svg>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <button className="btn-primary" style={{ fontSize: '0.82rem', padding: '0.7rem 1.5rem' }}>
                Read Full Insight <ArrowRight size={13} />
              </button>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
                {loadingData ? <Skeleton width="100px" /> : `${dashboardData.insight?.read_time_min} min read · ${dashboardData.insight?.category}`}
              </span>
            </div>
          </div>
          <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', opacity: 0.07 }}>
            <Waves size={80} color="#00d2ff" />
          </div>
        </motion.div>

        {/* DIAGNOSTIC CHALLENGE */}
        <motion.div className="glass card-hover" {...fadeUp(0.18)} style={{ padding: 'clamp(1.75rem, 3vw, 2.5rem)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: '3px', position: 'absolute', top: 0, left: 0, right: 0, background: 'linear-gradient(90deg, transparent, rgba(79,123,255,0.6), rgba(0,210,255,0.4))' }} />
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.18em', color: 'rgba(79,123,255,0.7)', textTransform: 'uppercase', fontWeight: 600 }}>Today's Challenge</span>
          <h3 style={{ marginTop: '0.95rem', marginBottom: '0.85rem', fontSize: '1.15rem' }}>Diagnostic Challenge</h3>

          <div className="glass-sm" style={{ padding: '1.15rem 1.25rem', marginBottom: '1.4rem', borderRadius: '14px' }}>
            <p style={{ fontSize: '0.83rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.75 }}>
              {loadingData ? (
                 <><Skeleton width="100%" /><div style={{height: '6px'}}/><Skeleton width="100%" /><div style={{height: '6px'}}/><Skeleton width="60%" /></>
              ) : dashboardData.challenge?.question}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.6rem', flexGrow: 1 }}>
            {loadingData ? (
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="diag-option glass-sm" style={{ padding: '0.7rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderRadius: '10px' }}>
                  <Skeleton width="24px" height="24px" borderRadius="50%" />
                  <Skeleton width="70%" />
                </div>
              ))
            ) : dashboardData.challenge?.options?.length > 0 ? (
              dashboardData.challenge?.options?.map((opt) => (
                <div
                  key={opt.key}
                  className="diag-option glass-sm"
                  onClick={() => {
                    if (!isAnswerRevealed) setSelectedAnswer(opt.key);
                  }}
                  style={{
                    padding: '0.7rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderRadius: '10px',
                    borderColor: selectedAnswer === opt.key ? 'rgba(0,210,255,0.4)' : undefined,
                    background: selectedAnswer === opt.key ? 'rgba(0,210,255,0.08)' : undefined,
                    boxShadow: selectedAnswer === opt.key ? '0 0 16px rgba(0,210,255,0.15)' : undefined,
                    cursor: isAnswerRevealed ? 'default' : 'pointer',
                    opacity: isAnswerRevealed && opt.key !== dashboardData.challenge?.correct_answer && opt.key !== selectedAnswer ? 0.5 : 1
                  }}
                >
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '50%', flexShrink: 0,
                    background: selectedAnswer === opt.key ? 'rgba(0,210,255,0.2)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${selectedAnswer === opt.key ? 'rgba(0,210,255,0.6)' : 'rgba(255,255,255,0.1)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700,
                    color: selectedAnswer === opt.key ? '#00d2ff' : 'rgba(255,255,255,0.4)',
                  }}>
                    {opt.key}
                  </div>
                  <span style={{ fontSize: '0.78rem', color: selectedAnswer === opt.key ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.55)' }}>
                    {opt.text}
                  </span>
                  {isAnswerRevealed && opt.key === dashboardData.challenge?.correct_answer && (
                    <CheckCircle size={14} color="#00d2ff" style={{ marginLeft: 'auto' }} />
                  )}
                  {isAnswerRevealed && selectedAnswer === opt.key && opt.key !== dashboardData.challenge?.correct_answer && (
                    <XCircle size={14} color="#f87171" style={{ marginLeft: 'auto' }} />
                  )}
                </div>
              ))
            ) : null}
          </div>

          <AnimatePresence mode="wait">
             {!isAnswerRevealed ? (
               <motion.button 
                  key="btn"
                  className="btn-primary" 
                  onClick={() => setIsAnswerRevealed(true)}
                  disabled={!selectedAnswer || loadingData}
                  style={{ fontSize: '0.8rem', padding: '0.65rem 1.4rem', width: '100%', justifyContent: 'center' }}
                  exit={{ opacity: 0, y: 10 }}
                >
                 Reveal Answer <ChevronRight size={13} />
               </motion.button>
             ) : (
                <motion.div 
                  key="exp"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ padding: '0.85rem 1rem', background: 'rgba(0,210,255,0.05)', borderRadius: '10px', border: '1px solid rgba(0,210,255,0.15)' }}
                >
                  <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                    <span style={{ color: '#00d2ff', fontWeight: 600 }}>Explanation:</span> {dashboardData.challenge?.explanation || 'This is the standard accepted clinical approach.'}
                  </p>
                </motion.div>
             )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BOOKMARKS + ACHIEVEMENTS
      ══════════════════════════════════════════════════════ */}
      <section 
        className="grid grid-cols-1 lg:grid-cols-2 gap-[1.5rem] px-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))]"
        style={{ position: 'relative', zIndex: 2, paddingBottom: 'clamp(4.75rem, 9vw, 7rem)' }}
      >
        {/* BOOKMARKS */}
        <motion.div className="glass card-hover" {...fadeUp(0.1)} style={{ padding: 'clamp(1.75rem, 3vw, 2.25rem)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h4>Bookmarks</h4>
            <button style={{ background: 'none', border: 'none', color: 'rgba(0,210,255,0.6)', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              View all <ChevronRight size={12} />
            </button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {loadingData ? (
              [1, 2, 3, 4].map(i => (
                <div key={i} className="bookmark-row glass-sm" style={{ padding: '1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Skeleton width="34px" height="34px" borderRadius="10px" />
                  <div style={{ flex: 1 }}><Skeleton width="60%" /><div style={{height: '4px'}}/><Skeleton width="40%" height="0.8em" /></div>
                </div>
              ))
            ) : dashboardData.bookmarks?.length > 0 ? (
              dashboardData.bookmarks.map((bk, i) => (
                <div key={i} className="bookmark-row glass-sm" style={{ padding: '1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                  <div style={{ width: '34px', height: '34px', borderRadius: '10px', flexShrink: 0, background: 'rgba(0,210,255,0.06)', border: '1px solid rgba(0,210,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>
                    {bk.icon || '🔖'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.82)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{bk.title}</div>
                    <div style={{ fontSize: '0.64rem', color: 'rgba(0,210,255,0.5)', marginTop: '0.25rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{bk.category}</div>
                  </div>
                  <ChevronRight size={14} color="rgba(255,255,255,0.2)" />
                </div>
              ))
            ) : (
              <div className="empty-state-card">
                 <Bookmark size={24} style={{ marginBottom: '1rem', opacity: 0.3 }} />
                 <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.3rem' }}>No Bookmarks</div>
                 <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', maxWidth: '200px' }}>Your saved topics, concepts, and cases will appear here.</div>
              </div>
            )}
          </div>
        </motion.div>

        {/* ACHIEVEMENTS */}
        <motion.div className="glass card-hover" {...fadeUp(0.15)} style={{ padding: 'clamp(1.75rem, 3vw, 2.25rem)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.6rem' }}>
            <h4>Achievements</h4>
            <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)' }}>
              {loadingData ? <Skeleton width="50px" /> : `${earnedCount} / ${mergedAchievements.length} earned`}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[0.85rem]">
            {loadingData ? (
               [1, 2, 3, 4].map(i => (
                <div key={i} className="glass-sm achievement-card" style={{ padding: '1.3rem 1.1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Skeleton width="54px" height="54px" borderRadius="50%" />
                  <div style={{ marginTop: '0.85rem', width: '80%' }}><Skeleton height="1em" /></div>
                  <div style={{ marginTop: '0.3rem', width: '60%' }}><Skeleton height="0.8em" /></div>
                </div>
               ))
            ) : (
              mergedAchievements.map((ach, i) => (
                <div key={i} className="glass-sm achievement-card" style={{ padding: '1.3rem 1.1rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'relative', width: '54px', height: '54px', margin: '0 auto 0.85rem' }}>
                    <svg width="54" height="54" viewBox="0 0 54 54" style={{ position: 'absolute', inset: 0 }} className={ach.earned ? 'medal-ring' : ''}>
                      <circle cx="27" cy="27" r="24" fill="none" stroke={ach.earned ? 'rgba(0,210,255,0.12)' : 'rgba(255,255,255,0.05)'} strokeWidth="2" />
                      <circle cx="27" cy="27" r="24" fill="none" stroke={ach.earned ? 'url(#medalGrad)' : 'rgba(255,255,255,0.1)'} strokeWidth="2" strokeDasharray={ach.earned ? '40 110' : '6 8'} strokeLinecap="round" />
                      <defs>
                        <linearGradient id="medalGrad" x1="0" y1="0" x2="54" y2="54" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#00d2ff" />
                          <stop offset="100%" stopColor="#4F7BFF" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className={ach.earned ? 'medal-earned' : ''} style={{
                      position: 'absolute', inset: '8px', borderRadius: '50%',
                      background: ach.earned ? 'linear-gradient(135deg, rgba(0,210,255,0.18), rgba(8,14,23,0.7))' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${ach.earned ? 'rgba(0,210,255,0.3)' : 'rgba(255,255,255,0.08)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', filter: ach.earned ? 'none' : 'grayscale(1) opacity(0.5)',
                    }}>
                      {ach.icon}
                    </div>
                    {ach.earned && (
                      <div style={{ position: 'absolute', bottom: '-3px', right: '-3px', width: '17px', height: '17px', borderRadius: '50%', background: '#050608', border: '1px solid rgba(0,210,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CheckCircle size={10} color="#00d2ff" />
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 600, color: ach.earned ? '#ffffff' : 'rgba(255,255,255,0.5)', marginBottom: '0.3rem' }}>{ach.title}</div>
                  <div style={{ fontSize: '0.66rem', color: 'rgba(255,255,255,0.32)', lineHeight: 1.5 }}>{ach.earned ? ach.desc : 'Locked'}</div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </section>

      </main>

      {/* ════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════ */}
      <footer 
        className="flex flex-col sm:flex-row justify-between items-center flex-wrap gap-4 px-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] py-[2.5rem]"
        style={{ position: 'relative', zIndex: 2, borderTop: '1px solid rgba(0,210,255,0.07)', background: '#050608', maxWidth: '1340px', margin: '0 auto' }}
      >
        <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.04em' }}>
          medicle © 2026. Designed for ASLP Excellence.
        </p>
        <div style={{ display: 'flex', gap: '2rem' }}>
          {['Learn', 'Practice', 'Clinical', 'Resources'].map((l) => (
            <span key={l} style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.25)', cursor: 'pointer', transition: 'color 0.3s' }} onMouseEnter={e => e.target.style.color = 'rgba(0,210,255,0.6)'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.25)'}>
              {l}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;