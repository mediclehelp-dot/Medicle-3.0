'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { 
  motion, 
  AnimatePresence, 
  useInView, 
  useScroll, 
  useTransform, 
  useVelocity 
} from 'framer-motion';
import {
  Search,
  ChevronRight,
  ChevronLeft,
  Play,
  Info,
  Dice6,
  X,
  BookOpen,
  Layers
} from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import ModeToggle from '@/app/components/ModeToggle';

/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */
const BG = '#050608';
const ACCENT = '#00d2ff';

/* ─────────────────────────────────────────────
   PHYSICS & TIMING FOR MODE TOGGLE
───────────────────────────────────────────── */
const SPRING_CONFIG = {
  type: 'spring',
  stiffness: 400,
  damping: 26,
  mass: 0.6,
  restDelta: 0.001,
};

/* ─────────────────────────────────────────────
   SNOW PARTICLES BACKGROUND (FLOATING & FADING)
───────────────────────────────────────────── */
const SnowParticles = () => {
  const [mounted, setMounted] = useState(false);
  const particles = useRef([]);

  useEffect(() => {
    particles.current = [...Array(40)].map(() => ({
      id: Math.random(),
      left: `${Math.random() * 100}vw`,
      top: `${Math.random() * 100}vh`,
      animationDuration: `${Math.random() * 15 + 20}s`, 
      animationDelay: `-${Math.random() * 20}s`, 
      maxOpacity: Math.random() * 0.4 + 0.15, 
      size: `${Math.random() * 2.5 + 1}px`, 
      xMove: `${(Math.random() - 0.5) * 80}px`, 
      yMove: `${(Math.random() - 0.5) * 80}px`, 
    }));
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1, overflow: 'hidden' }}>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes subtle-float {
          0% { transform: translate(0px, 0px); opacity: 0; }
          25% { opacity: var(--max-opacity); }
          50% { transform: translate(var(--x-move), var(--y-move)); opacity: var(--max-opacity); }
          75% { opacity: var(--max-opacity); }
          100% { transform: translate(0px, 0px); opacity: 0; }
        }
      `}} />
      {particles.current.map(p => (
        <div key={p.id} style={{
          '--x-move': p.xMove,
          '--y-move': p.yMove,
          '--max-opacity': p.maxOpacity,
          position: 'absolute',
          top: p.top,
          left: p.left,
          width: p.size,
          height: p.size,
          background: '#fff',
          borderRadius: '50%',
          opacity: 0, 
          animation: `subtle-float ${p.animationDuration} ease-in-out infinite`,
          animationDelay: p.animationDelay,
          boxShadow: '0 0 8px rgba(255,255,255,0.4)'
        }} />
      ))}
    </div>
  );
};



/* ─────────────────────────────────────────────
   FEATURED BANNER
───────────────────────────────────────────── */
const FEATURED = [
  {
    title: 'Cochlear Implant',
    tagline: 'One tiny device that changed millions of lives.',
    category: 'amplification-rehabilitation',
    slug: 'cochlear-implant',
    image: '/Cochlear-implant.png',
  },
  {
    title: 'Auditory Brainstem Response',
    tagline: 'Listening to the nervous system itself, one wave at a time.',
    category: 'diagnostic-audiology',
    slug: 'abr-auditory-brainstem-response',
    image: '/ABR.png',
  },
  {
    title: 'Apraxia of Speech',
    tagline: 'When the brain knows the words but loses the map to say them.',
    category: 'language-disorders',
    slug: 'apraxia-of-speech',
    image: '/Apraxia.png',
  },
];

/* ─────────────────────────────────────────────
   EXACT 9 MAIN CATEGORIES
───────────────────────────────────────────── */
const MAIN_CATEGORIES = [
  {
    id: 'basic-audiology',
    title: 'Basic Audiology',
    description: 'The foundational science of sound and hearing.',
    examples: ['Audiometer & Equipment', 'Ear Anatomy', 'Hearing Science'],
    count: 1240,
    image: '/images/featured/basic_audiology.jpg',
  },
  {
    id: 'hearing-disorders',
    title: 'Hearing Disorders',
    description: 'Pathologies of the auditory system.',
    examples: ['Sensorineural Hearing Loss', 'Otosclerosis', "Ménière's Disease"],
    count: 890,
    image: '/images/featured/hearing_disorders.jpg',
  },
  {
    id: 'diagnostic-audiology',
    title: 'Diagnostic Audiology',
    description: 'The clinical tests behind every hearing diagnosis.',
    examples: ['Pure Tone Audiometry', 'Tympanometry', 'Otoacoustic Emissions (OAE)', 'Auditory Brainstem Response (ABR)'],
    count: 756,
    image: '/images/featured/diagnostic_audiology.jpg',
  },
  {
    id: 'amplification-rehabilitation',
    title: 'Amplification & Rehabilitation',
    description: 'Hearing aids, implants, and life after diagnosis.',
    examples: ['Hearing Aid Fitting', 'Cochlear Implant Processors', 'Aural Rehabilitation'],
    count: 524,
    image: '/images/featured/amplification_rehabilitation.jpg',
  },
  {
    id: 'speech-language-disorders',
    title: 'Speech & Language Disorders',
    description: 'Assessment and intervention for articulation and language.',
    examples: ['Speech Therapy', 'Language Intervention', 'Articulation Therapy'],
    count: 612,
    image: '/images/featured/speech_language_disorders.jpg',
  },
  {
    id: 'voice-fluency-swallowing',
    title: 'Voice, Fluency & Swallowing',
    description: 'Vocal pathology, stuttering, and dysphagia management.',
    examples: ['Laryngoscopy', 'Dysphagia Therapy', 'Stuttering Modification'],
    count: 428,
    image: '/images/featured/voice_fluency_swallowing.jpg',
  },
  {
    id: 'neurogenic-communication-disorders',
    title: 'Neurogenic Communication Disorders',
    description: 'Brain-based communication and cognitive impairments.',
    examples: ['Stroke Rehabilitation', 'Aphasia Therapy', 'Cognitive Communication'],
    count: 847,
    image: '/images/featured/neurogenic_communication_disorders.jpg',
  },
  {
    id: 'pediatric-aslp',
    title: 'Pediatric ASLP',
    description: 'Early intervention and child-specific clinical care.',
    examples: ['Child Speech Therapy', 'Pediatric Audiology', 'Play-based Therapy'],
    count: 335,
    image: '/images/featured/pediatric_aslp.jpg',
  },
  {
    id: 'clinical-practice-research',
    title: 'Clinical Practice & Research',
    description: 'Evidence-based practice and clinical documentation.',
    examples: ['Hospital Settings', 'Research Laboratory', 'Evidence-based Practice'],
    count: 468,
    image: '/images/featured/clinical_practice_research.jpg',
  },
];

/* ─────────────────────────────────────────────
   RECOMMENDATION ROWS DATA
───────────────────────────────────────────── */
const RECOMMENDED_ROWS = [
  { id: 'popular', label: 'Most Popular', subtitle: 'The categories students explore the most.', items: [MAIN_CATEGORIES[1], MAIN_CATEGORIES[2], MAIN_CATEGORIES[4], MAIN_CATEGORIES[5], MAIN_CATEGORIES[6]] },
  { id: 'audiology', label: 'Diagnose Like a Clinician', subtitle: 'Master the tests behind every diagnosis.', items: MAIN_CATEGORIES.slice(0, 4) },
  { id: 'beginner', label: 'Perfect for Beginners', subtitle: 'Start here if you are new to the field.', items: [MAIN_CATEGORIES[0], MAIN_CATEGORIES[4], MAIN_CATEGORIES[7]] },
  { id: 'recently-updated', label: 'Recently Updated', subtitle: 'Freshly added terminologies.', items: [...MAIN_CATEGORIES].reverse().slice(0, 6) },
];

/* ─────────────────────────────────────────────
   EASING
───────────────────────────────────────────── */
const EASE = [0.25, 0.1, 0.25, 1];
const SLOW_EASE = [0.22, 1, 0.36, 1];
const NETFLIX_EASE = [0.25, 0.46, 0.45, 0.94];

/* ─────────────────────────────────────────────
   FADE-IN WRAPPER 
───────────────────────────────────────────── */
const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: SLOW_EASE, delay }}
    >
      {children}
    </motion.div>
  );
};

/* ─────────────────────────────────────────────
   NETFLIX-STYLE POSTER CARD
───────────────────────────────────────────── */
const PosterCard = ({ category, priority = false }) => {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();

  return (
    <motion.div
      className="category-card-hover"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => router.push(`/terminologies/${category.id}`)}
      initial={false}
      animate={{ 
        y: hovered ? -8 : 0,
        zIndex: hovered ? 50 : 1,
      }}
      transition={{ 
        duration: 0.6, 
        ease: NETFLIX_EASE,
      }}
      style={{
        position: 'relative',
        flex: '0 0 auto',
        width: 'min(78vw, 320px)',
        aspectRatio: '16 / 10',
        borderRadius: '12px',
        overflow: 'hidden',
        cursor: 'pointer',
        background: '#0a0f16',
      }}
    >
      <motion.div
        animate={{
          boxShadow: hovered
            ? '0 25px 50px -12px rgba(0,0,0,1), 0 0 45px -10px rgba(0,210,255,0.15)'
            : '0 4px 14px rgba(0,0,0,0.4), 0 0 0px rgba(0,210,255,0)',
        }}
        transition={{ duration: 0.6, ease: NETFLIX_EASE }}
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '12px',
          pointerEvents: 'none',
        }}
      />

      <motion.img
        src={category.image}
        alt={category.title}
        loading={priority ? 'eager' : 'lazy'}
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 1.2, ease: EASE }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      <motion.div
        animate={{ 
          background: hovered 
            ? 'linear-gradient(180deg, rgba(5,6,8,0.15) 0%, rgba(5,6,8,0.45) 40%, rgba(5,6,8,0.95) 70%, rgba(5,6,8,1) 100%)' 
            : 'linear-gradient(180deg, transparent 15%, rgba(5,6,8,0.3) 45%, rgba(5,6,8,0.9) 75%, rgba(5,6,8,1) 100%)'
        }}
        transition={{ duration: 0.6, ease: NETFLIX_EASE }}
        style={{ position: 'absolute', inset: 0 }}
      />

      <motion.div
        animate={{
          boxShadow: hovered
            ? 'inset 0 0 0 1px rgba(0,210,255,0.15)'
            : 'inset 0 0 0 1px rgba(255,255,255,0.06)',
        }}
        transition={{ duration: 0.6, ease: NETFLIX_EASE }}
        style={{ 
          position: 'absolute', 
          inset: 0, 
          borderRadius: '12px', 
          pointerEvents: 'none' 
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          top: 0,
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'flex-start',
          zIndex: 10,
        }}
      >
        {/* Tiny clean category/pill tag above the title */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          marginBottom: '6px',
          pointerEvents: 'none'
        }}>
          <span style={{
            fontSize: '0.55rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.14em',
            color: '#00d2ff',
            background: 'rgba(0, 210, 255, 0.12)',
            border: '1px solid rgba(0, 210, 255, 0.35)',
            padding: '2px 6px',
            borderRadius: '3px',
            boxShadow: '0 0 12px rgba(0, 210, 255, 0.2)'
          }}>
            Syllabus
          </span>
          <span style={{
            fontSize: '0.55rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'rgba(255, 255, 255, 0.5)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <span style={{ width: '3px', height: '3px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.3)', display: 'inline-block' }} />
            Core Curriculum
          </span>
        </div>

        <motion.h3
          animate={{
            filter: hovered 
              ? 'drop-shadow(0 2px 10px rgba(0,0,0,0.35)) brightness(1.1)' 
              : 'drop-shadow(0 2px 10px rgba(0,0,0,0.35)) brightness(1)',
          }}
          transition={{ duration: 0.6, ease: NETFLIX_EASE }}
          style={{
            fontFamily: '"Inter", "Outfit", system-ui, -apple-system, sans-serif',
            fontWeight: 800, 
            fontSize: '1.25rem', 
            letterSpacing: '-0.01em',
            lineHeight: 1.15,
            margin: 0,
            color: '#ffffff',
            textAlign: 'left',
            width: '100%',
          }}
        >
          {category.title}
        </motion.h3>

        <motion.div
          initial={{ opacity: 0, height: 0, marginTop: 0 }}
          animate={{
            opacity: hovered ? 1 : 0,
            height: hovered ? 'auto' : 0,
            marginTop: hovered ? '0.4rem' : 0,
            pointerEvents: hovered ? 'auto' : 'none',
          }}
          transition={{ 
            duration: 0.45,
            ease: NETFLIX_EASE 
          }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            width: '100%',
            overflow: 'hidden',
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 4 }}
            transition={{ duration: 0.4, delay: hovered ? 0.05 : 0, ease: NETFLIX_EASE }}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.72rem',
              color: 'rgba(255,255,255,0.75)',
              margin: '0 0 0.5rem 0',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              width: '100%',
              letterSpacing: '0.01em',
            }}
          >
            {category.examples.slice(0, 3).join(' • ')}
          </motion.p>

          <motion.button
            initial={{ 
              background: 'linear-gradient(90deg, #ffffff 0%, #ffffff 100%)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
            }}
            whileHover={{ 
              background: 'linear-gradient(90deg, #a1f0ff 0%, #32d6ff 50%, #00beea 100%)',
              boxShadow: '0 0 30px -5px rgba(50, 214, 255, 0.4), 0 4px 12px rgba(0,0,0,0.3)'
            }}
            transition={{ 
              duration: 0.3, 
              ease: 'easeInOut' 
            }}
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/terminologies/${category.id}`);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.45rem 1.25rem',
              borderRadius: '24px',
              border: 'none',
              color: '#050608', 
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Play size={12} fill="#050608" strokeWidth={0} />
            Start Learning
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

