'use client';

import React from 'react';
import {
  GraduationCap,
  KeyRound,
  UserCheck,
  UserX,
  Ban,
  ShieldAlert,
  Bug,
  MegaphoneOff,
  FileWarning,
  BookX,
  Copyright,
  TrendingUp,
  Sparkles,
  Stethoscope,
  UserMinus,
  Mail as MailIcon,
  HeartHandshake,
} from 'lucide-react';
import LegalPageLayout from '../components/legal/LegalPageLayout';

const Bullet = ({ Icon, children, accent = '#00d2ff' }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem', padding: '0.6rem 0' }}>
    <div style={{
      width: '30px', height: '30px',
      borderRadius: '9px',
      flexShrink: 0,
      marginTop: '0.1rem',
      background: `linear-gradient(135deg, ${accent}18 0%, ${accent}05 100%)`,
      border: `1px solid ${accent}28`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon size={14} color={accent} strokeWidth={1.75} />
    </div>
    <p style={{ margin: 0, paddingTop: '0.15rem' }}>{children}</p>
  </div>
);

const DontCard = ({ Icon, label }) => (
  <div className="glass-sm legal-card" style={{ padding: '1.25rem 1.4rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
    <div style={{
      width: '36px', height: '36px',
      borderRadius: '10px',
      flexShrink: 0,
      background: 'rgba(248,113,113,0.06)',
      border: '1px solid rgba(248,113,113,0.18)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon size={16} color="#F87171" strokeWidth={1.75} />
    </div>
    <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'rgba(255,255,255,0.9)' }}>{label}</span>
  </div>
);

export default function TermsOfServicePage() {
  const sections = [
    {
      id: 'what-medicle-is',
      label: 'What Medicle Is',
      content: (
        <>
          <h2 style={{ marginBottom: '1.1rem' }}>What Medicle Is</h2>
          <div className="glass-sm" style={{ padding: '1.75rem 2rem', display: 'flex', alignItems: 'flex-start', gap: '1.1rem', maxWidth: '640px' }}>
            <GraduationCap size={26} color="#00d2ff" strokeWidth={1.5} style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{ margin: 0 }}>
              Medicle is an educational platform designed to help students practice clinical
              reasoning and improve their understanding of Audiology and Speech-Language Pathology.
            </p>
          </div>
        </>
      ),
    },
    {
      id: 'your-account',
      label: 'Your Account',
      content: (
        <>
          <h2 style={{ marginBottom: '1rem' }}>Your Account</h2>
          <div className="glass-sm" style={{ padding: '0.5rem 1.75rem' }}>
            <Bullet Icon={KeyRound}>Keep your password secure.</Bullet>
            <Bullet Icon={UserCheck} accent="#4F7BFF">One account per person.</Bullet>
            <Bullet Icon={UserX} accent="#67A6FF">Don't pretend to be someone else.</Bullet>
          </div>
        </>
      ),
    },
    {
      id: 'be-nice',
      label: 'Be Nice',
      content: (
        <>
          <h2 style={{ marginBottom: '0.5rem' }}>Please don't:</h2>
          <p style={{ marginBottom: '1.5rem', color: 'rgba(255,255,255,0.55)' }}>
            A short list of things that'll get your account flagged.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.9rem' }}>
            <DontCard Icon={MegaphoneOff} label="Spam" />
            <DontCard Icon={Bug} label="Hack" />
            <DontCard Icon={ShieldAlert} label="Abuse bugs" />
            <DontCard Icon={Ban} label="Harass other users" />
            <DontCard Icon={FileWarning} label="Upload harmful content" />
          </div>
        </>
      ),
    },
    {
      id: 'academic-honesty',
      label: 'Academic Honesty',
      content: (
        <>
          <h2 style={{ marginBottom: '1.1rem' }}>Academic Honesty</h2>
          <div className="glass-sm" style={{ padding: '1.75rem 2rem', display: 'flex', alignItems: 'flex-start', gap: '1.1rem', maxWidth: '640px' }}>
            <BookX size={24} color="#67A6FF" strokeWidth={1.5} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <p style={{ marginBottom: '0.5rem' }}>Medicle is built to help you learn — not to help you cheat.</p>
              <p style={{ margin: 0 }}>Please don't use the platform to misrepresent your knowledge or academic work.</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'our-content',
      label: 'Our Content',
      content: (
        <>
          <h2 style={{ marginBottom: '1.1rem' }}>Our Content</h2>
          <div className="glass-sm" style={{ padding: '1.75rem 2rem', display: 'flex', alignItems: 'flex-start', gap: '1.1rem', maxWidth: '640px' }}>
            <Copyright size={22} color="#00d2ff" strokeWidth={1.5} style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{ margin: 0 }}>
              The terminology database, flashcards, clinical cases, branding, design and
              educational resources belong to Medicle unless explicitly credited otherwise.
            </p>
          </div>
        </>
      ),
    },
    {
      id: 'your-progress',
      label: 'Your Progress',
      content: (
        <>
          <h2 style={{ marginBottom: '1.1rem' }}>Your Progress</h2>
          <div className="glass-sm" style={{ padding: '1.75rem 2rem', display: 'flex', alignItems: 'flex-start', gap: '1.1rem', maxWidth: '640px' }}>
            <TrendingUp size={22} color="#4F7BFF" strokeWidth={1.5} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <p style={{ marginBottom: '0.5rem' }}>Your learning progress belongs to you.</p>
              <p style={{ margin: 0 }}>We simply store it so you don't lose it between sessions.</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'things-can-change',
      label: 'Things Can Change',
      content: (
        <>
          <h2 style={{ marginBottom: '1.1rem' }}>Things Can Change</h2>
          <div className="glass-sm" style={{ padding: '1.75rem 2rem', display: 'flex', alignItems: 'flex-start', gap: '1.1rem', maxWidth: '640px' }}>
            <Sparkles size={22} color="#00d2ff" strokeWidth={1.5} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <p style={{ marginBottom: '0.4rem' }}>We're constantly improving Medicle.</p>
              <p style={{ marginBottom: '0.4rem' }}>Features may appear. Features may disappear.</p>
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.55)', fontStyle: 'italic' }}>Hopefully more of the first.</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'medical-disclaimer',
      label: 'Medical Disclaimer',
      content: (
        <>
          <h2 style={{ marginBottom: '1.25rem' }}>Medical Disclaimer</h2>
          <div
            className="glass"
            style={{
              padding: 'clamp(1.75rem, 4vw, 2.5rem)',
              maxWidth: '700px',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid rgba(0,210,255,0.25)',
            }}
          >
            <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '160px', height: '160px', background: 'radial-gradient(circle, rgba(0,210,255,0.1) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', position: 'relative', zIndex: 1 }}>
              <div style={{
                width: '50px', height: '50px',
                borderRadius: '14px',
                flexShrink: 0,
                background: 'linear-gradient(135deg, rgba(0,210,255,0.18) 0%, rgba(0,210,255,0.05) 100%)',
                border: '1px solid rgba(0,210,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Stethoscope size={24} color="#00d2ff" strokeWidth={1.5} />
              </div>
              <div>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(1.3rem, 2.8vw, 1.6rem)',
                  fontWeight: 600,
                  color: '#ffffff',
                  marginBottom: '0.9rem',
                  lineHeight: 1.3,
                }}>
                  Medicle teaches. It does not diagnose.
                </p>
                <p style={{ marginBottom: '0.5rem' }}>Medicle is intended for educational purposes only.</p>
                <p style={{ margin: 0 }}>Always consult qualified healthcare professionals when making real clinical decisions.</p>
              </div>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'ending-accounts',
      label: 'Ending Accounts',
      content: (
        <>
          <h2 style={{ marginBottom: '1.1rem' }}>Ending Accounts</h2>
          <div className="glass-sm" style={{ padding: '1.75rem 2rem', display: 'flex', alignItems: 'flex-start', gap: '1.1rem', maxWidth: '640px' }}>
            <UserMinus size={22} color="#F87171" strokeWidth={1.5} style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{ margin: 0 }}>
              We reserve the right to suspend or remove accounts that intentionally abuse,
              attack or misuse the platform.
            </p>
          </div>
        </>
      ),
    },
    {
      id: 'contact',
      label: 'Contact',
      content: (
        <>
          <h2 style={{ marginBottom: '0.6rem' }}>Questions?</h2>
          <p style={{ marginBottom: '1.25rem' }}>We're happy to clear anything up.</p>
          <a
            href="mailto:mediclehelp@gmail.com"
            className="btn-primary"
            style={{ textDecoration: 'none', fontSize: '0.95rem' }}
          >
            <MailIcon size={16} /> mediclehelp@gmail.com
          </a>

          <div className="legal-divider" style={{ margin: '3rem 0 2rem' }} />

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem', maxWidth: '560px' }}>
            <HeartHandshake size={20} color="#00d2ff" strokeWidth={1.5} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <p style={{ marginBottom: '0.4rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.7)' }}>
                If you've actually read this far...
              </p>
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.55)', fontSize: '0.92rem' }}>
                You're exactly the kind of person we'd trust with patient notes.
              </p>
            </div>
          </div>
        </>
      ),
    },
  ];

  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Terms of Service"
      subtitle="Basically: be kind, don't cheat, don't break things."
      sections={sections}
    />
  );
}
