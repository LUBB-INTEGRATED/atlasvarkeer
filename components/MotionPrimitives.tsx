'use client';

import React, { useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';

export const ATLAS_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Global motion wrapper: respects user reduced-motion preferences,
 * renders a subtle top scroll-progress hairline on public pages,
 * and adds a clean route settle transition.
 */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const isAdmin = pathname.startsWith('/admin');
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      {!isAdmin && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-atlas-orange via-[#FF8A33] to-atlas-orange origin-left z-[60] pointer-events-none"
        />
      )}
      {children}
    </MotionConfig>
  );
}

/**
 * Smooth page entrance wrapper for public routes.
 */
export function PageTransitionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const shouldReduceMotion = useReducedMotion();

  if (pathname.startsWith('/admin') || shouldReduceMotion) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <motion.main
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: ATLAS_EASE }}
      className="flex-1"
    >
      {children}
    </motion.main>
  );
}

/**
 * Directional scroll reveal with refined editorial deceleration.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.55,
  direction = 'up',
  distance = 22,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction];

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: ATLAS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Immediate mount reveal (for above-the-fold hero elements so content never waits on scroll).
 */
export function HeroReveal({
  children,
  delay = 0,
  duration = 0.6,
  y = 20,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: ATLAS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle scroll-linked parallax container for wide photography bands and hero backdrops.
 */
export function ParallaxFrame({
  children,
  className = '',
  intensity = 38,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-intensity, intensity]);

  if (shouldReduceMotion) {
    return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y }}
        className="w-full h-[118%] -mt-[9%] will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Subtle vertical float on scroll for editorial side cards (e.g. hero side photo).
 */
export function ScrollDrift({
  children,
  className = '',
  range = 24,
}: {
  children: React.ReactNode;
  className?: string;
  range?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Animated horizontal accent hairline that draws left-to-right when scrolled into view.
 */
export function AccentDrawLine({
  className = 'w-12 h-0.5 bg-atlas-orange',
  delay = 0.1,
}: {
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, delay, ease: ATLAS_EASE }}
      className={`origin-left ${className}`}
    />
  );
}
