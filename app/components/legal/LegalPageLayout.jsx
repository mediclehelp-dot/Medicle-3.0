'use client';

/* ─────────────────────────────────────────────
   LegalPageLayout
   Shared shell for Privacy Policy & Terms of Service.
   Mirrors the Medicle design system 1:1 (see Homepage.jsx):
   - #050608 base, #00d2ff accent, Cormorant Garamond / Inter
   - .glass cards, .btn-primary/.btn-secondary, gradient-text
   - spring-based framer-motion reveals
───────────────────────────────────────────── */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '@/app/components/Navbar';

export default function LegalPageLayout({ eyebrow, title, subtitle, meta, sections, footnote }) {
  const router = useRouter();
  const [pageLoaded, setPageLoaded] = useState(false);
  const [activeId, setActiveId] = useState(sections?.[0]?.id);
  const [progress, setProgress] = useState(0);
  const sectionRefs = useRef({});

  useEffect(() => {
    requestAnimationFrame(() => setPageLoaded(true));
  }, []);

  /* ── Reading progress + active section tracking ── */
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const scrollHeight = (doc.scrollHeight || document.body.scrollHeight) - doc.clientHeight;
      setProgress(scrollHeight > 0 ? Math.min(100, (scrollTop / scrollHeight) * 100) : 0);

      let current = sections?.[0]?.id;
      for (const s of sections || []) {
        const el = sectionRefs.current[s.id];
        if (el && el.getBoundingClientRect().top - 140 <= 0) {
          current = s.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  const offsets = useMemo(() => {
    const v = () => Math.random() * 100 - 50;
    return { eyebrow: { x: v(), y: v() }, h1: { x: v(), y: v() }, sub: { x: v(), y: v() } };
  }, []);

  const springTransition = (delay) => ({ type: 'spring', stiffness: 75, damping: 18, mass: 0.9, delay });

  const scrollToSection = (id) => {
    const el = sectionRefs.current[id];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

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

        @keyframes ambientPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(1.05); }
        }
        @keyframes gradientDrift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        h1, h2, h3 {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }
        h1 { font-size: clamp(2.6rem, 7vw, 4.4rem); color: #ffffff; }
        h2 { font-size: clamp(1.6rem, 3.6vw, 2.3rem); color: #ffffff; }
        h3 { font-size: clamp(1.1rem, 2.4vw, 1.3rem); font-weight: 500; }

        p { line-height: 1.85; font-weight: 400; letter-spacing: 0.01em; color: rgba(255,255,255,0.82); }
        .subtitle { color: rgba(255,255,255,0.72); font-size: 1rem; font-weight: 400; letter-spacing: 0.02em; line-height: 1.75; }

        .gradient-text {
          background: linear-gradient(120deg, #ffffff 0%, #e0f4fa 30%, #00d2ff 70%, #ffffff 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientDrift 8s linear infinite;
        }

        .glass {
          background: rgba(8, 14, 23, 0.45);
          backdrop-filter: blur(40px) saturate(130%);
          -webkit-backdrop-filter: blur(40px) saturate(130%);
          border: 1px solid rgba(0, 210, 255, 0.12);
          border-radius: 24px;
          box-shadow: 0 12px 40px rgba(0,0,0,0.7), inset 0 1px 1px rgba(255,255,255,0.05);
        }
        .glass-sm {
          background: rgba(8, 14, 23, 0.35);
          backdrop-filter: blur(24px) saturate(120%);
          -webkit-backdrop-filter: blur(24px) saturate(120%);
          border: 1px solid rgba(0, 210, 255, 0.08);
          border-radius: 14px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.04);
        }

        .btn-primary {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.9rem 2.25rem;
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: #ffffff;
          background: linear-gradient(135deg, rgba(0,210,255,0.2) 0%, rgba(8,20,35,0.6) 100%);
          border: 1px solid rgba(0,210,255,0.4);
          border-radius: 14px;
          cursor: pointer;
          backdrop-filter: blur(20px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
          transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), box-shadow 0.35s cubic-bezier(0.16,1,0.3,1), background 0.35s ease, border-color 0.35s ease;
        }
        .btn-primary:hover { transform: translateY(-2px); background: linear-gradient(135deg, rgba(0,210,255,0.3) 0%, rgba(8,20,35,0.7) 100%); border-color: rgba(0,210,255,0.7); box-shadow: 0 0 30px rgba(0,210,255,0.35); }

        .legal-link {
          display: block;
          padding: 0.55rem 0.9rem;
          border-radius: 10px;
          font-size: 0.85rem;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          border-left: 2px solid transparent;
          transition: color 0.25s ease, background 0.25s ease, border-color 0.25s ease;
          cursor: pointer;
          background: none;
          text-align: left;
          width: 100%;
          font-family: inherit;
        }
        .legal-link:hover { color: rgba(255,255,255,0.9); background: rgba(0,210,255,0.05); }
        .legal-link.active { color: #00d2ff; border-color: #00d2ff; background: rgba(0,210,255,0.08); font-weight: 600; }

        .legal-card {
          transition: transform 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.5s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease;
        }
        .legal-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0,210,255,0.22) !important;
          box-shadow: 0 18px 48px rgba(0,0,0,0.75), 0 0 28px rgba(0,210,255,0.05), inset 0 1px 1px rgba(255,255,255,0.08) !important;
        }

        .legal-divider {
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(0,210,255,0.18), transparent);
          margin: 3.5rem 0;
        }

        .legal-section { padding-top: 1rem; scroll-margin-top: 100px; }

        @media (max-width: 920px) {
          .legal-sidebar { display: none; }
          .legal-progress-rail { display: none; }
        }

        ::placeholder { color: rgba(255,255,255,0.4); }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Reading progress bar (desktop) */}
      <div className="legal-progress-rail" style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '3px', zIndex: 100, background: 'rgba(255,255,255,0.04)' }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #00d2ff, #4F7BFF)',
          boxShadow: '0 0 12px rgba(0,210,255,0.5)',
          transition: 'width 0.15s ease-out',
        }} />
      </div>

      <Navbar />

      {/* ── Hero ── */}
      <section style={{
        position: 'relative',
        paddingTop: 'clamp(7rem, 14vw, 9rem)',
        paddingBottom: 'clamp(3rem, 7vw, 5rem)',
        paddingLeft: 'clamp(1.5rem, 5vw, 6rem)',
        paddingRight: 'clamp(1.5rem, 5vw, 6rem)',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          width: '46vw', height: '46vw',
          background: 'radial-gradient(circle, rgba(0,210,255,0.07) 0%, transparent 70%)',
          top: '-10%', left: '50%',
          transform: 'translateX(-50%)',
          filter: 'blur(90px)',
          animation: 'ambientPulse 14s ease-in-out infinite',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
          <motion.div
            initial={{ ...offsets.eyebrow, opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
            animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
            transition={springTransition(0)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1.1rem',
              background: 'rgba(0,210,255,0.08)',
              border: '1px solid rgba(0,210,255,0.25)',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#00d2ff',
              marginBottom: '1.75rem',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00d2ff', display: 'inline-block', boxShadow: '0 0 8px #00d2ff' }} />
            {eyebrow}
          </motion.div>

          <motion.h1
            className="gradient-text"
            initial={{ ...offsets.h1, opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
            animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
            transition={springTransition(0.08)}
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ ...offsets.sub, opacity: 0, scale: 0.98, filter: 'blur(8px)' }}
            animate={pageLoaded ? { x: 0, y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
            transition={springTransition(0.16)}
            style={{ marginTop: '1.5rem', fontSize: '1.15rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.85, whiteSpace: 'pre-line' }}
          >
            {subtitle}
          </motion.p>

          {meta && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={pageLoaded ? { opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              style={{ marginTop: '1.25rem', fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.04em' }}
            >
              {meta}
            </motion.p>
          )}
        </div>
      </section>

      {/* ── Body: sidebar + content ── */}
      <section style={{ position: 'relative', padding: '0 clamp(1.5rem, 5vw, 6rem) clamp(5rem, 10vw, 7rem)' }}>
        <div style={{
          maxWidth: '1180px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '240px 1fr',
          gap: '3.5rem',
          alignItems: 'start',
        }}>
          {/* Sidebar nav */}
          <nav className="legal-sidebar glass-sm" style={{ position: 'sticky', top: '110px', padding: '1.25rem 0.75rem' }}>
            <p style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', padding: '0 0.9rem', marginBottom: '0.5rem' }}>
              On this page
            </p>
            {sections.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToSection(s.id)}
                className={`legal-link ${activeId === s.id ? 'active' : ''}`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          {/* Content */}
          <div>
            {sections.map((s, idx) => (
              <React.Fragment key={s.id}>
                <div
                  id={s.id}
                  ref={(el) => { sectionRefs.current[s.id] = el; }}
                  className="legal-section"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {s.content}
                  </motion.div>
                </div>
                {idx < sections.length - 1 && <div className="legal-divider" />}
              </React.Fragment>
            ))}

            {footnote && (
              <>
                <div className="legal-divider" />
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', textAlign: 'center', fontStyle: 'italic' }}>
                  {footnote}
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <LegalFooter router={router} />
    </div>
  );
}

function LegalFooter({ router }) {
  return (
    <footer style={{
      padding: '3rem 2rem',
      borderTop: '1px solid rgba(0,210,255,0.08)',
      textAlign: 'center',
      color: 'rgba(255,255,255,0.4)',
      fontSize: '0.85rem',
      background: '#050608',
      letterSpacing: '0.03em',
      position: 'relative',
      zIndex: 5,
    }}>
      <p>medicle © 2026. Designed for ASLP Excellence.</p>
    </footer>
  );
}