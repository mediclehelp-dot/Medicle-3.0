'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { BookOpen, Layers } from 'lucide-react';

const SPRING_CONFIG = {
  type: 'spring',
  stiffness: 400,
  damping: 26,
  mass: 0.6,
  restDelta: 0.001,
};

export default function ModeToggle({ active = 'reading' }) {
  const router = useRouter();
  const [activeState, setActiveState] = useState(active);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setActiveState(active);
  }, [active]);

  const handleToggle = (target) => {
    if (activeState === target) return;
    
    setActiveState(target);
    setIsAnimating(true);
    
    // Animate first, then push to route
    setTimeout(() => {
      if (target === 'reading') {
        router.push('/terminologies');
      } else {
        router.push('/flashcards');
      }
    }, 320);
  };

  const isFlashcards = activeState === 'flashcards';

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(15, 20, 25, 0.45)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '32px',
        padding: '6px',
        boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.4)',
        width: '260px',
        height: '48px',
        cursor: 'pointer',
      }}
    >
      <motion.div
        layout
        initial={false}
        animate={{
          x: isFlashcards ? '100%' : '0%',
          scaleX: isAnimating ? 0.95 : 1,
          scaleY: isAnimating ? 0.95 : 1,
          opacity: isAnimating ? 0.8 : 1,
          boxShadow: isAnimating 
            ? '0 0 25px rgba(0, 210, 255, 0.25)' 
            : '0 0 15px rgba(0, 210, 255, 0.12)',
          background: isAnimating
            ? 'linear-gradient(135deg, rgba(0, 210, 255, 0.3) 0%, rgba(0, 140, 255, 0.1) 100%)'
            : 'linear-gradient(135deg, rgba(0, 210, 255, 0.2) 0%, rgba(0, 160, 255, 0.05) 100%)',
        }}
        transition={SPRING_CONFIG}
        onAnimationComplete={() => setIsAnimating(false)}
        style={{
          position: 'absolute',
          top: '6px',
          left: '6px',
          width: 'calc(50% - 6px)',
          height: 'calc(100% - 12px)',
          borderRadius: '24px',
          zIndex: 1,
          transformOrigin: isFlashcards ? 'left center' : 'right center',
        }}
      />

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => handleToggle('reading')}
        style={{
          flex: 1,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          background: 'transparent',
          border: 'none',
          zIndex: 2,
          cursor: 'pointer',
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.85rem',
          fontWeight: 600,
          outline: 'none',
        }}
      >
        <motion.div
          animate={{
            color: !isFlashcards ? '#ffffff' : 'rgba(255,255,255,0.4)',
            scale: !isFlashcards ? 1 : 0.96,
            opacity: !isFlashcards ? 1 : 0.6,
          }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <BookOpen size={16} strokeWidth={!isFlashcards ? 2.5 : 2} />
          Reading
        </motion.div>
      </motion.button>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => handleToggle('flashcards')}
        style={{
          flex: 1,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          background: 'transparent',
          border: 'none',
          zIndex: 2,
          cursor: 'pointer',
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.85rem',
          fontWeight: 600,
          outline: 'none',
        }}
      >
        <motion.div
          animate={{
            color: isFlashcards ? '#ffffff' : 'rgba(255,255,255,0.4)',
            scale: isFlashcards ? 1 : 0.96,
            opacity: isFlashcards ? 1 : 0.6,
          }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Layers size={16} strokeWidth={isFlashcards ? 2.5 : 2} />
          Flashcards
        </motion.div>
      </motion.button>
    </div>
  );
}