/* ─────────────────────────────────────────────
   CATEGORY GRID (RESPONSIVE 3x3)
───────────────────────────────────────────── */
const CategoryGrid = ({ items, priority = false }) => {
  if (!items.length) return null;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(0.75rem, 2vw, 1.5rem)',
        padding: 'clamp(1.25rem, 4vw, 4rem)',
        maxWidth: '1800px',
        margin: '0 auto',
      }}
    >
      {items.map((item) => (
        <PosterCard key={item.id} category={item} priority={priority} />
      ))}
    </div>
  );
};

/* ─────────────────────────────────────────────
   PREMIUM ROW COMPONENT (WITH LUXURY NAVIGATION)
───────────────────────────────────────────── */
const Row = ({ label, subtitle, items, priority = false }) => {
  const scrollContainerRef = useRef(null);
  const trackRef = useRef(null);
  
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  
  const [ratio, setRatio] = useState(1);
  const [isHoveringTrack, setIsHoveringTrack] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dragTracker = useRef({
    isDragging: false,
    startX: 0,
    startScrollLeft: 0,
    maxScroll: 0,
    trackScrollableWidth: 0,
  });

  const checkScroll = useCallback(() => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
      setRatio(Math.min(clientWidth / scrollWidth, 1));
    }
  }, []);

  useEffect(() => {
    checkScroll();
    const timer = setTimeout(checkScroll, 300);
    window.addEventListener('resize', checkScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll, items]);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollDistance = container.clientWidth * 0.75;
    container.style.scrollBehavior = 'smooth';
    container.scrollBy({
      left: direction === 'left' ? -scrollDistance : scrollDistance,
      behavior: 'smooth',
    });
  };

  const { scrollXProgress } = useScroll({ container: scrollContainerRef });
  const capsuleLeft = useTransform(scrollXProgress, [0, 1], ["0%", `${(1 - ratio) * 100}%`]);
  const trailWidth = useTransform(scrollXProgress, [0, 1], ["0%", "100%"]);
  const velocity = useVelocity(scrollXProgress);
  const capsuleStretch = useTransform(velocity, [-3, 0, 3], [1.08, 1, 1.08]);

  const handlePointerMove = useCallback((e) => {
    if (!dragTracker.current.isDragging || !scrollContainerRef.current) return;
    
    const state = dragTracker.current;
    const deltaX = e.clientX - state.startX;
    
    if (state.trackScrollableWidth > 0) {
      const scrollDelta = deltaX * (state.maxScroll / state.trackScrollableWidth);
      let newScrollLeft = state.startScrollLeft + scrollDelta;
      
      newScrollLeft = Math.max(0, Math.min(state.maxScroll, newScrollLeft));
      scrollContainerRef.current.scrollLeft = newScrollLeft;
    }
  }, []);

  const handlePointerUp = useCallback(() => {
    dragTracker.current.isDragging = false;
    setIsDragging(false);
    
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.scrollBehavior = 'smooth';
    }

    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
  }, [handlePointerMove]);

  const handlePointerDownTrack = (e) => {
    e.preventDefault();
    if (!trackRef.current || !scrollContainerRef.current) return;

    const trackRect = trackRef.current.getBoundingClientRect();
    const capsule = trackRef.current.querySelector('[data-capsule="true"]');
    const capsuleRect = capsule ? capsule.getBoundingClientRect() : null;
    const container = scrollContainerRef.current;
    
    const maxScroll = container.scrollWidth - container.clientWidth;

    const isCapsuleGrab = capsuleRect && (e.clientX >= capsuleRect.left && e.clientX <= capsuleRect.right);

    if (isCapsuleGrab) {
      dragTracker.current.isDragging = true;
      dragTracker.current.startX = e.clientX;
      dragTracker.current.startScrollLeft = container.scrollLeft;
      dragTracker.current.maxScroll = maxScroll;
      dragTracker.current.trackScrollableWidth = trackRect.width - capsuleRect.width;

      container.style.scrollBehavior = 'auto'; 
      setIsDragging(true);

      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    } else if (capsuleRect) {
      const clickX = e.clientX - trackRect.left;
      const trackScrollableWidth = trackRect.width - capsuleRect.width;
      
      const targetCapsuleLeft = clickX - (capsuleRect.width / 2);
      const clampedTargetLeft = Math.max(0, Math.min(trackScrollableWidth, targetCapsuleLeft));
      
      const targetRatio = clampedTargetLeft / trackScrollableWidth;
      const targetScrollLeft = targetRatio * maxScroll;

      container.style.scrollBehavior = 'smooth';
      container.scrollLeft = targetScrollLeft;
    }
  };

  useEffect(() => {
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [handlePointerMove, handlePointerUp]);

  const showCustomNav = ratio < 1;

  return (
    <section style={{ padding: 'clamp(1.5rem, 3vw, 3rem) 0', position: 'relative', zIndex: 10 }}>
      
      <style dangerouslySetInnerHTML={{__html: `
        .luxury-hide-scroll::-webkit-scrollbar { display: none !important; }
        .luxury-hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      <div style={{ paddingLeft: 'clamp(1.25rem, 4vw, 4rem)', marginBottom: '1.5rem' }}>
        <h2
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(1.8rem, 4vw, 2.2rem)',
            fontWeight: 600,
            color: '#fff',
            margin: '0 0 0.4rem',
            letterSpacing: '-0.02em',
          }}
        >
          {label}
        </h2>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.95rem',
            color: 'rgba(255,255,255,0.6)',
            margin: 0,
          }}
        >
          {subtitle}
        </p>
      </div>

      <div style={{ position: 'relative' }}>
        
        {/* Horizontal Container */}
        <motion.div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="luxury-hide-scroll"
          style={{
            display: 'flex',
            gap: '1rem',
            overflowX: 'auto',
            overflowY: 'hidden',
            scrollBehavior: 'smooth', 
            paddingTop: '1.5rem', // ADDED: Padding top to prevent top edge clipping on hover
            marginTop: '-1.5rem', // ADDED: Negative margin to offset the padding vertically
            paddingLeft: 'clamp(1.25rem, 4vw, 4rem)',
            paddingRight: 'clamp(1.25rem, 4vw, 4rem)',
            paddingBottom: '2.5rem',
          }}
        >
          {items.map((item) => (
            <div key={item.id} style={{ flex: '0 0 auto' }}>
              <PosterCard category={item} priority={priority} />
            </div>
          ))}
        </motion.div>

        {/* ─────────────────────────────────────────────
            CUSTOM LUXURY INDICATOR TRACK
        ───────────────────────────────────────────── */}
        {showCustomNav && (
          <div style={{ padding: '0 clamp(1.25rem, 4vw, 4rem)', marginTop: '-0.5rem' }}>
            <motion.div
              ref={trackRef}
              onPointerDown={handlePointerDownTrack}
              onMouseEnter={() => setIsHoveringTrack(true)}
              onMouseLeave={() => setIsHoveringTrack(false)}
              animate={{ opacity: isHoveringTrack || isDragging ? 1 : 0.7 }}
              transition={{ duration: 0.4 }}
              style={{
                position: 'relative',
                width: '100%',
                height: '4px',
                borderRadius: '4px',
                background: 'rgba(255, 255, 255, 0.04)',
                backdropFilter: 'blur(8px)',
                boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.5)',
                overflow: 'hidden',
                cursor: 'pointer',
                touchAction: 'none', 
              }}
            >
              <motion.div
                style={{
                  position: 'absolute',
                  top: 0, left: 0, bottom: 0,
                  width: trailWidth,
                  background: 'linear-gradient(90deg, transparent 0%, rgba(0, 210, 255, 0.15) 100%)',
                  transformOrigin: 'left',
                }}
              />

              <motion.div
                data-capsule="true"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: capsuleLeft,
                  y: '-50%',
                  width: `${ratio * 100}%`,
                  minWidth: '40px',
                  height: '6px', 
                  borderRadius: '6px',
                  background: 'linear-gradient(90deg, #7EEBFF 0%, #32D6FF 50%, #00BEEA 100%)',
                  boxShadow: 'inset 1px 1px 2px rgba(255,255,255,0.6), inset -1px -1px 2px rgba(0,0,0,0.2), 0 0 10px rgba(0, 210, 255, 0.3)',
                  scaleX: capsuleStretch,
                  cursor: isDragging ? 'grabbing' : 'grab',
                }}
                animate={{
                  filter: isDragging 
                    ? 'brightness(1.25) drop-shadow(0 0 12px rgba(0,210,255,0.6))' 
                    : isHoveringTrack 
                      ? 'brightness(1.15) drop-shadow(0 0 8px rgba(0,210,255,0.4))' 
                      : 'brightness(1) drop-shadow(0 0 4px rgba(0,210,255,0.1))',
                  scaleY: isDragging || isHoveringTrack ? 1.1 : 1,
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
            </motion.div>
          </div>
        )}

        {/* ─────────────────────────────────────────────
            LUXURY GLASS ARROWS
        ───────────────────────────────────────────── */}
        <AnimatePresence>
          {canScrollLeft && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: 10 }}
              transition={{ duration: 0.4, ease: NETFLIX_EASE }}
              whileHover={{ 
                borderColor: 'rgba(0, 210, 255, 0.5)',
                boxShadow: '0 8px 32px rgba(0, 210, 255, 0.25), inset 0 0 0 1px rgba(0, 210, 255, 0.1)',
                backgroundColor: 'rgba(25, 30, 35, 0.65)'
              }}
              whileTap={{ scale: 0.92 }}
              onClick={() => scroll('left')}
              aria-label="Scroll left"
              style={{
                position: 'absolute',
                left: 'clamp(1rem, 2vw, 2rem)',
                top: 'calc(50% - 1.25rem)',
                transform: 'translateY(-50%)',
                zIndex: 30,
                width: '48px',
                height: '48px',
                borderRadius: '16px',
                background: 'rgba(20, 25, 30, 0.45)',
                backdropFilter: 'blur(16px) saturate(180%)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
              }}
            >
              <ChevronLeft size={24} color="#fff" strokeWidth={2.5} style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {canScrollRight && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9, x: -10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -10 }}
              transition={{ duration: 0.4, ease: NETFLIX_EASE }}
              whileHover={{ 
                borderColor: 'rgba(0, 210, 255, 0.5)',
                boxShadow: '0 8px 32px rgba(0, 210, 255, 0.25), inset 0 0 0 1px rgba(0, 210, 255, 0.1)',
                backgroundColor: 'rgba(25, 30, 35, 0.65)'
              }}
              whileTap={{ scale: 0.92 }}
              onClick={() => scroll('right')}
              aria-label="Scroll right"
              style={{
                position: 'absolute',
                right: 'clamp(1rem, 2vw, 2rem)',
                top: 'calc(50% - 1.25rem)',
                transform: 'translateY(-50%)',
                zIndex: 30,
                width: '48px',
                height: '48px',
                borderRadius: '16px',
                background: 'rgba(20, 25, 30, 0.45)',
                backdropFilter: 'blur(16px) saturate(180%)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
              }}
            >
              <ChevronRight size={24} color="#fff" strokeWidth={2.5} style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────── */
export default function Page() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % FEATURED.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [featuredIndex]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const lowerQuery = query.toLowerCase();
    const filtered = MAIN_CATEGORIES.filter(
      (c) =>
        c.title.toLowerCase().includes(lowerQuery) ||
        c.description.toLowerCase().includes(lowerQuery) ||
        c.examples.some((e) => e.toLowerCase().includes(lowerQuery))
    );
    setResults(filtered);
  }, [query]);

  const goToSlug = (category) => {
    setQuery('');
    window.location.href = `/terminologies/${category.id}`;
  };

  const handleSurpriseMe = () => {
    const randomCategory =
      MAIN_CATEGORIES[Math.floor(Math.random() * MAIN_CATEGORIES.length)];
    window.location.href = `/terminologies/${randomCategory.id}`;
  };

  const prevFeatured = () => {
    setFeaturedIndex((prev) => (prev - 1 + FEATURED.length) % FEATURED.length);
  };

  const nextFeatured = () => {
    setFeaturedIndex((prev) => (prev + 1) % FEATURED.length);
  };

  return (
    <div style={{ background: BG, color: '#fff', minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* ─── NEW SNOW PARTICLES SYSTEM ─── */}
      <SnowParticles />
      
      <Navbar />

      {/* MODE TOGGLE POSITIONED BENEATH NAVBAR */}
      <div style={{ position: 'absolute', top: '110px', right: '7vw', zIndex: 50 }}>
        <ModeToggle active="reading" />
      </div>

      {/* ════════════════════════════════════════
          FEATURED BANNER - Cinematic Original Style
      ════════════════════════════════════════ */}
      <section
        style={{
          position: 'relative',
          height: 'clamp(400px, 80vh, 800px)',
          overflow: 'hidden',
          zIndex: 5,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={featuredIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: SLOW_EASE }} // Faster transition
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url('${FEATURED[featuredIndex].image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </AnimatePresence>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, #050608 0%, rgba(5,6,8,0.85) 35%, transparent 75%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 60%, rgba(5,6,8,0.8) 85%, #050608 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
            pointerEvents: 'none',
          }}
        />

        <motion.button
          whileHover={{ background: 'rgba(255,255,255,0.2)', scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={prevFeatured}
          aria-label="Previous featured concept"
          style={{
            position: 'absolute',
            left: 'clamp(1rem, 2vw, 2rem)',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 20,
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(20, 25, 30, 0.45)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.3s ease',
          }}
        >
          <ChevronLeft size={24} color="#fff" />
        </motion.button>

        <motion.button
          whileHover={{ background: 'rgba(255,255,255,0.2)', scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextFeatured}
          aria-label="Next featured concept"
          style={{
            position: 'absolute',
            right: 'clamp(1rem, 2vw, 2rem)',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 20,
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(20, 25, 30, 0.45)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.3s ease',
          }}
        >
          <ChevronRight size={24} color="#fff" />
        </motion.button>

        <div
          className="absolute bottom-[clamp(2.5rem,10vh,6rem)] left-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:left-[clamp(5rem,8vw,8rem)] w-full max-w-[680px] px-4 md:px-0"
          style={{
            zIndex: 10,
          }}
        >
          <Reveal>
            <h1
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(2.5rem, 6vw, 4.2rem)',
                fontWeight: 600,
                margin: '0 0 1rem',
                letterSpacing: '-0.01em',
                lineHeight: 1.05,
                color: '#fff',
                textShadow: '0 10px 30px rgba(0,0,0,0.8)',
              }}
            >
              {FEATURED[featuredIndex].title}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                color: 'rgba(255,255,255,0.85)',
                margin: '0 0 2.5rem',
                lineHeight: 1.5,
                fontWeight: 400,
                letterSpacing: '0.01em',
                textShadow: '0 4px 12px rgba(0,0,0,0.6)',
              }}
            >
              {FEATURED[featuredIndex].tagline}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <motion.button
              whileHover={{ background: 'rgba(255,255,255,0.15)' }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.8rem 1.8rem',
                borderRadius: '4px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                backdropFilter: 'blur(10px)',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600,
                fontSize: '1rem',
                cursor: 'pointer',
              }}
              onClick={() => (window.location.href = `/terminologies/${FEATURED[featuredIndex].category}`)}
            >
              <Info size={18} />
              Learn More
            </motion.button>
          </Reveal>
        </div>

        <div
          className="absolute bottom-8 left-[max(1rem,env(safe-area-inset-left))] md:left-[clamp(5rem,8vw,8rem)]"
          style={{
            display: 'flex',
            gap: '0.6rem',
            zIndex: 10,
          }}
        >
          {FEATURED.map((_, i) => (
            <button
              key={i}
              onClick={() => setFeaturedIndex(i)}
              aria-label={`Show featured concept ${i + 1}`}
              style={{
                width: i === featuredIndex ? '28px' : '8px',
                height: '4px',
                borderRadius: '2px',
                background: i === featuredIndex ? ACCENT : 'rgba(255,255,255,0.3)',
                border: 'none',
                cursor: 'pointer',
                transition: 'width 0.4s ease, background 0.4s ease',
                boxShadow: i === featuredIndex ? `0 0 8px ${ACCENT}` : 'none',
              }}
            />
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════
          1. CATEGORY GRID 
      ════════════════════════════════════════ */}
      <section style={{ position: 'relative', paddingTop: '1rem', zIndex: 20 }}>
        <Reveal>
          <CategoryGrid items={MAIN_CATEGORIES} priority={true} />
        </Reveal>
      </section>

      {/* ════════════════════════════════════════
          2. SEARCH + SURPRISE ME
      ════════════════════════════════════════ */}
      <section
        style={{
          position: 'relative',
          padding: '1rem clamp(1.25rem, 4vw, 4rem) 2.5rem',
          maxWidth: '1000px',
          margin: '0 auto',
          width: '100%',
          zIndex: 15,
        }}
      >
        <Reveal delay={0.1}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <motion.div
              animate={{
                boxShadow: focused
                  ? '0 0 0 1px rgba(0,210,255,0.3), 0 20px 60px -10px rgba(0,210,255,0.12)'
                  : '0 0 0 1px rgba(255,255,255,0.05), 0 12px 30px rgba(0,0,0,0.4)',
                background: focused ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.05)'
              }}
              transition={{ duration: 0.4, ease: EASE }}
              style={{
                position: 'relative',
                flex: '1 1 320px',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.1rem 1.6rem',
                borderRadius: '12px',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
              }}
            >
              <Search size={22} color={focused ? ACCENT : 'rgba(255,255,255,0.5)'} style={{ flexShrink: 0, transition: 'color 0.3s ease' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Search over 4,000+ ASLP terminologies…"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#fff',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '1.05rem',
                }}
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex' }}
                >
                  <X size={18} color="rgba(255,255,255,0.5)" />
                </button>
              )}

              <AnimatePresence>
                {query && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 0.8rem)',
                      left: 0,
                      right: 0,
                      background: 'rgba(10,14,20,0.98)',
                      border: '1px solid rgba(0,210,255,0.2)',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      backdropFilter: 'blur(24px)',
                      zIndex: 30,
                      boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
                    }}
                  >
                    {results.length ? (
                      results.map((r) => (
                        <div
                          key={r.id}
                          onClick={() => goToSlug(r)}
                          style={{
                            padding: '1rem 1.4rem',
                            cursor: 'pointer',
                            borderBottom: '1px solid rgba(255,255,255,0.06)',
                            color: '#fff',
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.95rem',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            transition: 'background 0.2s ease',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,210,255,0.08)')}
                          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                        >
                          <span>{r.title}</span>
                          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
                            {r.count.toLocaleString()} terms
                          </span>
                        </div>
                      ))
                    ) : (
                      <div style={{ padding: '1rem 1.4rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif', fontSize: '0.95rem' }}>
                        No matches yet — try a different term.
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 40px -10px rgba(0,210,255,0.3)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={handleSurpriseMe}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.7rem',
                padding: '1.1rem 1.8rem',
                borderRadius: '12px',
                background: 'rgba(0,210,255,0.1)',
                border: '1px solid rgba(0,210,255,0.3)',
                color: ACCENT,
                fontFamily: 'Inter, sans-serif',
                fontWeight: 700,
                fontSize: '1rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              <Dice6 size={20} />
              Surprise Me
            </motion.button>
          </div>
        </Reveal>
      </section>

      {/* ════════════════════════════════════════
          3. RECOMMENDATION ROWS 
      ════════════════════════════════════════ */}
      <section style={{ position: 'relative', padding: '1rem 0 6rem', flex: 1, zIndex: 10 }}>
        {RECOMMENDED_ROWS.map((row, i) => (
          <Reveal key={row.id} delay={i * 0.05}>
            <Row label={row.label} subtitle={row.subtitle} items={row.items} priority={false} />
          </Reveal>
        ))}
      </section>

      {/* ════════════════════════════════════════
          GLOBAL FOOTER
      ════════════════════════════════════════ */}
      <Footer />
    </div>
  );
}