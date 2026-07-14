'use client';

import React from 'react';
import {
  User,
  Mail,
  IdCard,
  TrendingUp,
  Star,
  Mic,
  Camera,
  MapPin,
  MessageSquareOff,
  History,
  Contact,
  CheckCircle2,
  BookmarkCheck,
  Sparkles,
  ShieldOff,
  Cookie,
  LogOut,
  Mail as MailIcon,
} from 'lucide-react';
import LegalPageLayout from '../components/legal/LegalPageLayout';

/* ── Small reusable bits ── */
const InfoCard = ({ Icon, label, accent = '#00d2ff' }) => (
  <div
    className="glass-sm legal-card"
    style={{
      padding: '1.4rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.9rem',
    }}
  >
    <div style={{
      width: '40px', height: '40px',
      borderRadius: '12px',
      flexShrink: 0,
      background: `linear-gradient(135deg, ${accent}1a 0%, ${accent}05 100%)`,
      border: `1px solid ${accent}30`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon size={18} color={accent} strokeWidth={1.75} />
    </div>
    <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'rgba(255,255,255,0.92)' }}>{label}</span>
  </div>
);

const NoCard = ({ Icon, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0.65rem 0' }}>
    <div style={{
      width: '32px', height: '32px',
      borderRadius: '10px',
      flexShrink: 0,
      background: 'rgba(248,113,113,0.06)',
      border: '1px solid rgba(248,113,113,0.18)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon size={15} color="#F87171" strokeWidth={1.75} />
    </div>
    <span style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.75)' }}>{label}</span>
  </div>
);

export default function PrivacyPolicyPage() {
  const sections = [
    {
      id: 'what-we-collect',
      label: 'What We Collect',
      content: (
        <>
          <h2 style={{ marginBottom: '1.1rem' }}>What We Collect</h2>
          <p style={{ marginBottom: '1.75rem', maxWidth: '640px' }}>
            When you create an account, we store a few basics so Medicle can remember you
            between visits — nothing more than what's needed to make the platform work well for you.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <InfoCard Icon={User} label="Full Name" />
            <InfoCard Icon={Mail} label="Email Address" accent="#4F7BFF" />
            <InfoCard Icon={IdCard} label="Username" />
            <InfoCard Icon={TrendingUp} label="Learning Progress" accent="#4F7BFF" />
            <InfoCard Icon={Star} label="Saved Bookmarks" />
          </div>
        </>
      ),
    },
    {
      id: 'what-we-dont-collect',
      label: "What We Don't",
      content: (
        <>
          <h2 style={{ marginBottom: '0.6rem' }}>What We Don't Collect</h2>
          <p style={{ marginBottom: '1.5rem', maxWidth: '640px' }}>Things we don't care about:</p>
          <div className="glass-sm" style={{ padding: '1.5rem 1.75rem' }}>
            <NoCard Icon={Contact} label="Your contacts" />
            <NoCard Icon={Mic} label="Your microphone" />
            <NoCard Icon={Camera} label="Your camera" />
            <NoCard Icon={MapPin} label="Your location" />
            <NoCard Icon={MessageSquareOff} label="Your messages" />
            <NoCard Icon={History} label="Your search history outside Medicle" />
          </div>
        </>
      ),
    },
    {
      id: 'why-we-store-data',
      label: 'Why We Store Data',
      content: (
        <>
          <h2 style={{ marginBottom: '1.1rem' }}>Why We Store Data</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {[
              { Icon: CheckCircle2, label: 'Keep you signed in' },
              { Icon: TrendingUp, label: 'Save your learning progress' },
              { Icon: BookmarkCheck, label: 'Sync bookmarks' },
              { Icon: Sparkles, label: 'Improve the platform' },
              { Icon: ShieldOff, label: 'Prevent abuse' },
            ].map((item, i) => (
              <InfoCard key={i} Icon={item.Icon} label={item.label} accent="#67A6FF" />
            ))}
          </div>
        </>
      ),
    },
    {
      id: 'who-can-see-it',
      label: 'Who Can See It',
      content: (
        <>
          <h2 style={{ marginBottom: '0.5rem' }}>Who Can See It?</h2>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(1.4rem, 3vw, 1.8rem)',
            fontWeight: 600,
            color: '#00d2ff',
            marginBottom: '1.25rem',
            lineHeight: 1.3,
          }}>
            Short answer: only you.
          </p>
          <p style={{ maxWidth: '640px', marginBottom: '0.4rem' }}>We don't sell your information.</p>
          <p style={{ maxWidth: '640px', marginBottom: '0.4rem' }}>We don't rent your information.</p>
          <p style={{ maxWidth: '640px', marginBottom: '1.25rem' }}>We don't secretly hand it over to advertisers.</p>
          <p style={{ maxWidth: '640px' }}>
            The only exception is trusted services that help Medicle operate, such as Supabase
            for authentication and database services.
          </p>
        </>
      ),
    },
    {
      id: 'cookies',
      label: 'Cookies',
      content: (
        <>
          <h2 style={{ marginBottom: '1.1rem' }}>Cookies</h2>
          <div className="glass-sm" style={{ padding: '1.75rem 2rem', display: 'flex', alignItems: 'center', gap: '1.1rem', maxWidth: '560px' }}>
            <Cookie size={28} color="#00d2ff" strokeWidth={1.5} style={{ flexShrink: 0 }} />
            <div>
              <p style={{ marginBottom: '0.3rem' }}>We only use the digital kind.</p>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem' }}>
                Sadly, not the chocolate-chip kind.
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'deleting-your-data',
      label: 'Deleting Your Data',
      content: (
        <>
          <h2 style={{ marginBottom: '0.5rem' }}>Want to leave?</h2>
          <p style={{
            fontSize: '1.05rem',
            color: 'rgba(255,255,255,0.6)',
            marginBottom: '1.25rem',
            fontStyle: 'italic',
          }}>
            No hard feelings.
          </p>
          <div className="glass-sm" style={{ padding: '1.5rem 1.75rem', display: 'flex', alignItems: 'flex-start', gap: '1rem', maxWidth: '620px' }}>
            <LogOut size={20} color="#67A6FF" strokeWidth={1.75} style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{ margin: 0 }}>
              You can request deletion of your account, and we'll permanently remove your
              account and associated learning data where applicable.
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
        </>
      ),
    },
  ];

  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle={`Your data is yours.\nWe only keep what we genuinely need to make Medicle work.`}
      meta="Last updated: June 2026"
      sections={sections}
      footnote="We wrote this ourselves because nobody enjoys reading 40 pages of legal text."
    />
  );
}
