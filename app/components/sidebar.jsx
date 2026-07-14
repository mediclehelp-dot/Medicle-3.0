'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  BookOpen,
  Library,
  ClipboardList,
  Brain,
  Info,
  Mail,
  LogOut,
  UserCircle,
  CornerDownRight
} from 'lucide-react';
import { useAuth } from '@/app/hooks/useAuth';
import { signOut } from '@/app/services/authService';
import { supabase } from "@/lib/supabase/client";

// ============================================================
// Shared design tokens (mirrors Navbar.jsx exactly)
// ============================================================
const FONT_STACK = '"Inter", "Manrope", "General Sans", "Satoshi", "Plus Jakarta Sans", system-ui, sans-serif';
const CYAN = '0, 210, 255';
const CYAN_HEX = '#00d2ff';

// ============================================================
// Compact Medicle mark for the sidebar header
// ============================================================
const SidebarLogoMark = () => (
  <svg width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', flexShrink: 0 }}>
    <defs>
      <linearGradient id="sidebar-medicle-grad" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor={CYAN_HEX} />
      </linearGradient>
    </defs>
    <circle cx="14" cy="14" r="9" fill="url(#sidebar-medicle-grad)" />
    <path
      d="M 6 14 L 8.5 14 L 9.5 12.8 L 10.5 14 L 11 14.8 L 12 7.5 L 13 20 L 14 14 L 15.5 12.5 L 17 14 L 22 14"
      stroke="#FFFFFF"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      opacity="0.95"
    />
  </svg>
);

