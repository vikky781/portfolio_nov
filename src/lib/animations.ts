// ─── Framer Motion animation presets ────────────────────────────────────────
// Every animation respects prefers-reduced-motion via Framer's built-in support.
// Spring physics for natural feel. No flashy transitions.
// ────────────────────────────────────────────────────────────────────────────

import type { Variants, Transition } from "framer-motion";

export const spring: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 30,
  mass: 1,
};

export const springFast: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 30,
  mass: 0.8,
};

// Fade up on scroll enter
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...spring, duration: 0.6 },
  },
};

// Fade in (no vertical movement)
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

// Stagger children
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// Stagger children (slower for larger groups)
export const staggerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

// Scale up on hover for interactive cards
export const hoverScale = {
  scale: 1.02,
  transition: springFast,
};

// Slide in from left
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: spring,
  },
};

// Slide in from right
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: spring,
  },
};

// Viewport config for whileInView
export const viewportConfig = {
  once: true,
  margin: "-80px",
};
