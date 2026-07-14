'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  BookOpen,
  Clock,
  CheckCircle2,
  Circle,
  ChevronRight,
  Activity,
  Sparkles,
  Brain,
  MessageSquare,
  Wind,
  Mic,
  Waves,
  BarChart,
  BookMarked,
  ArrowLeft,
  Layers
} from "lucide-react";

// HeroIllustration removed for lightweight performance on low-end hardware
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

// ============================================================================
// DESIGN TOKENS & UTILITIES
// ============================================================================
const ACCENT = '#00d2ff';
const BG_COLOR = '#030406';
const SURFACE = 'rgba(255,255,255,0.015)';
const BORDER = 'rgba(255,255,255,0.06)';

const fonts = {
  heading: '"Cormorant Garamond", serif',
  body: '"Inter", "Manrope", system-ui, sans-serif',
};

const springAnim = { type: "spring", stiffness: 300, damping: 30 };

// Staggered variants for terminologies
const listVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.05, delayChildren: 0.1 } 
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.4 } }
};

// ============================================================================
// ICON MAPPER (Database strings -> React Components)
// ============================================================================
const IconMap = {
  BookOpen, Activity, Clock, Sparkles, Brain, 
  MessageSquare, Wind, Mic, Waveform: Waves, BarChart, Layers
};