// ============================================================
// Hamburger / Close morphing trigger
// ============================================================
export const SidebarToggle = ({ isOpen, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  const lineBase = {
    position: 'absolute',
    left: 0,
    width: '20px',
    height: '2px',
    borderRadius: '2px',
    background: isHovered || isOpen ? CYAN_HEX : 'rgba(255, 255, 255, 0.75)',
    filter: isHovered ? `drop-shadow(0 0 6px rgba(${CYAN}, 0.65))` : 'none',
    transition: 'background 0.3s ease, filter 0.3s ease',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls="medicle-sidebar"
      style={{
        position: 'relative',
        width: '22px',
        height: '20px',
        marginRight: '4px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        flexShrink: 0,
        outline: 'none',
      }}
    >
      <motion.span
        style={lineBase}
        animate={isOpen ? { rotate: 45, top: '9px' } : { rotate: 0, top: '2px' }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      />
      <motion.span
        style={{ ...lineBase, top: '9px' }}
        animate={isOpen ? { opacity: 0, x: -6 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      />
      <motion.span
        style={lineBase}
        animate={isOpen ? { rotate: -45, top: '9px' } : { rotate: 0, top: '16px' }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      />
    </button>
  );
};

// ============================================================
// Sidebar Navigation Item
// ============================================================
const SidebarNavItem = ({ icon: Icon, label, href, isActive, isDanger, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const accent = isDanger ? '255, 90, 90' : CYAN;
  const lit = isActive || isHovered;

  const sharedStyle = {
    position: 'relative',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
    padding: '0.75rem 1rem',
    borderRadius: '12px',
    cursor: 'pointer',
    textDecoration: 'none',
    fontFamily: FONT_STACK,
    letterSpacing: '0.02em',
    fontSize: '0.9rem',
    fontWeight: isActive ? 600 : 500,
    color: isDanger
      ? (lit ? '#ff8c8c' : 'rgba(255, 110, 110, 0.85)')
      : (lit ? '#ffffff' : 'rgba(255, 255, 255, 0.72)'),
    background: isActive
      ? `linear-gradient(135deg, rgba(${accent}, 0.2) 0%, rgba(${accent}, 0.05) 100%)`
      : isHovered
      ? `linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%)`
      : 'transparent',
    border: isActive
      ? `1px solid rgba(${accent}, 0.4)`
      : isHovered
      ? `1px solid rgba(255, 255, 255, 0.12)`
      : '1px solid transparent',
    boxShadow: isActive ? `0 4px 20px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.15)` : 'none',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    overflow: 'hidden'
  };

  const inner = (
    <>
      {isActive && !isDanger && (
        <motion.div
          layoutId="activeSidebarIndicator"
          style={{
            position: 'absolute',
            left: 0,
            top: '20%',
            bottom: '20%',
            width: '3px',
            background: CYAN_HEX,
            borderRadius: '0 4px 4px 0',
            boxShadow: `0 0 10px ${CYAN_HEX}`
          }}
        />
      )}
      {/* Subtle hover background glow */}
      {isHovered && !isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 10% 50%, rgba(${accent}, 0.15) 0%, transparent 60%)`,
            zIndex: 0
          }}
        />
      )}
      <Icon
        size={18}
        strokeWidth={isActive ? 2.2 : 1.8}
        style={{
          flexShrink: 0,
          color: isDanger ? sharedStyle.color : (lit ? CYAN_HEX : 'rgba(255,255,255,0.55)'),
          filter: lit ? `drop-shadow(0 0 6px rgba(${accent}, 0.6))` : 'none',
          transition: 'all 0.3s ease',
          position: 'relative',
          zIndex: 1
        }}
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
    </>
  );

  const handleMouse = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
  };

  if (href) {
    return (
      <Link href={href} onClick={onClick} style={{ textDecoration: 'none', display: 'block', width: '100%' }}>
        <motion.div style={sharedStyle} {...handleMouse} whileHover={{ x: 6, scale: 1.01 }} whileTap={{ scale: 0.98 }}>
          {inner}
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.button 
      type="button" 
      onClick={onClick} 
      style={{ ...sharedStyle, padding: '0.75rem 1rem', width: '100%', textAlign: 'left', appearance: 'none', outline: 'none' }} 
      {...handleMouse} 
      whileHover={{ x: 6, scale: 1.01 }} 
      whileTap={{ scale: 0.98 }}
    >
      {inner}
    </motion.button>
  );
};

// ============================================================
// Divider 
// ============================================================
const SidebarDivider = () => (
  <div
    style={{
      height: '1px',
      margin: '1.2rem 0',
      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
      boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
      flexShrink: 0,
    }}
  />
);

// ============================================================
// Main Sidebar
// ============================================================
export default function Sidebar({ isOpen, onClose }) {
  const router = useRouter();
  const pathname = usePathname();
  const panelRef = useRef(null);
  const { user } = useAuth();

  // Avatar state
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [avatarError, setAvatarError] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);

  const displayName =
    user?.user_metadata?.full_name?.split(' ')[0] ||
    user?.user_metadata?.username ||
    user?.email?.split('@')[0] ||
    'My Account';

  // Fetch avatar mirroring Navbar's performance logic
  useEffect(() => {
    let isMounted = true;
    const fetchAvatar = async () => {
      if (!user) return;
      if (avatarUrl) return; // Prevent double fetching if already loaded
      
      // Fast path: Check metadata first
      if (user.user_metadata?.avatar_url) {
        if (isMounted) setAvatarUrl(user.user_metadata.avatar_url);
        return;
      }
      
      // Fallback: Fetch from database
      setAvatarLoading(true);
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('avatar_url')
          .eq('id', user.id)
          .single();
          
        if (data?.avatar_url && isMounted) {
          setAvatarUrl(data.avatar_url);
        }
      } catch (err) {
        console.warn("Failed to fetch user avatar:", err);
      } finally {
        if (isMounted) setAvatarLoading(false);
      }
    };
    
    fetchAvatar();
    return () => { isMounted = false; };
  }, [user?.id, avatarUrl]);

  // Escape key closes the sidebar
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock page scroll while open
  useEffect(() => {
    if (isOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [isOpen]);

  const handleNavClick = useCallback(() => {
    onClose();
  }, [onClose]);

  const handleLogout = useCallback(async () => {
    try {
      await signOut();
    } finally {
      onClose();
      router.replace('/');
    }
  }, [onClose, router]);

  // Updated Navigation Items
  const navItems = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: BookOpen, label: 'Learn', href: '/learn' },
    { icon: Library, label: 'Terminology', href: '/terminologies' },
    { icon: ClipboardList, label: 'Practice', href: '/coming-soon' },
    { icon: Brain, label: 'Flashcards', href: '/flashcards' },
    { icon: Info, label: 'About', href: '/about' },
    { icon: Mail, label: 'Contact', action: 'contactMenu' }, // Connected to custom action
  ];

  const isActiveHref = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  // High-performance Framer Motion Variants
  const panelVariants = {
    hidden: { x: '-100%', opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { 
        type: 'spring', 
        damping: 26, 
        stiffness: 260, 
        mass: 0.6,
        staggerChildren: 0.05,
        delayChildren: 0.08
      } 
    },
    exit: { 
      x: '-100%', 
      opacity: 0, 
      transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', damping: 20, stiffness: 200 } }
  };

  return (
    <>
      <style>{`
        .medicle-sidebar-panel { width: 290px; }
        @media (max-width: 1024px) { .medicle-sidebar-panel { width: 280px; } }
        @media (max-width: 640px)  { .medicle-sidebar-panel { width: 80vw; } }
        .medicle-sidebar-scroll::-webkit-scrollbar { width: 5px; }
        .medicle-sidebar-scroll::-webkit-scrollbar-thumb { background: rgba(0,210,255,0.18); border-radius: 10px; }
        .medicle-sidebar-scroll::-webkit-scrollbar-track { background: transparent; }
      `}</style>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="medicle-sidebar-backdrop"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 199,
                background: 'rgba(3, 5, 8, 0.55)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
                willChange: 'opacity'
              }}
              aria-hidden="true"
            />

            {/* Sidebar Panel */}
            <motion.div
              key="medicle-sidebar-panel"
              ref={panelRef}
              id="medicle-sidebar"
              role="dialog"
              aria-modal="true"
              aria-label="Main navigation"
              onClick={(e) => e.stopPropagation()}
              className="medicle-sidebar-panel"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                zIndex: 200,
                display: 'flex',
                flexDirection: 'column',
                background: 'rgba(10, 12, 18, 0.72)',
                backgroundImage: 'radial-gradient(circle at 100% 0%, rgba(0, 210, 255, 0.1) 0%, rgba(10, 12, 18, 0.8) 50%)',
                backdropFilter: 'blur(28px) saturate(180%)',
                WebkitBackdropFilter: 'blur(28px) saturate(180%)',
                borderRight: '1px solid rgba(255,255,255,0.08)',
                borderTopRightRadius: '22px',
                borderBottomRightRadius: '22px',
                boxShadow: '0 24px 70px rgba(0,0,0,0.65), 0 0 40px rgba(0,210,255,0.06), inset 1px 0 0 rgba(255,255,255,0.04)',
                overflow: 'hidden',
                willChange: 'transform, opacity' // Prevents lag
              }}
            >
              {/* Header */}
              <div style={{ padding: '1.4rem 1.3rem 1rem', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                    onClick={() => {
                      onClose();
                      router.push('/');
                    }}
                  >
                    <SidebarLogoMark />
                    <span
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        letterSpacing: '-0.04em',
                        fontFamily: 'Cormorant Garamond, serif',
                        background: 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                      }}
                    >
                      Medicle
                    </span>
                  </div>

                  <SidebarToggle isOpen={true} onClick={onClose} />
                </div>

                {/* User profile */}
                {user && (
                  <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem', marginTop: '1.4rem' }}>
                    {avatarLoading ? (
                      <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', flexShrink: 0, animation: 'ambientPulse 1.5s infinite' }} />
                    ) : avatarUrl && !avatarError ? (
                      <img
                        src={avatarUrl}
                        alt="Profile"
                        onError={() => setAvatarError(true)}
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          border: '1px solid rgba(0, 210, 255, 0.4)',
                          boxShadow: '0 4px 12px rgba(0,210,255,0.15)',
                          flexShrink: 0,
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'rgba(0, 210, 255, 0.08)',
                          border: '1px solid rgba(0, 210, 255, 0.3)',
                          flexShrink: 0,
                        }}
                      >
                        <UserCircle size={22} style={{ color: 'rgba(255,255,255,0.7)' }} />
                      </div>
                    )}
                    
                    <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, paddingTop: '2px' }}>
                      <span
                        style={{
                          fontSize: '0.95rem',
                          fontWeight: 600,
                          color: '#ffffff',
                          fontFamily: FONT_STACK,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {displayName}
                      </span>
                      
                      {/* Slick New Dashboard Access Button */}
                      <Link href="/dashboard" onClick={onClose} style={{ textDecoration: 'none' }}>
                        <motion.div
                          whileHover={{ x: 3, background: 'rgba(0, 210, 255, 0.15)', borderColor: 'rgba(0, 210, 255, 0.4)', boxShadow: '0 0 12px rgba(0,210,255,0.2)' }}
                          style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '4px', 
                            marginTop: '6px',
                            padding: '4px 10px 4px 8px',
                            background: 'rgba(0, 210, 255, 0.08)',
                            border: '1px solid rgba(0, 210, 255, 0.2)',
                            borderRadius: '8px',
                            cursor: 'pointer', 
                            transition: 'all 0.2s' 
                          }}
                        >
                          <CornerDownRight size={13} color={CYAN_HEX} />
                          <span style={{ fontSize: '0.75rem', color: CYAN_HEX, fontWeight: 600, fontFamily: FONT_STACK, letterSpacing: '0.02em' }}>
                            Dashboard
                          </span>
                        </motion.div>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </div>

              <SidebarDivider />

              {/* Navigation */}
              <div
                className="medicle-sidebar-scroll"
                style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: '0 1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                {navItems.map((item) => (
                  <motion.div key={item.label} variants={itemVariants}>
                    <SidebarNavItem
                      icon={item.icon}
                      label={item.label}
                      href={item.href}
                      isActive={item.href ? isActiveHref(item.href) : false}
                      onClick={() => {
                        if (item.action === 'contactMenu') {
                          // Dispatches a global event for the Navbar to listen to
                          window.dispatchEvent(new CustomEvent('openContactMenu'));
                          onClose();
                        } else {
                          handleNavClick();
                        }
                      }}
                    />
                  </motion.div>
                ))}
              </div>

              <div style={{ padding: '0 1rem', flexShrink: 0 }}>
                <SidebarDivider />
              </div>

              {/* Bottom section (Cleaned up, only Logout remains) */}
              <div
                style={{
                  padding: '0 1rem 1.4rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                  flexShrink: 0,
                }}
              >
                <motion.div variants={itemVariants}>
                  <SidebarNavItem icon={LogOut} label="Logout" isDanger onClick={handleLogout} />
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}