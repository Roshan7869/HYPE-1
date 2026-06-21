import type { Transition, Variants } from "framer-motion";

export const ease = {
  out: [0.23, 1, 0.32, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  in: [0.4, 0, 1, 1] as const,
  smooth: [0.22, 1, 0.36, 1] as const,
} satisfies Record<string, readonly [number, number, number, number]>;

export const spring = {
  default: { type: "spring", stiffness: 320, damping: 28 } satisfies Transition,
  bounce: { type: "spring", stiffness: 400, damping: 18 } satisfies Transition,
  heavy: { type: "spring", stiffness: 200, damping: 26 } satisfies Transition,
  smooth: { type: "spring", duration: 0.5, bounce: 0.15 } satisfies Transition,
} as const;

export const dur = {
  fast: 0.15,
  base: 0.3,
  slow: 0.5,
  slower: 1.0,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.slow, ease: ease.smooth },
  },
};

export const fadeUpSmall: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.base, ease: ease.out },
  },
};

export const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: dur.base, ease: ease.out },
  },
};

export const stagger = (delay = 0.05, initial = 0.1): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: delay, delayChildren: initial },
  },
});

export const cardHover: Variants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0 1px 3px rgba(8,7,6,0.04)",
    transition: spring.default,
  },
  hover: {
    y: -4,
    scale: 1.01,
    boxShadow: "0 20px 40px -12px rgba(8,7,6,0.15)",
    transition: spring.default,
  },
  tap: {
    scale: 0.98,
    transition: { duration: dur.fast },
  },
};

export const buttonPress = {
  rest: { scale: 1 },
  hover: { scale: 1.01, transition: { duration: dur.fast } },
  tap: { scale: 0.97, transition: { duration: dur.fast } },
} satisfies Variants;

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: spring.smooth },
  exit: { opacity: 0, x: 30, transition: { duration: dur.base, ease: ease.in } },
};

export const modalBackdrop: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: dur.base } },
  exit: { opacity: 0, transition: { duration: dur.fast } },
};

export const modalContent: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: spring.smooth,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 6,
    transition: { duration: dur.fast, ease: ease.in },
  },
};

export const accordion: Variants = {
  collapsed: { height: 0, opacity: 0, transition: { duration: dur.base, ease: ease.inOut } },
  expanded: { height: "auto", opacity: 1, transition: { duration: dur.base, ease: ease.inOut } },
};

/**
 * Editorial reveal — for hero text and lot headlines.
 * Slow opacity fade with a 28px translate, using the softest ease.
 * Designed to feel like a magazine spread opening, not a UI alert.
 */
export const editorialReveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: dur.slower, ease: ease.smooth },
  },
};

/**
 * Ken Burns — slow scale + pan for hero imagery.
 * Plays continuously once visible; clamped via prefers-reduced-motion.
 * Uses 14s duration — slow enough to feel cinematic, not slideshow.
 */
export const kenBurns: Variants = {
  rest: { scale: 1.04, x: 0 },
  show: {
    scale: 1.12,
    x: -8,
    transition: { duration: 14, ease: "linear", repeat: Infinity, repeatType: "mirror" },
  },
};

/**
 * Glass panel — for floating lot info panels, modals, sticky headers.
 * Subtle scale + fade entrance with a hint of vertical motion.
 * No shadows; glass-card components handle their own surface.
 */
export const glassPanel: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: 12 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: dur.slow, ease: ease.out },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    y: 6,
    transition: { duration: dur.base, ease: ease.in },
  },
};

/**
 * Press feedback — universal tactile response for any interactive element.
 * scale(0.97) at tap, 150ms ease-out, no layout shift.
 * Apply via `whileTap="tap"` against the same Variants object.
 */
export const pressFeedback: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.015, transition: { duration: dur.fast, ease: ease.out } },
  tap: { scale: 0.97, transition: { duration: dur.fast, ease: ease.in } },
};

let _prefersReduced: boolean | undefined;

export function reduceMotion<T>(transition: T): T | { duration: 0 } {
  if (typeof window === "undefined") return transition;
  if (_prefersReduced === undefined) {
    _prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }
  return _prefersReduced ? { duration: 0 } : transition;
}