export default function CategoryExplorerClient({ categoryData, categorySlug }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const [expandedModuleId, setExpandedModuleId] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [particles, setParticles] = useState([]);

  // Sync state with URL params
  useEffect(() => {
    setSearchQuery(urlQuery);
  }, [urlQuery]);

  // Generate particles on client mount to prevent hydration mismatch
  useEffect(() => {
    const generatedParticles = [...Array(15)].map((_, i) => ({
      id: i,
      initialY: Math.random() * 1000,
      initialOpacity: Math.random() * 0.5,
      duration: Math.random() * 10 + 10,
      left: `${Math.random() * 100}%`
    }));
    setParticles(generatedParticles);
  }, []);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    const params = new URLSearchParams(window.location.search);
    if (val) {
      params.set('q', val);
    } else {
      params.delete('q');
    }
    // Update the URL which triggers Next.js Server Components to re-fetch from database
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  // Smooth Scroll to Chapter
  const scrollToChapter = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Account for navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  // Cinematic Page Exit Transition
  const handleRouting = (url) => {
    setIsTransitioning(true);
    setTimeout(() => {
      router.push(url);
    }, 600); // Wait for zoom/fade animation
  };

  return (
    <div style={{ background: BG_COLOR, minHeight: '100vh', position: 'relative' }}>
      <Navbar />
      <motion.main 
        animate={isTransitioning ? { opacity: 0, scale: 1.05, filter: 'blur(10px)' } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          minHeight: '100vh',
          background: 'transparent',
          color: '#ffffff',
          fontFamily: fonts.body,
          paddingBottom: '8rem',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        
        {/* BACKGROUND OVERLAYS (Noise, Gradients, Particles) */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
          {/* Animated Light Orbs */}
          <motion.div 
            animate={{ x: [0, 50, 0], y: [0, -30, 0] }} 
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            style={{
              position: 'absolute', top: '-10%', right: '-5%', width: '60vw', height: '60vw',
              background: `radial-gradient(circle, rgba(0, 210, 255, 0.05) 0%, transparent 60%)`,
              filter: 'blur(100px)',
            }} 
          />
          <motion.div 
            animate={{ x: [0, -40, 0], y: [0, 40, 0] }} 
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{
              position: 'absolute', top: '20%', left: '-10%', width: '50vw', height: '50vw',
              background: `radial-gradient(circle, rgba(0, 80, 255, 0.04) 0%, transparent 60%)`,
              filter: 'blur(100px)',
            }} 
          />
          
          {/* Floating Particles */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ y: p.initialY, opacity: p.initialOpacity }}
              animate={{ y: -100, opacity: 0 }}
              transition={{ duration: p.duration, repeat: Infinity, ease: "linear" }}
              style={{
                position: 'absolute',
                left: p.left,
                width: '2px', height: '2px',
                background: '#fff', borderRadius: '50%',
              }}
            />
          ))}

          {/* Subtle Noise & Grid Filter */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E"), linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`,
            backgroundSize: '150px 150px, 100px 100px, 100px 100px',
            maskImage: 'linear-gradient(to bottom, black 0%, transparent 90%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 90%)',
          }} />
        </div>

        <div 
          className="pt-[calc(6rem+env(safe-area-inset-top))] px-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] pb-[2rem] w-full max-w-[1200px]"
          style={{
            margin: '0 auto',
            position: 'relative',
            zIndex: 1,
          }}
        >
          
          {/* HERO SECTION */}
          <section 
            className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-[6rem] items-center mb-[4rem] lg:mb-[8rem]"
            style={{ minHeight: '60dvh' }}
          >
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div style={{ 
                display: 'flex', gap: '0.8rem', alignItems: 'center', 
                fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', 
                letterSpacing: '0.05em', marginBottom: '1.5rem',
                textTransform: 'uppercase'
              }}>
                {categoryData.breadcrumbs?.map((crumb, i) => (
                  <React.Fragment key={i}>
                    <span style={{ color: i === categoryData.breadcrumbs.length - 1 ? ACCENT : 'inherit' }}>
                      {crumb}
                    </span>
                    {i < categoryData.breadcrumbs.length - 1 && <span>/</span>}
                  </React.Fragment>
                ))}
              </div>

              <h1 style={{
                fontFamily: fonts.heading,
                fontSize: 'clamp(2rem, 5.5vw, 6rem)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
                marginBottom: '1.5rem',
                color: '#fff'
              }}>
                {categoryData.title}
              </h1>
              
              <p style={{
                fontSize: '1.15rem',
                color: 'rgba(255, 255, 255, 0.6)',
                fontWeight: 300,
                lineHeight: 1.6,
                marginBottom: '2.5rem',
                maxWidth: '90%'
              }}>
                {categoryData.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '3.5rem' }}>
                {categoryData.stats?.map((stat, i) => {
                  const StatIcon = IconMap[stat.iconName] || Circle;
                  return (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      padding: '0.6rem 1.2rem',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '100px',
                      fontSize: '0.85rem',
                      color: 'rgba(255,255,255,0.8)',
                      backdropFilter: 'blur(12px)',
                    }}>
                      <span style={{ color: ACCENT }}><StatIcon size={14} /></span>
                      {stat.text}
                    </div>
                  )
                })}
              </div>

              {categoryData.chapters && categoryData.chapters.length > 0 && (
                <motion.button
                  onClick={() => scrollToChapter(categoryData.chapters[0]?.id)}
                  whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(0, 210, 255, 0.15)' }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '1rem',
                    padding: '1.2rem 2.5rem',
                    background: '#ffffff', color: '#000000',
                    border: 'none', borderRadius: '100px',
                    fontWeight: 600, fontSize: '1rem',
                    cursor: 'pointer', transition: 'all 0.3s ease'
                  }}
                >
                  Start Exploring <ArrowRight size={18} />
                </motion.button>
              )}
            </motion.div>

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
          </section>

          {/* CURRICULUM LAYOUT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            
            {/* SEARCH BAR (⌘ K Style) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'relative', width: '100%', maxWidth: '800px' }}
            >
              <Search style={{ 
                position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255, 255, 255, 0.3)' 
              }} size={20} />
              <input 
                type="text"
                placeholder="Search Syllabus Lessons..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1.4rem 1.4rem 1.4rem 3.5rem',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '16px',
                  color: '#fff',
                  fontSize: '1.05rem',
                  fontWeight: 300,
                  outline: 'none',
                  transition: 'all 0.3s ease',
                }}
              />
              <div style={{
                position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)',
                padding: '0.4rem 0.6rem', background: 'rgba(255,255,255,0.05)', borderRadius: '6px',
                fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)'
              }}>
                ⌘ K
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 lg:gap-[6rem] items-start">
              
              {/* LEFT COLUMN: CHAPTERS */}
              <div className="flex flex-col gap-16 lg:gap-[8rem]">
                {categoryData.chapters.map((chapter) => (
                  <motion.section 
                    id={chapter.id}
                    key={chapter.id}
                    initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, margin: "-150px" }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    style={{ position: 'relative' }}
                  >
                    
                    {/* TEXTBOOK STYLE CHAPTER HEADER */}
                    <div className="mb-8 lg:mb-[4rem] relative pl-4 lg:pl-[2rem] border-l border-[rgba(255,255,255,0.1)]">
                      <div style={{
                        position: 'absolute', top: '-2rem', left: '-1rem',
                        fontFamily: fonts.heading, fontSize: 'clamp(5rem, 15vw, 10rem)', color: 'rgba(255,255,255,0.02)',
                        fontWeight: 700, lineHeight: 0.8, pointerEvents: 'none', zIndex: 0,
                        userSelect: 'none'
                      }}>
                        {chapter.number}
                      </div>

                      <div style={{ position: 'relative', zIndex: 1 }}>
                        <p style={{ 
                          fontFamily: fonts.body, fontSize: '0.85rem', color: ACCENT, 
                          letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.8rem'
                        }}>
                          Chapter {chapter.number}
                        </p>
                        <h2 style={{
                          fontFamily: fonts.heading, fontSize: '3.2rem', fontWeight: 400,
                          color: '#ffffff', marginBottom: '1rem', letterSpacing: '-0.02em', lineHeight: 1.1
                        }}>
                          {chapter.title}
                        </h2>
                        <p style={{
                          fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.5)', 
                          lineHeight: 1.6, fontWeight: 300, maxWidth: '90%'
                        }}>
                          {chapter.description}
                        </p>
                      </div>
                    </div>

                    {/* MODULES */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {chapter.modules.map((mod) => (
                        <ModuleCard 
                          key={mod.id} 
                          mod={mod} 
                          isExpanded={expandedModuleId === mod.id || (searchQuery.length > 1)}
                          onToggle={() => setExpandedModuleId(expandedModuleId === mod.id ? null : mod.id)}
                          handleRouting={handleRouting}
                          categorySlug={categorySlug}
                        />
                      ))}
                    </div>
                  </motion.section>
                ))}
                
                {categoryData.chapters.length === 0 && (
                   <div style={{ textAlign: 'center', padding: '6rem 0', color: 'rgba(255,255,255,0.3)', fontWeight: 300 }}>
                     No results found for "{searchQuery}".
                   </div>
                )}
              </div>

              {/* RIGHT COLUMN: STICKY NAVIGATION */}
              <motion.aside 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="hidden lg:block"
                style={{ position: 'sticky', top: '8rem' }}
              >
                <div style={{ paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '1.5rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 500, color: '#fff', letterSpacing: '-0.01em' }}>
                    {categoryData.title}
                  </h4>
                </div>
                
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {categoryData.chapters.map((chapter) => (
                    <div key={`nav-${chapter.id}`}>
                      <div 
                        onClick={() => scrollToChapter(chapter.id)}
                        style={{ 
                          fontSize: '0.85rem', color: activeSection === chapter.id ? ACCENT : 'rgba(255,255,255,0.4)', 
                          textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.8rem', cursor: 'pointer',
                          transition: 'color 0.2s'
                        }}
                      >
                        Chapter {chapter.number}
                      </div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        {chapter.modules.map((mod) => (
                          <li 
                            key={`nav-${mod.id}`}
                            onClick={() => setExpandedModuleId(mod.id)}
                            style={{
                              fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', cursor: 'pointer',
                              display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.color = '#fff'}
                            onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
                          >
                            <div style={{ width: '4px', height: '4px', background: 'rgba(255,255,255,0.2)', borderRadius: '50%' }} />
                            {mod.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </nav>
              </motion.aside>

            </div>
          </div>
        </div>
      </motion.main>
      <Footer />
    </div>
  );
}

// ============================================================================
// MODULE CARD
// ============================================================================
function ModuleCard({ mod, isExpanded, onToggle, handleRouting, categorySlug }) {
  const [isHovered, setIsHovered] = useState(false);
  const ModIcon = IconMap[mod.iconName] || BookOpen;

  const renderProgressBar = (percentage) => {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <div style={{ width: '60px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: `${percentage}%`, height: '100%', background: percentage === 100 ? '#fff' : ACCENT }} />
        </div>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: percentage === 100 ? '#fff' : ACCENT, width: '30px' }}>
          {percentage}%
        </span>
      </div>
    );
  };

  return (
    <motion.div
      layout
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); }}
      initial={{ borderRadius: '16px' }}
      animate={{ 
        background: isExpanded ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.015)',
        borderColor: isExpanded ? 'rgba(0, 210, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)',
      }}
      whileHover={!isExpanded ? { 
        y: -2,
        background: 'rgba(255, 255, 255, 0.03)',
        borderColor: 'rgba(255, 255, 255, 0.15)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
      } : {}}
      style={{
        border: '1px solid',
        overflow: 'hidden',
        transition: 'border-color 0.4s ease, background 0.4s ease',
      }}
    >
      <motion.div 
        layout="position"
        onClick={onToggle}
        className="grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_auto] gap-4 md:gap-[1.5rem] items-center"
        style={{
          padding: '1.5rem',
          cursor: isExpanded ? 'default' : 'pointer',
        }}
      >
        <motion.div 
          animate={{ scale: isExpanded ? 1.05 : 1 }}
          style={{
            width: '48px', height: '48px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: isHovered || isExpanded ? `0 0 20px rgba(0,210,255,0.15)` : 'none',
            transition: 'all 0.3s ease'
          }}
        >
          <ModIcon size={20} color={ACCENT} />
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 500, color: '#fff', letterSpacing: '-0.01em' }}>
            {mod.title}
          </h3>
          <div style={{ display: 'flex', gap: '1.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginTop: '0.2rem' }}>
            <span>{mod.termCount} Lessons</span>
            <span>{mod.readTime}</span>
          </div>
        </div>

        <div className="col-span-2 md:col-span-1 flex items-center justify-between md:justify-end gap-6 mt-2 md:mt-0 w-full md:w-auto">
          {renderProgressBar(mod.progress)}
          
          <motion.div 
            animate={{ rotate: isExpanded ? 90 : 0, x: isHovered && !isExpanded ? 4 : 0 }} 
            transition={springAnim}
          >
            <ChevronRight size={20} color={isHovered || isExpanded ? '#fff' : 'rgba(255,255,255,0.3)'} strokeWidth={1.5} />
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={springAnim}
          >
            <div className="px-4 pb-4 md:px-8 md:pb-8">
              <div style={{ height: '1px', width: '100%', background: 'rgba(255,255,255,0.05)', marginBottom: '1rem' }} />
              
              <motion.div 
                variants={listVariants}
                initial="hidden"
                animate="visible"
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                {mod.terminologies.map((term) => (
                  <motion.div key={term.slug} variants={itemVariants}>
                    <TerminologyRow term={term} handleRouting={handleRouting} categorySlug={categorySlug} />
                  </motion.div>
                ))}
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ============================================================================
// ELEGANT TERMINOLOGY ROW
// ============================================================================
function TerminologyRow({ term, handleRouting, categorySlug }) {
  const [isHovered, setIsHovered] = useState(false);

  const renderStatus = (status) => {
    if (status === 'completed') {
      return (
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: ACCENT, fontSize: '0.85rem' }}>
          <CheckCircle2 size={16} strokeWidth={2} /> Completed
        </span>
      );
    }
    if (status === 'reading') {
      return (
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff', fontSize: '0.85rem' }}>
          <BookMarked size={16} strokeWidth={1.5} /> Reading...
        </span>
      );
    }
    return (
      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.2)', fontSize: '0.85rem' }}>
        <Circle size={16} strokeWidth={2} /> Start
      </span>
    );
  };

    return (
      <motion.div
        onClick={() => handleRouting(`/terminologies/${categorySlug}/${term.slug}`)}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="flex flex-col md:grid md:grid-cols-[1fr_auto_auto_auto_auto] gap-2 md:gap-[2.5rem] items-stretch md:items-center py-4 px-2 md:padding-[1.2rem_1rem]"
        style={{
          cursor: 'pointer',
          borderBottom: '1px solid rgba(255,255,255,0.02)',
          borderRadius: '8px',
        }}
        whileHover={{ background: 'rgba(255,255,255,0.02)' }}
      >
        {/* Title and Chevron on Mobile */}
        <div className="flex justify-between items-center w-full">
          <span style={{ 
            fontSize: '1.05rem', fontWeight: 400,
            color: isHovered ? '#fff' : 'rgba(255,255,255,0.85)',
            transition: 'all 0.3s ease'
          }}>
            {term.title}
          </span>
          <div className="block md:hidden">
            <ArrowRight size={16} color={ACCENT} />
          </div>
        </div>
  
        {/* Metadata row (Mobile-only) */}
        <div className="flex flex-wrap gap-3 items-center text-[0.8rem] text-[rgba(255,255,255,0.45)] mt-1 md:hidden">
          <span>{term.time}</span>
          <span className="text-[rgba(255,255,255,0.15)]">•</span>
          <span style={{ 
            color: term.difficulty.includes('Advanced') ? '#ff4b4b' : 
                   term.difficulty.includes('Medium') ? '#ffd166' : 
                   ACCENT,
            fontWeight: 500
          }}>
            {term.difficulty}
          </span>
          <span className="text-[rgba(255,255,255,0.15)]">•</span>
          <div>
            {renderStatus(term.status)}
          </div>
        </div>
  
        {/* Desktop-only columns */}
        <div className="hidden md:block text-[0.85rem] text-[rgba(255,255,255,0.4)] min-w-[40px]">
          {term.time}
        </div>
  
        <div className="hidden md:block text-[0.85rem] min-w-[80px] opacity-80" style={{ 
          color: term.difficulty.includes('Advanced') ? '#ff4b4b' : 
                 term.difficulty.includes('Medium') ? '#ffd166' : 
                 ACCENT 
        }}>
          {term.difficulty}
        </div>
  
        <div className="hidden md:block" style={{ width: '100px' }}>
          {renderStatus(term.status)}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -8 }}
          transition={{ duration: 0.2 }}
          className="hidden md:flex w-[20px] justify-end"
        >
          <ArrowRight size={18} color={ACCENT} />
        </motion.div>
      </motion.div>
    );
}
