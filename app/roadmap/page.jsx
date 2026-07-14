'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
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

// Reusable card with subtle pointer-tracking moving border and background glow
const GlowCard = ({ children, color = '#00d2ff', className = "", style = {}, onClick }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const getRgb = (hex) => {
    if (hex === '#10b981') return '16, 185, 129';
    if (hex === '#00d2ff') return '0, 210, 255';
    if (hex === '#ffffff') return '255, 255, 255';
    if (hex === '#a855f7') return '168, 85, 247';
    return '0, 210, 255';
  };

  const rgbColor = getRgb(color);

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onClick={onClick}
      whileHover={{ y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`group relative bg-white/[0.01] border border-white/5 rounded-2xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-colors duration-300 cursor-pointer ${className}`}
      style={style}
    >
      {/* Background glow tracker */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              rgba(${rgbColor}, 0.12),
              transparent 80%
            )
          `
        }}
      />

      {/* Border glow tracker */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 z-10"
        style={{
          border: '1px solid transparent',
          backgroundImage: useMotionTemplate`
            radial-gradient(
              250px circle at ${mouseX}px ${mouseY}px,
              rgba(${rgbColor}, 0.55),
              transparent 80%
            )
          `,
          backgroundOrigin: 'border-box',
          backgroundClip: 'border-box',
          WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Card Content */}
      <div className="relative z-20 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
};

const timelineData = [
  {
    id: 'completed',
    title: 'Foundation Complete',
    desc: 'The foundations of Medicle have been established. These features are already available and continuously refined.',
    icon: CheckCircle2,
    color: '#10b981',
    items: [
      'Premium Homepage',
      'About Medicle',
      'Authentication',
      'Contact System',
      'Terminologies',
      'Responsive Layout',
      'Premium UI System'
    ]
  },
  {
    id: 'building',
    title: 'The Next Chapter',
    subtitle: 'Currently Building',
    desc: 'These features are actively under development and will define the next stage of Medicle.',
    icon: Activity,
    color: '#00d2ff',
    hasPulse: true,
    items: [
      'Clinical Practice Cases',
      'Interactive Flashcards',
      'Advanced Search',
      'Student Dashboard'
    ]
  },
  {
    id: 'next',
    title: 'Expanding the Learning Experience',
    subtitle: 'Coming Next',
    desc: 'Once the core learning tools are complete, Medicle will begin connecting everything into one intelligent learning ecosystem.',
    icon: Clock,
    color: '#ffffff',
    items: [
      'Bookmarks',
      'Saved Collections',
      'Progress Tracking',
      'Learning Streaks',
      'Personal Notes',
      'Resource Library'
    ]
  },
  {
    id: 'future',
    title: 'The Long-Term Vision',
    subtitle: 'Future Vision',
    desc: 'These ideas represent where Medicle hopes to go in the future.',
    icon: Sparkles,
    color: '#a855f7',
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
    ]
  }
];

export default function RoadmapPage() {
  const router = useRouter();
  const [pageLoaded, setPageLoaded] = useState(false);

  useEffect(() => {
    setPageLoaded(true);
  }, []);

  return (
    <div className="bg-[#050608] min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#00d2ff] selection:text-black">
      <Navbar />

      <main className="relative w-full pb-32">
        {/* =========================================
            SECTION 1: HERO
        ========================================= */}
        <section className="relative w-full min-h-[100vh] flex flex-col items-center pt-32 px-6">
          {/* Layer 1: The Deep Canvas - Universe Image */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/Universe-5.jpg" 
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#00d2ff]/8 border border-[#00d2ff]/20 rounded-full text-xs font-semibold uppercase tracking-wider text-[#00d2ff] mb-8 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d2ff] animate-ping" />
                Currently in Active Development
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-semibold tracking-tight text-white mb-8 leading-[1.15]">
                Building Medicle, <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-500">
                  One Step at a Time
                </span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed space-y-4">
                <p>
                  Medicle is evolving alongside the ASLP community.
                </p>
                <p className="text-sm sm:text-lg">
                  Every improvement is driven by curiosity, feedback, and one simple goal: <span className="text-[#00d2ff] font-medium">to help future clinicians learn with greater confidence.</span>
                </p>
              </div>
            </FadeIn>

            {/* Horizontal Timeline Indicator */}
            <FadeIn delay={0.3}>
              <div className="mt-12 flex justify-center w-full max-w-lg mx-auto">
                <div className="flex items-center w-full justify-between relative px-2">
                  {/* Timeline background lines */}
                  <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-white/10 -translate-y-1/2 z-0" />
                  <div className="absolute top-1/2 left-0 w-[50%] h-[2px] bg-gradient-to-r from-[#10b981] to-[#00d2ff] -translate-y-1/2 z-0" />
                  
                  {/* Nodes */}
                  {[
                    { label: 'Completed', color: '#10b981', active: true },
                    { label: 'Building', color: '#00d2ff', active: true, pulse: true },
                    { label: 'Next', color: 'rgba(255,255,255,0.4)', active: false },
                    { label: 'Future', color: 'rgba(255,255,255,0.2)', active: false }
                  ].map((n, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 z-10 relative">
                      <div 
                        className="w-3 h-3 rounded-full border-2 transition-all duration-300"
                        style={{
                          background: n.active ? n.color : '#050608',
                          borderColor: n.active ? n.color : 'rgba(255,255,255,0.2)',
                          boxShadow: n.active ? `0 0 10px ${n.color}` : 'none'
                        }}
                      />
                      {n.pulse && (
                        <span className="absolute top-0 w-3 h-3 rounded-full bg-[#00d2ff] animate-ping opacity-75" />
                      )}
                      <span 
                        className="text-[10px] sm:text-xs font-semibold tracking-wider transition-colors duration-300 uppercase"
                        style={{ color: n.active ? n.color : 'rgba(255,255,255,0.4)' }}
                      >
                        {n.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
          
          {/* Fading bottom edge into next section */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#050608] to-transparent z-30 pointer-events-none" />
        </section>


        {/* =========================================
            SECTION 2: MAIN ROADMAP (TIMELINE)
        ========================================= */}
        <section className="relative w-full py-24 px-6 bg-[#050608] overflow-hidden">
          <div className="max-w-5xl mx-auto relative">
            {/* Background Line */}
            <div className="absolute left-[21px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/[0.04] -translate-x-1/2 z-0" />
            <div className="absolute left-[21px] md:left-1/2 top-0 w-[2px] h-[50%] bg-gradient-to-b from-[#10b981] via-[#00d2ff] to-transparent -translate-x-1/2 z-0" />

            <div className="space-y-24 relative z-10">
              {timelineData.map((stage, idx) => {
                const IconComp = stage.icon;
                const isEven = idx % 2 === 0;

                return (
                  <div key={stage.id} className={`flex flex-col md:flex-row items-stretch w-full relative ${isEven ? '' : 'md:flex-row-reverse'}`}>
                    {/* Node Icon */}
                    <div className="absolute left-5 md:left-1/2 top-6 -translate-x-1/2 z-20">
                      <div 
                        className="w-10 h-10 rounded-full bg-[#050608] border flex items-center justify-center relative shadow-[0_0_20px_rgba(0,0,0,0.8)]"
                        style={{ borderColor: stage.color }}
                      >
                        {stage.hasPulse && (
                          <span className="absolute inset-0 rounded-full bg-[#00d2ff] animate-ping opacity-25" />
                        )}
                        <IconComp size={16} color={stage.color} style={{ filter: `drop-shadow(0 0 5px ${stage.color}60)` }} />
                      </div>
                    </div>

                    {/* Card Column */}
                    <div className={`w-full md:w-[calc(50%-40px)] pl-16 md:pl-0 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                      <FadeIn delay={idx * 0.1}>
                        <GlowCard 
                          color={stage.color}
                          className="p-8"
                          style={{
                            borderTopColor: stage.color + '30',
                          }}
                        >
                          {stage.subtitle && (
                            <span 
                              className="text-xs font-semibold uppercase tracking-wider block mb-2"
                              style={{ color: stage.color }}
                            >
                              {stage.subtitle}
                            </span>
                          )}
                          <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 leading-tight">{stage.title}</h3>
                          <p className="text-gray-400 font-light leading-relaxed mb-6 text-sm md:text-base">
                            {stage.desc}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/5">
                            {stage.items.map((item, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <span 
                                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                  style={{
                                    background: stage.color,
                                    boxShadow: stage.hasPulse ? `0 0 8px ${stage.color}` : 'none'
                                  }}
                                />
                                <span className="text-xs md:text-sm text-gray-300">{item}</span>
                              </div>
                            ))}
                          </div>
                        </GlowCard>
                      </FadeIn>
                    </div>

                    {/* Spacer Column */}
                    <div className="hidden md:block md:w-[calc(50%-40px)]" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>


        {/* =========================================
            SECTION 3: CURRENT FOCUS
        ========================================= */}
        <section className="relative w-full py-24 px-6 bg-[#050608] border-t border-white/[0.02]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <FadeIn>
                <span className="text-[#00d2ff] font-medium tracking-wide uppercase text-sm mb-4 block">Current Focus</span>
                <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
                  What We're Working On Right Now
                </h2>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Clinical Practice Cases', desc: 'Building interactive diagnostic scenarios inspired by real clinical reasoning.', icon: Microscope },
                { title: 'Advanced Search', desc: 'Making terminology and resources instantly accessible.', icon: Search },
                { title: 'Interactive Flashcards', desc: 'Helping students retain concepts through active recall.', icon: BookOpen },
                { title: 'Student Dashboard', desc: 'Creating one place to monitor learning progress.', icon: LayoutDashboard }
              ].map((card, i) => {
                const IconComp = card.icon;
                return (
                  <FadeIn key={i} delay={i * 0.05}>
                    <GlowCard 
                      color="#00d2ff"
                      className="p-6 flex flex-col h-full"
                    >
                      <div className="mb-6">
                        <div className="w-10 h-10 rounded-xl bg-[#00d2ff]/10 border border-[#00d2ff]/20 flex items-center justify-center relative">
                          <IconComp size={18} color="#00d2ff" />
                          <span className="absolute top-0 right-0 w-1.5 h-1.5 rounded-full bg-[#00d2ff] shadow-[0_0_6px_#00d2ff] animate-pulse" />
                        </div>
                      </div>
                      
                      <h3 className="text-white font-medium text-lg mb-3">{card.title}</h3>
                      <p className="text-gray-400 text-sm font-light leading-relaxed">{card.desc}</p>
                    </GlowCard>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>


        {/* =========================================
            SECTION 4: COMMUNITY SECTION
        ========================================= */}
        <section className="relative w-full py-24 px-6 bg-gradient-to-b from-[#050608] to-[#0b0c10] border-t border-white/[0.02]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <FadeIn>
                <h2 className="text-3xl md:text-5xl font-semibold mb-6 leading-tight">
                  Built With Students, Not Just For Students
                </h2>
                <p className="text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
                  Some of Medicle's best ideas don't begin with us—they begin with students. Every suggestion, question, and conversation helps shape what this platform becomes.
                  <br /><br />
                  If you think something could make learning better, we'd genuinely love to hear it.
                </p>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Feature Requests', desc: 'Suggest ideas that could improve the learning experience.' },
                { title: 'Bug Reports', desc: 'Help us make Medicle more reliable.' },
                { title: 'General Feedback', desc: 'Tell us what you enjoy and what could be improved.' }
              ].map((card, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <GlowCard
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    color="#00d2ff"
                    className="p-6 text-center h-full flex flex-col justify-center"
                  >
                    <h3 className="text-white font-medium text-lg mb-3 group-hover:text-[#00d2ff] transition-colors">{card.title}</h3>
                    <div className="h-[1px] w-8 bg-[#00d2ff]/30 mx-auto mb-4" />
                    <p className="text-gray-400 text-sm font-light leading-relaxed">{card.desc}</p>
                  </GlowCard>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>


        {/* =========================================
            SECTION 5: CLIMAX & CTA
        ========================================= */}
        <section className="relative w-full py-32 px-6 bg-[#050608] overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,210,255,0.05)_0%,rgba(5,6,8,0)_60%)] z-0 pointer-events-none" />
          
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-semibold mb-8 leading-tight text-white">
                Today's roadmap becomes tomorrow's learning experience.
              </h2>
              <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-24">
                Every feature begins with an idea, grows through feedback, and becomes another step toward helping future clinicians learn with confidence.
              </p>
            </FadeIn>

            <div className="border-t border-white/5 pt-24">
              <FadeIn>
                <h2 className="text-3xl md:text-5xl font-semibold mb-6 leading-tight text-white">
                  Every Great Platform Starts Somewhere.
                </h2>
                <p className="text-lg text-gray-400 font-light leading-relaxed mb-12 max-w-2xl mx-auto">
                  Medicle is still in its early chapters, but every improvement brings us one step closer to creating a better way to learn Audiology and Speech-Language Pathology.
                  Whether you're here to learn, explore, or simply follow the journey, we're grateful to have you with us.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
                  <Link href="/signup">
                    <motion.button 
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className="px-8 py-4 bg-white text-black rounded-full font-medium flex items-center justify-center gap-2 group text-lg shadow-[0_0_40px_rgba(255,255,255,0.1)] cursor-pointer"
                    >
                      Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </Link>
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="px-8 py-4 bg-black/60 backdrop-blur-md text-white/80 rounded-full font-medium text-lg border border-white/15 cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.03)] hover:text-[#00d2ff]"
                  >
                    Contact Us
                  </button>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}