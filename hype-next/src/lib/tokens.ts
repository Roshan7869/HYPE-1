/**
 * HYPE Design Tokens
 *
 * Premium auction marketplace — Sotheby's meets Patek meets Linear.
 * Warm-tinted neutrals, strict 4-tier radii, chromatic shadows,
 * two tracking values for uppercase, chromatic hairline system.
 *
 * Typography: Hanken Grotesk (display + body) + Anton (poster).
 */

export const colors = {
  ink: {
    DEFAULT: "#0c0b0a",
    soft: "#16140f",
    muted: "#7e776b",
    dim: "#a39a8c",
  },
  cream: {
    DEFAULT: "#f4eee4",
    2: "#faf6f0",
    3: "#efe7da",
  },
  sand: {
    DEFAULT: "#d8ccba",
    hero: "#e7ddcd",
  },
  "shop-bg": "#f7e6d8",
  champagne: {
    DEFAULT: "#E8D5B7",
    light: "#F0E4D0",
    dark: "#C9AC78",
  },

  // Semantic — softened for premium feel
  live: "#e8543b",
  error: "#B91C1C",
  success: "#15803D",
  "success-subtle": "#DDF3E2",
  warning: "#C09A4E",
  "warning-subtle": "#FAEED4",
  info: "#2A5DB0",
  "info-subtle": "#DDE7F5",

  // Accent — champagne gold
  gold: "#c9a25e",
  "gold-light": "#E5C988",
  "gold-dark": "#8E6E33",

  // Structural — warm-tinted hairlines (3 opacity tiers only)
  line: {
    DEFAULT: "rgba(12, 11, 10, 0.14)",
    soft: "rgba(12, 11, 10, 0.08)",
    strong: "rgba(12, 11, 10, 0.20)",
  },
  "line-light": {
    DEFAULT: "rgba(255, 248, 235, 0.10)",
    soft: "rgba(255, 248, 235, 0.05)",
    strong: "rgba(255, 248, 235, 0.20)",
  },

  // Legacy aliases
  "hype-red": "#e8543b",
  "hype-green": "#bdecc9",
  "hype-green-ink": "#1f7a3f",
  "hype-gold": "#c9a25e",
  "hype-amber": "#f6dca6",
  "hype-amber-ink": "#9a6b16",
  "hype-blue": "#c9c9f6",
  "hype-blue-ink": "#3b3bb0",
  "hype-pink": "#f6c9d6",
  "hype-pink-ink": "#b03b5e",
} as const;

export const spacing = {
  0: "0px",
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  14: "56px",
  16: "64px",
  18: "72px",
  20: "80px",
  24: "96px",
  32: "128px",
} as const;

// Strict 4-tier radius (no mixing)
export const radius = {
  sm: "8px",
  md: "16px",
  lg: "22px",
  full: "9999px",
} as const;

export const type = {
  sizes: {
    "2xs": "10px",
    xs: "11px",
    sm: "13px",
    base: "15px",
    md: "17px",
    lg: "20px",
    xl: "24px",
    "2xl": "32px",
    "3xl": "40px",
    "4xl": "56px",
    "5xl": "80px",
    "6xl": "96px",
    // Extended scale for arbitrary text-[*px] cleanup
    hero: "28px",
    "hero-md": "30px",
    headline: "36px",
    "display-sm": "44px",
    display: "48px",
    "poster-md": "64px",
  },
  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeights: {
    tight: 1.05,
    snug: 1.18,
    normal: 1.45,
    relaxed: 1.6,
  },
  // Two tracking values for uppercase (eyebrow + button) plus display
  tracking: {
    tightest: "-0.045em",
    tighter: "-0.035em",
    tight: "-0.02em",
    normal: "0em",
    button: "0.06em",
    eyebrow: "0.14em",
  },
} as const;

// Chromatic shadows — warm-tinted to match brand
export const shadows = {
  sm: "0 1px 2px rgba(10, 9, 8, 0.04)",
  md: "0 4px 16px -2px rgba(10, 9, 8, 0.06), 0 1px 2px rgba(10, 9, 8, 0.04)",
  lg: "0 16px 40px -8px rgba(10, 9, 8, 0.10), 0 4px 12px -2px rgba(10, 9, 8, 0.05)",
  xl: "0 32px 80px -16px rgba(10, 9, 8, 0.16), 0 8px 24px -4px rgba(10, 9, 8, 0.06)",
  glass: "0 8px 32px rgba(10, 9, 8, 0.04)",
  gold: "0 4px 16px -2px rgba(192, 154, 78, 0.15), 0 1px 2px rgba(10, 9, 8, 0.04)",
  inner: "inset 0 1px 0 0 rgba(255, 248, 235, 0.08)",
} as const;

export const maxWidths = {
  content: "1500px",
  prose: "68ch",
  display: "14ch",
} as const;
