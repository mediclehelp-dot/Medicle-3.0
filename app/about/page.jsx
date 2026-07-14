'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Brain, Stethoscope, LineChart, Search, Target, CheckCircle2, Layers } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Reusable scroll reveal component with premium blur and scale entrance
const FadeIn = ({ children, delay = 0, y = 20, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y, filter: 'blur(8px)', scale: 0.98 }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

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
          );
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
              transition={{ delay: 0.3 + (node.x * 0.005) }}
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
              transition={{ delay: 0.5 + Math.random() }}
              style={{ width: '3px', height: '3px', background: 'rgba(255,255,255,0.7)', borderRadius: '50%', boxShadow: '0 0 6px rgba(255,255,255,0.5)' }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default function AboutPage() {
  return (
    <div className="bg-[#050608] min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#00d2ff] selection:text-black">
      <Navbar />

      <main className="relative w-full pb-32">
        {/* =========================================
            SECTION 1: HERO
        ========================================= */}
        <section className="relative w-full min-h-[75dvh] flex flex-col items-center justify-center pt-32 px-6 pb-20">
          {/* Layer 1: The Deep Canvas - Universe Image */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/Universe-4.jpg" 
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
          <div className="relative z-20 w-full max-w-5xl mx-auto text-center flex flex-col items-center mt-8">
            <FadeIn>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold tracking-tight text-white mb-8 leading-[1.15]">
                Every great idea <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-500">
                  begins with a simple frustration.
                </span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
                We didn't wake up one day and decide to build a learning platform. It started with something every ASLP student experiences.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto px-4 sm:px-0">
                <a href="#story" className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="px-8 py-4 bg-white text-black rounded-full font-medium flex items-center justify-center gap-2 group text-lg shadow-[0_0_40px_rgba(255,255,255,0.1)] cursor-pointer w-full sm:w-auto"
                  >
                    Read Our Story
                    <motion.span
                      className="inline-flex"
                      animate={{ y: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      ↓
                    </motion.span>
                  </motion.button>
                </a>
              </div>
            </FadeIn>
          </div>
          
          {/* Fading bottom edge into next section */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#050608] to-transparent z-30 pointer-events-none" />
        </section>


        {/* =========================================
            SECTION 2: THE REALITY
        ========================================= */}
        <section id="story" className="relative w-full py-32 px-6 bg-[#050608]/40 border-t border-white/[0.02]">
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <span className="text-[#00d2ff] font-medium tracking-wide uppercase text-sm mb-4 block">The Reality</span>
              <h2 className="text-3xl md:text-5xl font-semibold mb-8 leading-tight">
                Imagine studying together the night before an exam.
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="text-lg md:text-xl text-gray-400 font-light leading-relaxed space-y-6 text-left md:text-center">
                <p>
                  One friend is scrolling through a massive PDF textbook. Another is trying to decipher someone's handwritten notes. Someone recommends a YouTube video that kind of explains the topic. Someone else shares a faded notebook passed down from seniors.
                </p>
                <p>
                  One person is just staring at ninety PowerPoint slides.
                </p>
                <p>
                  Everyone is studying the exact same subject. Yet everyone is studying from somewhere completely different.
                </p>
                <p className="text-white font-medium text-xl pt-4">
                  There is information everywhere. But nowhere that truly connects everything.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>


        {/* =========================================
            SECTION 3: SEEKING ANSWERS
        ========================================= */}
        <section className="relative w-full py-24 px-6 bg-gradient-to-b from-[#050608] to-[#0b0c10]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <FadeIn>
                <span className="text-[#00d2ff] font-medium tracking-wide uppercase text-sm mb-4 block">Seeking Answers</span>
                <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
                  Sitting in those study groups, the same questions <br className="hidden md:block" />
                  kept coming up over and over again.
                </h2>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { text: "Where should I study this topic from?", author: "The Resource Question" },
                { text: "Which book explains this best?", author: "The Reference Doubt" },
                { text: "Is this actually enough for the exams?", author: "The Scope Anxiety" },
                { text: "Where do I practice clinical cases?", author: "The Application Gap" },
                { text: "Why are my flashcards on one website and my notes somewhere else?", author: "The Platform Split" },
                { text: "Why do I understand the theory but struggle with real cases?", author: "The Clinical Divide" }
              ].map((q, idx) => (
                <FadeIn key={idx} delay={idx * 0.06}>
                  <motion.div 
                    whileHover={{ 
                      y: -8, 
                      scale: 1.02, 
                      borderColor: 'rgba(0, 210, 255, 0.35)', 
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      boxShadow: '0 20px 40px rgba(0, 210, 255, 0.08), inset 0 0 20px rgba(0, 210, 255, 0.04)'
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className="h-full bg-white/[0.01] border border-white/5 rounded-2xl p-8 flex flex-col justify-between group shadow-[0_4px_30px_rgba(0,0,0,0.2)] cursor-pointer"
                  >
                    <p className="text-lg md:text-xl text-gray-300 font-light italic leading-relaxed group-hover:text-white transition-colors duration-300">
                      "{q.text}"
                    </p>
                    <span className="text-[#00d2ff] text-xs font-semibold uppercase tracking-wider mt-6 block">
                      {q.author}
                    </span>
                  </motion.div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>


        {/* =========================================
            SECTION 4: THE REAL PROBLEM
        ========================================= */}
        <section className="relative w-full py-24 px-6 bg-[#050608]">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <FadeIn>
                <div>
                  <span className="text-[#00d2ff] font-medium tracking-wide uppercase text-sm mb-4 block">The Core Challenge</span>
                  <h2 className="text-3xl md:text-5xl font-semibold mb-8 leading-tight">
                    The problem was never a lack of resources.
                  </h2>
                  <div className="text-gray-400 font-light leading-relaxed space-y-6">
                    <p>
                      There are already great books. Huge PDFs. Incredible YouTube channels. Detailed research papers and thorough lecture slides.
                    </p>
                    <p className="text-white font-medium text-lg">
                      The real problem was that nothing felt connected.
                    </p>
                    <p>
                      We realized we were spending more time searching for the right materials than actually learning from them. And worse, we were just memorizing isolated pieces of information without understanding how everything related to a real patient.
                    </p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="relative w-full rounded-2xl border border-white/5 bg-white/[0.02] p-8 flex flex-col justify-center overflow-hidden backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.3)]">
                  <div className="absolute top-8 left-8">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Clinical Path Mapping</span>
                  </div>
                  <MedicleConstellation />
                </div>
              </FadeIn>
            </div>
          </div>
        </section>


        {/* =========================================
            SECTION 5: THE SPARK & SOLUTION
        ========================================= */}
        <section className="relative w-full py-32 px-6 bg-gradient-to-b from-[#050608] to-[#0a0b0e]">
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <span className="text-[#00d2ff] font-medium tracking-wide uppercase text-sm mb-4 block">The Spark</span>
              <h2 className="text-3xl md:text-5xl font-semibold mb-8 leading-tight">
                "What if everything we needed existed in one place?"
              </h2>
              <p className="text-xl text-gray-400 font-light leading-relaxed mb-16">
                Not just notes. Not just flashcards. Not just clinical cases. <br />
                <span className="text-white font-medium">Everything. Connected.</span> That single conversation slowly became Medicle.
              </p>
            </FadeIn>

            <div className="border-t border-white/5 pt-16">
              <FadeIn>
                <span className="text-[#00d2ff] font-medium tracking-wide uppercase text-sm mb-4 block">Our Approach</span>
                <h2 className="text-3xl md:text-5xl font-semibold mb-8 leading-tight">
                  We didn't want to build just another textbook. We wanted to build a way of thinking.
                </h2>
                <p className="text-lg text-gray-400 font-light leading-relaxed">
                  In Medicle, every terminology connects to another. The flashcards reinforce what you've just read. The clinical cases take that theory and show you how to apply it. The diagnostic practice helps you develop pattern recognition. And the progress tracking simply keeps you moving forward.
                </p>
                <p className="text-white font-medium text-lg mt-6">
                  Everything exists to serve one purpose: helping you think like a clinician, not simply memorize definitions.
                </p>
              </FadeIn>
            </div>
          </div>
        </section>


        {/* =========================================
            SECTION 6: OUR BELIEFS
        ========================================= */}
        <section className="relative w-full py-24 px-6 bg-[#050608]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <FadeIn>
                <span className="text-[#00d2ff] font-medium tracking-wide uppercase text-sm mb-4 block">Our Core Convictions</span>
                <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
                  What We Believe
                </h2>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "Understanding Over Memorization", desc: "We believe understanding lasts longer than memorization." },
                { title: "Confidence From Practice", desc: "We believe confidence comes from practice." },
                { title: "Connected Education", desc: "We believe learning should feel connected." },
                { title: "Empowering Students", desc: "We believe students deserve better learning tools." }
              ].map((b, idx) => (
                <FadeIn key={idx} delay={idx * 0.06}>
                  <motion.div 
                    whileHover={{ 
                      y: -8, 
                      scale: 1.02, 
                      borderColor: 'rgba(0, 210, 255, 0.35)', 
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      boxShadow: '0 20px 40px rgba(0, 210, 255, 0.08), inset 0 0 20px rgba(0, 210, 255, 0.04)'
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className="h-full bg-white/[0.01] border border-white/5 rounded-2xl p-8 shadow-[0_4px_30px_rgba(0,0,0,0.2)] cursor-pointer"
                  >
                    <h4 className="text-[#00d2ff] font-medium text-lg mb-3">{b.title}</h4>
                    <p className="text-gray-300 font-light leading-relaxed">{b.desc}</p>
                  </motion.div>
                </FadeIn>
              ))}
            </div>

            <div className="mt-8 max-w-5xl mx-auto">
              <FadeIn>
                <div className="bg-gradient-to-r from-[#00d2ff]/10 to-transparent border border-[#00d2ff]/20 rounded-2xl p-8 md:p-12 text-center shadow-[0_0_50px_rgba(0,210,255,0.05)]">
                  <span className="text-[#00d2ff] text-xs font-semibold uppercase tracking-wider block mb-3">Our Ultimate Creed</span>
                  <p className="text-xl md:text-2xl font-medium text-white">
                    "We believe great clinicians are built one concept at a time."
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>


        {/* =========================================
            SECTION 7: VISION & WELCOME
        ========================================= */}
        <section className="relative w-full py-24 px-6 bg-gradient-to-b from-[#050608] to-[#08090c] border-t border-white/[0.02]">
          <div className="max-w-3xl mx-auto text-center">
            <FadeIn>
              <span className="text-[#00d2ff] font-medium tracking-wide uppercase text-sm mb-4 block">The Vision</span>
              <h2 className="text-3xl md:text-5xl font-semibold mb-8 leading-tight">
                Looking Forward
              </h2>
              <div className="text-lg text-gray-400 font-light leading-relaxed space-y-6 mb-24">
                <p>
                  We hope that one day, students won't need to search across ten different resources just to learn one topic.
                </p>
                <p>
                  We hope Medicle becomes the place where learning finally feels simple, connected, and meaningful.
                </p>
                <p className="text-white">
                  We are building the platform we wish existed when we started.
                </p>
              </div>
            </FadeIn>

            <div className="border-t border-white/5 pt-24 pb-12">
              <FadeIn>
                <h2 className="text-4xl md:text-6xl font-semibold mb-8 leading-tight text-white">
                  Welcome to Medicle.
                </h2>
                <p className="text-lg text-gray-400 font-light leading-relaxed mb-8 max-w-2xl mx-auto">
                  Wherever you are, we're glad you're here. Because every confident clinician was once a confused student searching for the right place to start.
                </p>
                <div className="text-[#00d2ff] font-serif text-xl md:text-2xl italic space-y-2 mb-12">
                  <div>Let's learn.</div>
                  <div>Let's connect.</div>
                  <div>Let's think like clinicians.</div>
                </div>
                
                <Link href="/learn">
                  <motion.button 
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="px-10 py-4 bg-white text-black rounded-full font-medium flex items-center justify-center gap-2 group text-lg shadow-[0_0_40px_rgba(255,255,255,0.1)] cursor-pointer mx-auto"
                  >
                    Start Learning
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}