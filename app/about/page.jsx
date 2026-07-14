'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useSpring, useTransform } from 'framer-motion';
import { FileText, Video, Book, Brain, LayoutDashboard, Activity, Layers, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
// BirdHero3D removed for lightweight performance on low-end hardware

const ACCENT = '#00d2ff';
const SLOW_EASE = [0.16, 1, 0.3, 1];

// A reusable component for gentle scroll reveals
const Reveal = ({ children, delay = 0, yOffset = 40 }) => (
  <motion.div
    initial={{ opacity: 0, y: yOffset, filter: 'blur(10px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 1.2, ease: SLOW_EASE, delay }}
  >
    {children}
  </motion.div>
);

const CosmicBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const springConfig = { damping: 30, stiffness: 40, mass: 0.8 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize between -1 and 1
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Generate distant stars once
  const distantStars = React.useMemo(() => {
    let seed = 42;
    const random = () => { const x = Math.sin(seed++) * 10000; return x - Math.floor(x); };
    return Array.from({ length: 300 }).map(() => ({
      x: random() * 100, y: random() * 100, r: random() * 1 + 0.3, opacity: random() * 0.4 + 0.1
    }));
  }, []);

  // Generate dust particles
  const dustParticles = React.useMemo(() => {
    let seed = 100;
    const random = () => { const x = Math.sin(seed++) * 10000; return x - Math.floor(x); };
    return Array.from({ length: 60 }).map(() => ({
      x: random() * 100, y: random() * 100, r: random() * 1.5 + 0.5, opacity: random() * 0.2 + 0.05, delay: random() * 5
    }));
  }, []);

  // Layer transforms based on mouse (parallax)
  const layer2X = useTransform(mouseX, [-1, 1], [5, -5]);
  const layer2Y = useTransform(mouseY, [-1, 1], [5, -5]);
  
  const layer3X = useTransform(mouseX, [-1, 1], [15, -15]);
  const layer3Y = useTransform(mouseY, [-1, 1], [15, -15]);

  const layer4X = useTransform(mouseX, [-1, 1], [30, -30]);
  const layer4Y = useTransform(mouseY, [-1, 1], [30, -30]);

  return (
    <div style={{ position: 'fixed', inset: -50, zIndex: 0, overflow: 'hidden', background: '#020306', pointerEvents: 'none' }}>
      {/* Layer 1: Base Deep Space Gradient */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, #080c17 0%, #020306 100%)' }} />
      
      {/* Layer 2: Distant Stars */}
      <motion.svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', x: layer2X, y: layer2Y }}>
        {distantStars.map((s, i) => (
          <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#fff" opacity={s.opacity} />
        ))}
      </motion.svg>

      {/* Layer 3: Soft Nebulas */}
      <motion.div style={{ position: 'absolute', inset: 0, x: layer3X, y: layer3Y }}>
        <div style={{ position: 'absolute', top: '5%', left: '15%', width: '70vw', height: '70vw', background: 'radial-gradient(circle, rgba(70,30,150,0.04) 0%, transparent 60%)', filter: 'blur(80px)', transform: 'rotate(-15deg)' }} />
        <div style={{ position: 'absolute', bottom: '5%', right: '5%', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(0,210,255,0.03) 0%, transparent 60%)', filter: 'blur(100px)' }} />
        <div style={{ position: 'absolute', top: '40%', left: '-10%', width: '50vw', height: '50vw', background: 'radial-gradient(circle, rgba(100,50,200,0.02) 0%, transparent 70%)', filter: 'blur(90px)' }} />
      </motion.div>

      {/* Layer 4: Cosmic Dust */}
      <motion.svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', x: layer4X, y: layer4Y }}>
        {dustParticles.map((s, i) => (
          <motion.circle 
            key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#fff" 
            animate={{ opacity: [s.opacity, s.opacity + 0.2, s.opacity] }} 
            transition={{ duration: 5, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
            style={{ filter: 'blur(1px)' }}
          />
        ))}
      </motion.svg>
    </div>
  );
};

const MedicleConstellation = () => {
  // Complex node coordinates forming an abstract, upward-trending clinical journey
  const nodes = [
    // Main concepts (The bright stars)
    { id: 'theory', x: 25, y: 65, label: 'Theory', main: true },
    { id: 'flashcards', x: 40, y: 45, label: 'Flashcards', main: true },
    { id: 'clinical', x: 55, y: 70, label: 'Clinical Cases', main: true },
    { id: 'progress', x: 70, y: 35, label: 'Progress', main: true },
    { id: 'reasoning', x: 82, y: 60, label: 'Reasoning', main: true },
    { id: 'clinician', x: 92, y: 45, label: 'Confident Clinician', main: true },
    
    // Abstract nodes (The faint background web)
    { id: 'n1', x: 18, y: 35 }, { id: 'n2', x: 22, y: 80 },
    { id: 'n3', x: 32, y: 25 }, { id: 'n4', x: 45, y: 55 },
    { id: 'n5', x: 48, y: 28 }, { id: 'n6', x: 38, y: 85 },
    { id: 'n7', x: 62, y: 88 }, { id: 'n8', x: 60, y: 50 },
    { id: 'n9', x: 75, y: 22 }, { id: 'n10', x: 88, y: 28 },
    { id: 'n11', x: 85, y: 82 }, { id: 'n12', x: 96, y: 68 },
    { id: 'n13', x: 12, y: 50 }, { id: 'n14', x: 35, y: 65 },
    { id: 'n15', x: 72, y: 75 }
  ];

  // Connection pairs
  const edges = [
    // Main path (Thick lines)
    ['theory', 'flashcards'], ['flashcards', 'clinical'], 
    ['clinical', 'progress'], ['progress', 'reasoning'], 
    ['reasoning', 'clinician'],
    
    // Web paths (Faint lines)
    ['n13', 'theory'], ['theory', 'n1'], ['theory', 'n2'], ['theory', 'n14'],
    ['n1', 'n3'], ['n1', 'flashcards'], ['n2', 'n6'], ['n14', 'clinical'],
    ['flashcards', 'n3'], ['flashcards', 'n4'], ['flashcards', 'n5'],
    ['n4', 'clinical'], ['n4', 'n8'], ['n5', 'n9'],
    ['clinical', 'n6'], ['clinical', 'n7'], ['clinical', 'n8'],
    ['n8', 'progress'], ['progress', 'n9'], ['progress', 'n5'],
    ['n7', 'n15'], ['n15', 'reasoning'], ['n7', 'n11'], ['reasoning', 'n11'],
    ['n9', 'n10'], ['n10', 'clinician'], ['n11', 'clinician'], ['clinician', 'n12']
  ];

    return (
      <div className="px-4 py-16 flex flex-col items-center justify-center w-full max-w-[1100px] self-center relative">
        <Reveal>
          <div className="relative w-full lg:h-[550px] bg-transparent overflow-visible flex flex-col">

            {/* Immersive Text Overlay (Left Side) */}
            <div className="relative lg:absolute lg:top-[80px] lg:left-[60px] z-20 pointer-events-none mb-12 lg:mb-0 text-center lg:text-left">
              <h3 style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)', fontFamily: 'Cormorant Garamond', color: '#ffffff', marginBottom: '5px', letterSpacing: '0.02em', textShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>Your Learning,</h3>
              <h3 style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)', fontFamily: 'Cormorant Garamond', color: '#00d2ff', textShadow: '0 0 20px rgba(0,210,255,0.4)' }}>Connected.</h3>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginTop: '20px', lineHeight: 1.6, textShadow: '0 2px 4px rgba(0,0,0,0.8)', margin: '20px auto 0' }} className="max-w-[280px] md:max-w-[450px] lg:max-w-[280px]">
                In Medicle, every concept is a node in a vast network. As you learn, the connections strengthen, transforming isolated facts into a complete clinical picture.
              </p>
            </div>

            {/* Constellation Container */}
            <div className="relative w-full h-[320px] sm:h-[450px] lg:h-[550px] bg-transparent overflow-visible">

          {/* Constellation Lines */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
            {edges.map((edge, i) => {
              const p1 = nodes.find(n => n.id === edge[0]);
              const p2 = nodes.find(n => n.id === edge[1]);
              const isMain = p1.main && p2.main;
              return (
                <motion.line 
                  key={i}
                  x1={`${p1.x}%`} y1={`${p1.y}%`} x2={`${p2.x}%`} y2={`${p2.y}%`}
                  stroke={isMain ? "rgba(0,210,255,0.6)" : "rgba(255,255,255,0.15)"}
                  strokeWidth={isMain ? 2 : 0.5}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: isMain ? 1.5 : 2.5, delay: isMain ? 0.2 : 0.5 + Math.random() }}
                  style={{ filter: isMain ? 'drop-shadow(0 0 6px rgba(0,210,255,0.6))' : 'none' }}
                />
              )
            })}
          </svg>

          {/* Constellation Nodes */}
          {nodes.map((node, i) => (
            <div key={i} style={{ position: 'absolute', top: `${node.y}%`, left: `${node.x}%`, transform: 'translate(-50%, -50%)', zIndex: 10 }}>
              {node.main ? (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 1.3 }}
                  transition={{ delay: 0.5 + (node.x * 0.01) }}
                  style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                  <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 2 + Math.random(), repeat: Infinity }} style={{ position: 'absolute', width: '28px', height: '28px', background: 'radial-gradient(circle, rgba(0,210,255,0.9) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(3px)' }} />
                  <div style={{ width: node.id === 'clinician' ? '8px' : '6px', height: node.id === 'clinician' ? '8px' : '6px', background: '#ffffff', borderRadius: '50%', boxShadow: '0 0 10px #ffffff, 0 0 20px #00d2ff', zIndex: 2 }} />
                  
                  <div style={{ 
                    position: 'absolute', 
                    top: node.y > 50 ? '20px' : '-28px', 
                    whiteSpace: 'nowrap', 
                    color: 'rgba(255,255,255,0.95)', 
                    fontSize: node.id === 'clinician' ? '0.95rem' : '0.8rem', 
                    fontWeight: node.id === 'clinician' ? 600 : 400, 
                    textShadow: '0 2px 8px rgba(0,0,0,0.8), 0 0 10px rgba(0,210,255,0.5)',
                    pointerEvents: 'none'
                  }}>
                    {node.label}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 1 + Math.random() }}
                  style={{ width: '3px', height: '3px', background: 'rgba(255,255,255,0.7)', borderRadius: '50%', boxShadow: '0 0 6px rgba(255,255,255,0.5)' }}
                />
              )}
            </div>
          ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
};
const AboutPage = () => {
  return (
    <div style={{
      background: 'transparent',
      minHeight: '100vh',
      color: '#ffffff',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      overflowX: 'hidden',
    }}>
      <CosmicBackground />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; background-color: #020306; }
        body { background-color: transparent; }
        h1, h2, h3 { font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; letter-spacing: -0.01em; line-height: 1.15; color: #f8f9fa; }
        h1 { font-size: clamp(3.2rem, 8vw, 5.5rem); }
        h2 { font-size: clamp(2.4rem, 6vw, 4rem); }
        p { line-height: 1.9; font-weight: 300; font-size: clamp(1.1rem, 2.5vw, 1.25rem); color: rgba(255, 255, 255, 0.85); margin-bottom: 1.8rem; }
        
        .story-section { padding: 8rem 2rem; position: relative; max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; z-index: 10; }
        .quote-block { font-family: 'Cormorant Garamond', Georgia, serif; font-size: clamp(2.2rem, 5vw, 3.2rem); font-style: italic; color: #f8f9fa; line-height: 1.2; margin: 4rem 0; text-align: center; }
      `}</style>

      <Navbar />

      {/* SECTION 1: HERO */}
      <section 
        className="pt-[calc(6rem+env(safe-area-inset-top))] px-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pb-12"
        style={{ position: 'relative', minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 w-full max-w-[1400px] items-center">
          
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.4, ease: SLOW_EASE }}
            style={{ textAlign: 'left', zIndex: 20 }}
          >
            <h1 style={{ 
              marginBottom: '2rem', 
              fontSize: 'clamp(4rem, 6vw, 6rem)', 
              lineHeight: 1.05,
              textShadow: '0 4px 20px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <span style={{ color: '#ffffff', fontWeight: 400 }}>Every great</span>
              <span style={{ color: '#ffffff', fontWeight: 400 }}>idea,</span>
              <span style={{ color: '#00d2ff', fontStyle: 'italic', textShadow: '0 0 30px rgba(0,210,255,0.4)', marginTop: '0.2rem' }}>begins with a simple frustration.</span>
            </h1>
            
            <p style={{ maxWidth: '450px', marginBottom: '4rem', fontSize: '1.1rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.7)' }}>
              We didn't wake up one day and decide to build a learning platform. It started with something every ASLP student experiences.
            </p>

            <a href="#story" style={{ 
              display: 'inline-flex', alignItems: 'center', gap: '1rem', 
              fontSize: '0.75rem', letterSpacing: '0.15em', 
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.9)', 
              fontWeight: 600, textDecoration: 'none'
            }}>
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)' }}>
                ↓
              </span>
              READ OUR STORY.
            </a>
          </motion.div>

          {/* Right: Static Constellation Bird Fallback (No CPU/GPU Overhead) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 2, delay: 0.3, ease: SLOW_EASE }}
            className="h-[300px] sm:h-[450px] md:h-[600px] lg:h-[800px] lg:ml-[-5%] w-full relative flex items-center justify-center"
          >
            <div style={{ width: '100%', height: '100%', transform: 'scale(1.1)' }} className="flex items-center justify-center">
              <img 
                src="/constellation_bird_hero.jpg" 
                alt="Medicle Bird Constellation" 
                className="max-w-full max-h-full object-contain opacity-80 mix-blend-screen"
                style={{
                  filter: 'drop-shadow(0 0 25px rgba(0, 210, 255, 0.25))'
                }}
              />
            </div>
          </motion.div>

        </div>
      </section>

      <div id="story">
        {/* SECTION 2: THE REALITY */}
        <section className="story-section">
          {/* Scattered, disconnected nodes */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.3, zIndex: -1 }}>
            <motion.circle cx="10%" cy="20%" r="2" fill="#fff" animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
            <motion.circle cx="80%" cy="40%" r="1.5" fill="#fff" animate={{ y: [0, 30, 0], opacity: [0.1, 0.4, 0.1] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }} />
            <motion.circle cx="20%" cy="80%" r="2.5" fill="#fff" animate={{ x: [0, 20, 0], opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }} />
            <motion.circle cx="90%" cy="85%" r="1" fill="#fff" animate={{ x: [0, -15, 0], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 3 }} />
          </svg>
          <Reveal>
            <h2 style={{ marginBottom: '3rem', textAlign: 'center' }}>The Reality</h2>
            <p>
              Imagine a group of friends studying together the night before an exam.
            </p>
            <p>
              One friend is scrolling through a massive PDF textbook. Another is trying to decipher someone's handwritten notes. Someone recommends a YouTube video that kind of explains the topic. Someone else shares a faded notebook passed down from seniors.
            </p>
            <p>
              One person is just staring at ninety PowerPoint slides.
            </p>
            <p>
              Everyone is studying the exact same subject. Yet everyone is studying from somewhere completely different.
            </p>
            <p style={{ marginTop: '3rem', fontWeight: 400, color: '#ffffff' }}>
              There is information everywhere. But nowhere that truly connects everything.
            </p>
          </Reveal>
        </section>

        {/* SECTION 3: THE QUESTIONS WE KEPT ASKING */}
        <section className="story-section" style={{ maxWidth: '1000px', padding: '12rem 2rem' }}>
          <Reveal>
            <p style={{ textAlign: 'center', marginBottom: '4rem' }}>
              Sitting in those study groups, the same questions kept coming up over and over again.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
              <motion.div className="quote-block" style={{ textAlign: 'left', marginLeft: '5%', margin: '0' }}>
                "Where should I study this topic from?"
              </motion.div>
              <motion.div className="quote-block" style={{ textAlign: 'right', marginRight: '5%', color: 'rgba(255,255,255,0.7)', margin: '0' }}>
                "Which book explains this best?"
              </motion.div>
              <motion.div className="quote-block" style={{ textAlign: 'center', margin: '0' }}>
                "Is this actually enough for the exams?"
              </motion.div>
              <motion.div className="quote-block" style={{ textAlign: 'left', marginLeft: '10%', color: 'rgba(255,255,255,0.7)', margin: '0' }}>
                "Where do I practice clinical cases?"
              </motion.div>
              <motion.div className="quote-block" style={{ textAlign: 'center', margin: '0' }}>
                "Why are my flashcards on one website and my notes somewhere else?"
              </motion.div>
              <motion.div className="quote-block" style={{ textAlign: 'right', marginRight: '10%', margin: '0' }}>
                "Why do I understand the theory but struggle with real cases?"
              </motion.div>
            </div>
          </Reveal>
        </section>

        {/* SECTION 4: THE REAL PROBLEM */}
        <section className="story-section">
          {/* Isolated node drifting away */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.4, zIndex: -1 }}>
            <motion.circle cx="45%" cy="50%" r="2" fill="#00d2ff" style={{ filter: 'blur(2px)' }} />
            <motion.circle cx="48%" cy="48%" r="1.5" fill="#fff" opacity="0.3" />
            <motion.circle cx="46%" cy="53%" r="1" fill="#fff" opacity="0.2" />
            <motion.circle 
              cx="55%" cy="45%" r="3" fill="#fff" 
              animate={{ cx: ["55%", "65%"], cy: ["45%", "35%"], opacity: [0.8, 0] }} 
              transition={{ duration: 10, repeat: Infinity, ease: 'easeOut' }} 
              style={{ filter: 'drop-shadow(0 0 4px #00d2ff)' }}
            />
          </svg>
          <Reveal>
            <h2 style={{ marginBottom: '3rem' }}>The Real Problem</h2>
            <p>
              The problem was never a lack of resources.
            </p>
            <p>
              There are already great books. Huge PDFs. Incredible YouTube channels. Detailed research papers and thorough lecture slides.
            </p>
            <p>
              The real problem was that nothing felt connected.
            </p>
            <p>
              We realized we were spending more time searching for the right materials than actually learning from them. And worse, we were just memorizing isolated pieces of information without understanding how everything related to a real patient.
            </p>
          </Reveal>
        </section>

        {/* FLOW DIAGRAM MOVED UP HERE */}
        <section style={{ padding: '0 2rem', display: 'flex', justifyContent: 'center' }}>
          <MedicleConstellation />
        </section>

        {/* SECTION 5: THE MOMENT MEDICLE WAS BORN */}
        <section className="story-section" style={{ padding: '12rem 2rem 4rem' }}>
          <Reveal>
            <p>
              One evening, while studying together surrounded by open tabs and scattered notes, we asked ourselves a simple question.
            </p>
            <div className="quote-block" style={{ margin: '4rem 0', color: '#ffffff', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>
              "What if everything we needed existed in one place?"
            </div>
            <p>
              Not just notes. Not just flashcards. Not just clinical cases.
            </p>
            <p style={{ fontWeight: 400, color: '#ffffff' }}>
              Everything. Connected.
            </p>
            <p style={{ marginTop: '3rem' }}>
              That single conversation slowly became Medicle.
            </p>
          </Reveal>
        </section>

        {/* SECTION 6: WHAT MEDICLE REALLY IS */}
        <section className="story-section">
          {/* Neural Pathway / Knowledge Network */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.25, zIndex: -1 }}>
            <motion.path 
              d="M 20% 80% Q 40% 50% 80% 20%" 
              fill="none" stroke="#fff" strokeWidth="0.5"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 3, ease: 'easeInOut' }}
            />
            <motion.path 
              d="M 20% 80% Q 50% 70% 70% 90%" 
              fill="none" stroke="#00d2ff" strokeWidth="0.5"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 3, delay: 0.5, ease: 'easeInOut' }}
            />
            <motion.circle cx="20%" cy="80%" r="2" fill="#fff" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ duration: 1 }} />
            <motion.circle cx="80%" cy="20%" r="3" fill="#fff" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ duration: 1, delay: 2 }} style={{ filter: 'drop-shadow(0 0 6px #fff)' }} />
            <motion.circle cx="70%" cy="90%" r="2" fill="#00d2ff" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ duration: 1, delay: 2.5 }} />
          </svg>
          <Reveal>
            <h2 style={{ marginBottom: '3rem' }}>Building the Solution</h2>
            <p>
              We didn't want to build just another textbook. We wanted to build a way of thinking.
            </p>
            <p>
              In Medicle, every terminology connects to another. The flashcards reinforce what you've just read. The clinical cases take that theory and show you how to apply it. The diagnostic practice helps you develop pattern recognition. And the progress tracking simply keeps you moving forward.
            </p>
            <p>
              Everything exists to serve one purpose: helping you think like a clinician, not simply memorize definitions.
            </p>
          </Reveal>
        </section>

        {/* SECTION 7: WHAT WE BELIEVE */}
        <section className="story-section" style={{ textAlign: 'center', padding: '12rem 2rem' }}>
          {/* Subtle interconnected nodes shimmering */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.2, zIndex: -1 }}>
            <motion.polygon 
              points="30%,30% 70%,40% 60%,80% 20%,70%" 
              fill="none" stroke="#fff" strokeWidth="0.5" 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 4, ease: 'easeInOut' }}
            />
            <motion.circle cx="30%" cy="30%" r="1.5" fill="#fff" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 4, repeat: Infinity }} />
            <motion.circle cx="70%" cy="40%" r="1.5" fill="#fff" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} />
            <motion.circle cx="60%" cy="80%" r="1.5" fill="#00d2ff" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 3.5, repeat: Infinity, delay: 2 }} />
            <motion.circle cx="20%" cy="70%" r="1.5" fill="#fff" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 4.5, repeat: Infinity, delay: 1.5 }} />
          </svg>
          <Reveal>
            <h2 style={{ marginBottom: '4rem' }}>What We Believe</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <p style={{ margin: 0, fontWeight: 400, color: '#ffffff' }}>We believe understanding lasts longer than memorization.</p>
              <p style={{ margin: 0, fontWeight: 400, color: '#ffffff' }}>We believe confidence comes from practice.</p>
              <p style={{ margin: 0, fontWeight: 400, color: '#ffffff' }}>We believe learning should feel connected.</p>
              <p style={{ margin: 0, fontWeight: 400, color: '#ffffff' }}>We believe students deserve better learning tools.</p>
              <p style={{ margin: 0, fontWeight: 400, color: '#00d2ff', fontSize: '1.4rem' }}>We believe great clinicians are built one concept at a time.</p>
            </div>
          </Reveal>
        </section>

        {/* SECTION 8: LOOKING FORWARD */}
        <section className="story-section">
          {/* Upward trending constellation */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.3, zIndex: -1 }}>
            <motion.path 
              d="M 10% 90% L 30% 70% L 60% 75% L 85% 30%" 
              fill="none" stroke="#00d2ff" strokeWidth="0.5" strokeDasharray="2 4"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 4, ease: 'easeInOut' }}
            />
            <motion.circle cx="85%" cy="30%" r="3" fill="#fff" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 3.5 }} style={{ filter: 'drop-shadow(0 0 8px #00d2ff)' }} />
          </svg>
          <Reveal>
            <h2 style={{ marginBottom: '3rem' }}>Looking Forward</h2>
            <p>
              We hope that one day, students won't need to search across ten different resources just to learn one topic.
            </p>
            <p>
              We hope Medicle becomes the place where learning finally feels simple, connected, and meaningful.
            </p>
            <p>
              We are building the platform we wish existed when we started.
            </p>
          </Reveal>
        </section>

        {/* FINAL SECTION */}
        <section className="story-section" style={{ textAlign: 'center', paddingBottom: '16rem', paddingTop: '12rem' }}>
          <Reveal>
            <p>Maybe you're just beginning your journey.</p>
            <p>Maybe you're preparing for exams.</p>
            <p>Maybe you're already treating patients.</p>
            <p style={{ marginTop: '4rem' }}>Wherever you are, we're glad you're here.</p>
            <p style={{ fontWeight: 400, color: '#ffffff' }}>
              Because every confident clinician was once a confused student searching for the right place to start.
            </p>
            
            <div style={{ marginTop: '6rem' }}>
              <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Welcome to Medicle.</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: '#00d2ff', fontFamily: 'Cormorant Garamond', fontSize: '2rem', fontStyle: 'italic' }}>
                <span>Let's learn.</span>
                <span>Let's connect.</span>
                <span>Let's think like clinicians.</span>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
      
      <Footer />
    </div>
  );
};

export default AboutPage;