'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, BookOpen, Brain, Stethoscope, LineChart, Search, Target, CheckCircle2, Layers } from 'lucide-react';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
// NeuralHero3D removed for lightweight performance on low-end hardware

// Reusable scroll reveal component
const FadeIn = ({ children, delay = 0, y = 30, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Homepage() {
  const containerRef = useRef(null);
  const [isMedicleHovered, setIsMedicleHovered] = useState(false);

  return (
    <div 
      ref={containerRef}
      className="bg-[#050608] min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#00d2ff] selection:text-black"
    >
      <Navbar />

      <main className="relative w-full pb-32">
        {/* =========================================
            SECTION 1: HERO
        ========================================= */}
        <section 
          className="relative w-full min-h-[100vh] flex flex-col items-center pt-32 px-6"
        >
          {/* Layer 1: The Deep Canvas - Universe Image */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/universe2.jpg" 
              alt="Universe Background" 
              fill
              className="object-cover object-top opacity-80"
              priority
            />
            {/* Blending gradients to merge the image seamlessly into the #050608 background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/50 via-[#050608]/10 to-[#050608] z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_0%,rgba(5,6,8,0.9)_100%)] z-10" />
            {/* Targeted dark vignette specifically behind the constellation to make the glowing nodes pop */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,rgba(5,6,8,0.85)_0%,rgba(5,6,8,0)_45%)] z-10" />
          </div>
          {/* Layer 2: Blueprint Grid */}
          <div 
            className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.8) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.8) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
              maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)'
            }}
          />

          {/* TEXT CONTENT: Upper Center (Layer 7) */}
          <div className="relative z-20 w-full max-w-5xl mx-auto text-center flex flex-col items-center mt-8 mb-12">
            <FadeIn>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold tracking-tight text-white mb-8 leading-[1.15]">
                Every patient deserves a clinician who <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-500">
                  understands, not one who memorized.
                </span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
                Medicle brings terminology, clinical reasoning, and diagnostics into one connected ecosystem, teaching you how to think.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto px-4 sm:px-0">
                <Link href="/learn" className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="px-8 py-4 bg-white text-black rounded-full font-medium flex items-center justify-center gap-2 group text-lg shadow-[0_0_40px_rgba(255,255,255,0.1)] cursor-pointer w-full sm:w-auto"
                  >
                    Start Learning
                    <motion.span
                      className="inline-flex"
                      whileHover={{ rotate: [0, -20, 380, 360], x: [0, -2, 4, 0] }}
                      transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </motion.button>
                </Link>
                <Link href="/terminologies" className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ 
                      scale: 1.06, 
                      boxShadow: '0 0 30px rgba(0,210,255,0.2), inset 0 0 20px rgba(0,210,255,0.05)',
                      borderColor: 'rgba(0,210,255,0.5)',
                      color: '#00d2ff',
                    }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="px-8 py-4 bg-black/60 backdrop-blur-md text-white/80 rounded-full font-medium text-lg border border-white/15 cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.03)] hover:text-[#00d2ff] w-full sm:w-auto text-center justify-center"
                    style={{ textShadow: 'none', transition: 'text-shadow 0.3s ease' }}
                    onMouseEnter={(e) => { e.currentTarget.style.textShadow = '0 0 12px rgba(0,210,255,0.5)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.textShadow = 'none'; }}
                  >
                    Explore Terminologies
                  </motion.button>
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* ARTWORK: Centered/Offset Below */}
          <div className="relative z-10 w-full max-w-6xl mx-auto h-[300px] min-[480px]:h-[420px] md:h-[560px] xl:h-[700px] mt-4 flex items-center justify-center">
            {/* Layer 5: Moonlight Radial Glow */}
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
              style={{
                background: 'radial-gradient(circle, rgba(0, 210, 255, 0.05) 0%, rgba(0, 210, 255, 0) 70%)',
                filter: 'blur(40px)'
              }}
            />
            
            {/* Layer 6: Static Constellation Artwork (No CPU/GPU Overhead) */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <img 
                src="/constellation_neural_hero.jpg" 
                alt="Medicle Neural Constellation" 
                className="max-w-full max-h-full object-contain opacity-80 mix-blend-screen"
                style={{
                  filter: 'drop-shadow(0 0 35px rgba(0, 210, 255, 0.25))'
                }}
              />
            </div>
          </div>
          
          {/* Fading bottom edge into next section */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#050608] to-transparent z-30 pointer-events-none" />
        </section>


        {/* =========================================
            SECTION 2: THE REALITY
        ========================================= */}
        <section className="relative w-full py-32 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <span className="text-[#00d2ff] font-medium tracking-wide uppercase text-sm mb-4 block">The Reality Every Student Knows</span>
              <h2 className="text-3xl md:text-5xl font-semibold mb-8 leading-tight">
                Too many PDFs. Endless YouTube tutorials. WhatsApp notes.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-xl text-gray-400 font-light leading-relaxed">
                You have screenshots of textbooks on your phone and folders full of forgotten definitions. The pressure builds, exams approach, but true clinical understanding feels just out of reach.
              </p>
            </FadeIn>
          </div>
        </section>


        {/* =========================================
            SECTION 3: EVERYTHING SCATTERED
        ========================================= */}
        <section className="relative w-full py-24 px-6 overflow-hidden">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1 relative h-[400px] w-full rounded-2xl border border-white/5 bg-white/[0.02] p-8 flex flex-col justify-center overflow-hidden">
                  {/* Abstract visualization — blocks drift toward Medicle then get repelled */}
                  {/* YouTube — drifts toward the ball edge, stops, gets pushed back */}
                  <motion.div 
                    animate={{ 
                      x: [0, 20, 22, -8, 0],
                      y: [0, 15, 17, -6, 0],
                      rotate: [-6, -2, 0, -3, -6],
                      scale: isMedicleHovered ? 0.8 : [1, 1.02, 0.96, 1.01, 1],
                      opacity: isMedicleHovered ? 0.35 : 1,
                    }}
                    transition={{ 
                      duration: isMedicleHovered ? 0.4 : 6,
                      repeat: isMedicleHovered ? 0 : Infinity,
                      ease: "easeInOut",
                      times: [0, 0.4, 0.5, 0.7, 1],
                    }}
                    className="absolute top-12 left-12 w-32 h-12 bg-gradient-to-br from-red-500/20 to-transparent border border-red-500/30 rounded-lg flex items-center justify-center text-sm text-red-400 backdrop-blur-sm shadow-[0_0_25px_rgba(239,68,68,0.15)] z-20 pointer-events-none"
                  >
                    YouTube Video
                  </motion.div>
                  {/* PDF — drifts toward the ball edge, stops, gets pushed back */}
                  <motion.div 
                    animate={{ 
                      x: [0, -8, -10, 6, 0],
                      y: [0, -5, -6, 4, 0],
                      rotate: [6, 2, 0, 3, 6],
                      scale: isMedicleHovered ? 0.8 : [1, 1.02, 0.96, 1.01, 1],
                      opacity: isMedicleHovered ? 0.35 : 1,
                    }}
                    transition={{ 
                      duration: isMedicleHovered ? 0.4 : 7,
                      repeat: isMedicleHovered ? 0 : Infinity,
                      ease: "easeInOut",
                      times: [0, 0.4, 0.5, 0.7, 1],
                      delay: isMedicleHovered ? 0 : 1,
                    }}
                    className="absolute bottom-12 right-6 w-32 h-12 bg-gradient-to-br from-purple-500/20 to-transparent border border-purple-500/30 rounded-lg flex items-center justify-center text-sm text-purple-400 backdrop-blur-sm shadow-[0_0_25px_rgba(168,85,247,0.15)] z-20 pointer-events-none"
                  >
                    Random PDF
                  </motion.div>
                  {/* Medicle ball container to keep tooltip centered */}
                  <div style={{ position: 'relative', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10 }}>
                    {/* Tooltip Tag */}
                    <AnimatePresence>
                      {isMedicleHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.8 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 15, scale: 0.8 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          style={{
                            position: 'absolute',
                            bottom: '210px',
                            width: '280px',
                            background: 'rgba(12, 14, 24, 0.92)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            border: '1px solid rgba(0, 210, 255, 0.25)',
                            boxShadow: '0 15px 35px rgba(0, 210, 255, 0.12)',
                            borderRadius: '12px',
                            padding: '10px 14px',
                            fontSize: '0.78rem',
                            fontWeight: '550',
                            color: '#ffffff',
                            textAlign: 'center',
                            lineHeight: 1.45,
                            pointerEvents: 'none',
                            zIndex: 50
                          }}
                        >
                          Everything you need to Ace your exams and become a good clinician at one place.
                          {/* Triangle Pointer */}
                          <div style={{
                            position: 'absolute',
                            bottom: '-6px',
                            left: '50%',
                            transform: 'translateX(-50%) rotate(45deg)',
                            width: '10px',
                            height: '10px',
                            background: 'rgba(12, 14, 24, 0.92)',
                            borderRight: '1px solid rgba(0, 210, 255, 0.25)',
                            borderBottom: '1px solid rgba(0, 210, 255, 0.25)',
                          }} />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Medicle ball — subtle breathing pulse when resting, zoomed on hover */}
                    <motion.div 
                      onMouseEnter={() => setIsMedicleHovered(true)}
                      onMouseLeave={() => setIsMedicleHovered(false)}
                      animate={isMedicleHovered ? {
                        scale: 1.25,
                        boxShadow: '0 0 100px rgba(0,210,255,0.45)',
                        borderColor: 'rgba(0,210,255,0.6)'
                      } : {
                        scale: [1, 1.06, 1],
                        boxShadow: [
                          '0 0 50px rgba(0,210,255,0.1)',
                          '0 0 80px rgba(0,210,255,0.2)',
                          '0 0 50px rgba(0,210,255,0.1)',
                        ],
                        borderColor: 'rgba(0,210,255,0.3)'
                      }}
                      transition={{ 
                        duration: isMedicleHovered ? 0.35 : 4,
                        repeat: isMedicleHovered ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-48 h-48 bg-gradient-to-br from-[#00d2ff]/20 to-transparent rounded-full border flex items-center justify-center cursor-pointer transition-colors duration-300"
                    >
                      <span className="text-[#00d2ff] font-medium text-lg tracking-wide">Medicle</span>
                    </motion.div>
                  </div>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 0.8 }}
                    className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(0,210,255,0.05)_0%,transparent_70%)]"
                  />
                </div>
                
                <div className="order-1 lg:order-2">
                  <h2 className="text-3xl md:text-4xl font-semibold mb-6">Right now, your learning is scattered.</h2>
                  <p className="text-xl text-gray-400 font-light leading-relaxed mb-6">
                    You read a definition, search Google for an example, watch a video for a demonstration, and use another app for flashcards. 
                  </p>
                  <p className="text-xl text-gray-300 font-light leading-relaxed">
                    Then, you discover Medicle. Suddenly, <span className="text-white font-medium">everything becomes connected.</span>
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>


        {/* =========================================
            SECTION 4: TERMINOLOGIES
        ========================================= */}
        <section className="relative w-full py-32 px-6 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent">
          <div className="max-w-5xl mx-auto text-center mb-16">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-semibold mb-6">Don't just memorize definitions. <br/>Explore concepts.</h2>
              <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
                In Medicle, terminologies aren't static lists. They are living networks. Every topic connects to related disorders, diagnostics, and anatomy. You don't just read—you explore.
              </p>
            </FadeIn>
          </div>
          
          <FadeIn delay={0.2}>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="max-w-4xl mx-auto relative group cursor-pointer"
            >
              {/* Premium Background Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#00d2ff]/30 via-purple-500/30 to-[#00d2ff]/30 rounded-[1.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative p-[1px] rounded-2xl bg-gradient-to-b from-white/15 via-white/5 to-transparent overflow-hidden">
                {/* Inner background with subtle glassmorphism */}
                <div className="bg-[#050608]/90 backdrop-blur-xl rounded-[15px] p-8 md:p-10 border border-white/5 relative overflow-hidden">
                  
                  {/* Subtle inner grid/noise or gradient */}
                  <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-[#00d2ff]/15 rounded-full blur-[80px] pointer-events-none" />

                  <div className="flex flex-col md:flex-row gap-6 md:items-start mb-8 relative z-10">
                    <div className="w-14 h-14 shrink-0 rounded-xl bg-gradient-to-br from-[#00d2ff]/20 to-[#00d2ff]/5 border border-[#00d2ff]/30 flex items-center justify-center text-[#00d2ff] shadow-[0_0_30px_rgba(0,210,255,0.2)]">
                      <BookOpen className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                        Sensorineural Hearing Loss
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-[#00d2ff]/80 uppercase tracking-wider font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00d2ff] animate-pulse" />
                        Terminology Category: Hearing Disorders
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed mb-8 relative z-10">
                    Hearing loss resulting from damage to the inner ear (cochlea) or the auditory nerve pathways to the brain. Unlike conductive hearing loss, it is typically permanent and affects both the volume and clarity of sound.
                  </p>
                  
                  <div className="flex gap-3 flex-wrap relative z-10">
                    {['Presbycusis', 'Ototoxicity', 'Cochlear Implant'].map((tag, i) => (
                      <span key={i} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </FadeIn>
        </section>


        {/* =========================================
            SECTION 5: FLASHCARDS
        ========================================= */}
        <section className="relative w-full py-32 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div>
                <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                  "I studied this yesterday.<br/>Why did I forget it today?"
                </h2>
                <p className="text-xl text-gray-400 font-light leading-relaxed mb-6">
                  Because remembering matters more than rereading. Medicle uses spaced repetition and active recall to ensure that the knowledge you gain today is the knowledge you keep for clinical practice tomorrow.
                </p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2} className="relative h-[350px] flex items-center justify-center w-full" style={{ perspective: "1200px" }}>
              <motion.div 
                animate={{ rotateY: [0, -180, -180, 0, 0] }}
                transition={{ 
                  duration: 7, 
                  repeat: Infinity, 
                  times: [0, 0.25, 0.5, 0.75, 1],
                  ease: [0.34, 1.56, 0.64, 1] // Custom spring-like jiggly ease
                }}
                className="relative w-full max-w-sm aspect-[4/3] cursor-pointer group"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* FRONT OF CARD */}
                <div 
                  className="absolute inset-0 rounded-[2rem] p-8 flex flex-col justify-center items-center text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden" 
                  style={{ 
                    backfaceVisibility: "hidden",
                    background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.03) 100%)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    boxShadow: "inset 0 1px 1px rgba(255,255,255,0.2), 0 20px 40px rgba(0,0,0,0.5)"
                  }}
                >
                  {/* Glossy highlight */}
                  <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-[2rem] pointer-events-none" />
                  
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 drop-shadow-md">Question</span>
                  <h3 className="text-2xl font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-300 leading-snug drop-shadow-sm">
                    What is the classic audiometric presentation of Meniere's Disease?
                  </h3>
                </div>

                {/* BACK OF CARD */}
                <div 
                  className="absolute inset-0 rounded-[2rem] p-8 flex flex-col justify-center items-center text-center overflow-hidden" 
                  style={{ 
                    backfaceVisibility: "hidden", 
                    transform: "rotateY(180deg)",
                    background: "linear-gradient(135deg, rgba(0,210,255,0.15) 0%, rgba(79,123,255,0.05) 100%)",
                    border: "1px solid rgba(0,210,255,0.3)",
                    boxShadow: "inset 0 1px 2px rgba(255,255,255,0.3), 0 0 50px rgba(0,210,255,0.2)"
                  }}
                >
                  {/* Glossy highlight */}
                  <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent rounded-t-[2rem] pointer-events-none" />
                  {/* Gentle radial glow behind text */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,210,255,0.15)_0%,transparent_60%)] pointer-events-none" />

                  <span className="text-xs font-bold text-[#00d2ff] uppercase tracking-[0.2em] mb-6 drop-shadow-md relative z-10">Answer</span>
                  <h3 className="text-2xl font-medium tracking-tight text-white leading-snug relative z-10" style={{ textShadow: "0 2px 10px rgba(0,210,255,0.4)" }}>
                    Low-frequency fluctuating sensorineural hearing loss.
                  </h3>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </section>


        {/* =========================================
            SECTION 6: CLINICAL CASES
        ========================================= */}
        <section className="relative w-full py-32 px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-semibold mb-6">Theory is safe. <br/>Real patients are unpredictable.</h2>
              <p className="text-xl text-gray-400 font-light">
                You know the theory, but panic when faced with a complex case. Medicle bridges the gap with case-based learning, shifting your brain from memorization to true clinical reasoning.
              </p>
            </FadeIn>
          </div>
          
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeIn delay={0.1}>
              <div className="bg-black/50 border border-white/5 rounded-2xl p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="font-medium text-gray-300">Memorization</span>
                </div>
                <p className="text-gray-500 font-light italic">"Acoustic Neuroma presents with unilateral hearing loss, poor speech discrimination, and absent acoustic reflexes."</p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-[#0A0C10] border border-white/10 rounded-2xl p-8 shadow-[0_0_30px_rgba(103,166,255,0.05)] h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-[#67A6FF]"></div>
                  <span className="font-medium text-white">Clinical Reasoning</span>
                </div>
                <p className="text-gray-300 font-light italic">"A 45-year-old complains of ringing in the right ear. Pure tones show normal hearing, but word recognition is unusually low at 40%. What test do you order next?"</p>
              </div>
            </FadeIn>
          </div>
        </section>


        {/* =========================================
            SECTION 7: DIAGNOSTIC PRACTICE
        ========================================= */}
        <section className="relative w-full py-32 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn className="order-2 lg:order-1">
              <div className="w-full aspect-square md:aspect-[4/3] rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent p-6 relative overflow-hidden flex flex-col justify-center">
                {/* Abstract Audiogram Visualization */}
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 border border-white/5 opacity-20 pointer-events-none">
                  {Array.from({ length: 36 }).map((_, i) => <div key={i} className="border-r border-b border-white/20"></div>)}
                </div>
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <motion.path 
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    d="M10,20 L30,25 L50,45 L70,50 L90,80" 
                    fill="none" stroke="#00d2ff" strokeWidth="1" strokeDasharray="2,2" 
                  />
                  <motion.path 
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                    d="M10,15 L30,20 L50,40 L70,85 L90,95" 
                    fill="none" stroke="#FF4F4F" strokeWidth="1" 
                  />
                </svg>
                <div className="absolute bottom-6 right-6 px-4 py-2 bg-black/80 backdrop-blur-md rounded-lg border border-white/10 text-sm font-medium text-white shadow-xl">
                  Pattern Identified: High-Frequency SNHL
                </div>
              </div>
            </FadeIn>
            
            <FadeIn className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-semibold mb-6">Recognize patterns.<br/>Don't memorize images.</h2>
              <p className="text-xl text-gray-400 font-light leading-relaxed">
                Audiograms, tympanograms, and ABRs look incredibly confusing at first glance. Medicle trains your eyes to recognize diagnostic patterns instantly, just like an experienced clinician analyzing a patient file.
              </p>
            </FadeIn>
          </div>
        </section>


        {/* =========================================
            SECTION 8: LEARNING ROADMAP
        ========================================= */}
        <section className="relative w-full py-32 px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-semibold mb-6">"I don't even know what to study next."</h2>
              <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
                Stop guessing. Follow a structured, step-by-step roadmap designed specifically for Audiology and Speech-Language Pathology.
              </p>
            </FadeIn>
          </div>
          
          <div className="max-w-2xl mx-auto relative py-12">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
            
            {[
              { title: "Foundations", desc: "Basic Anatomy & Physiology" },
              { title: "Pathology", desc: "Understanding Disorders" },
              { title: "Diagnostics", desc: "Assessment & Testing" },
              { title: "Rehabilitation", desc: "Treatment & Management" }
            ].map((step, i) => (
              <FadeIn key={i} delay={i * 0.1} className="relative flex items-center mb-12 last:mb-0 group">
                <div className="hidden md:flex w-1/2 justify-end pr-12 text-right">
                  {i % 2 === 0 && (
                    <div>
                      <h4 className="text-xl font-medium text-white">{step.title}</h4>
                      <p className="text-gray-500 font-light">{step.desc}</p>
                    </div>
                  )}
                </div>
                <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#050608] border-2 border-[#00d2ff] transform -translate-x-1/2 group-hover:scale-125 group-hover:bg-[#00d2ff] transition-all z-10 shadow-[0_0_15px_rgba(0,210,255,0.5)]"></div>
                <div className="pl-16 md:pl-12 md:w-1/2 text-left">
                  {(i % 2 !== 0 || (typeof window !== 'undefined' && window.innerWidth < 768)) && (
                    <div>
                      <h4 className="text-xl font-medium text-white">{step.title}</h4>
                      <p className="text-gray-500 font-light">{step.desc}</p>
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </section>


        {/* =========================================
            SECTION 9: PROGRESS DASHBOARD
        ========================================= */}
        <section className="relative w-full py-32 px-6">
          <div className="max-w-5xl mx-auto text-center">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-semibold mb-6">Consistency builds confidence.</h2>
              <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto mb-16">
                Track your improvement. Build study streaks. For the first time, you'll actually know if you are getting better and moving closer to clinical excellence.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.2} className="flex justify-center">
              <div className="flex gap-8 items-end justify-center h-48">
                {[40, 65, 45, 80, 95].map((height, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                    className="w-12 md:w-16 bg-gradient-to-t from-white/5 to-white/20 rounded-t-lg relative group"
                  >
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium text-[#00d2ff]">
                      {height}%
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>


        {/* =========================================
            SECTION 10: EVERYTHING CONNECTED
        ========================================= */}
        <section className="relative w-full py-32 px-6 bg-gradient-to-b from-[#030406] to-[#050608]">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-semibold mb-6">Search once. Find everything.</h2>
              <p className="text-xl text-gray-400 font-light">
                Search <span className="text-white font-medium">"Cochlear Implant"</span> and instantly access terminologies, flashcards, case practice, and diagnostics in one unified ecosystem.
              </p>
            </FadeIn>
          </div>
          
          <FadeIn delay={0.2} className="max-w-3xl mx-auto relative">
            <div className="w-full bg-white/5 border border-white/10 rounded-full flex items-center px-6 py-4 mb-12 shadow-2xl backdrop-blur-sm">
              <Search className="w-6 h-6 text-gray-400 mr-4" />
              <span className="text-xl text-white">Cochlear Implant</span>
              <motion.div 
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-0.5 h-6 bg-[#00d2ff] ml-1"
              />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Terminology', icon: BookOpen },
                { label: 'Flashcards', icon: Layers },
                { label: 'Clinical Case', icon: Stethoscope },
                { label: 'Audiogram', icon: LineChart }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-white/5 border border-white/5 rounded-xl p-6 text-center hover:bg-white/10 transition-colors cursor-default"
                >
                  <item.icon className="w-8 h-8 text-gray-400 mx-auto mb-4" />
                  <span className="text-sm font-medium text-gray-300">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </section>


        {/* =========================================
            SECTION 11: THE TRANSFORMATION
        ========================================= */}
        <section className="relative w-full py-40 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-center text-center md:text-left">
            <FadeIn>
              <div className="opacity-50 transition-opacity hover:opacity-100">
                <span className="text-sm font-medium uppercase tracking-widest text-gray-500 mb-4 block">Before Medicle</span>
                <h3 className="text-3xl md:text-4xl font-light italic text-gray-400">
                  "I hope this question doesn't come up in the exam."
                </h3>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div>
                <span className="text-sm font-medium uppercase tracking-widest text-[#00d2ff] mb-4 block">After Medicle</span>
                <h3 className="text-3xl md:text-4xl font-medium text-white">
                  "I know exactly how to approach this patient."
                </h3>
              </div>
            </FadeIn>
          </div>
        </section>


        {/* =========================================
            SECTION 12: FINAL MISSION
        ========================================= */}
        <section className="relative w-full py-32 px-6 bg-[#030406] border-t border-white/5">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-8 border border-white/10">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-5xl font-semibold mb-8 leading-tight">
                Our goal isn't to help you memorize more. <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-500">
                  Our goal is to help you understand more.
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed mb-16">
                Because great clinicians aren't remembered for how many definitions they knew. They're remembered for how well they understood their patients.
              </p>
              
              <Link href="/signup">
                <button className="px-10 py-5 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-colors inline-flex items-center gap-3 group text-lg shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </FadeIn>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}