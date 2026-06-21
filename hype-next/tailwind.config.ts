import type { Config } from "tailwindcss";
import { colors, radius, maxWidths, type, shadows } from "./src/lib/tokens";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: colors.ink.DEFAULT,
          soft: colors.ink.soft,
          muted: colors.ink.muted,
          dim: colors.ink.dim,
        },
        cream: {
          DEFAULT: colors.cream.DEFAULT,
          2: colors.cream[2],
          3: colors.cream[3],
        },
        sand: {
          DEFAULT: colors.sand.DEFAULT,
          hero: colors.sand.hero,
        },
        "shop-bg": colors["shop-bg"],
        champagne: {
          DEFAULT: colors.champagne.DEFAULT,
          light: colors.champagne.light,
          dark: colors.champagne.dark,
        },
        line: {
          DEFAULT: colors.line.DEFAULT,
          soft: colors.line.soft,
          strong: colors.line.strong,
        },
        "line-light": {
          DEFAULT: colors["line-light"].DEFAULT,
          soft: colors["line-light"].soft,
          strong: colors["line-light"].strong,
        },
        muted: {
          DEFAULT: colors.ink.muted,
          2: "#9A9286",
        },
        hype: {
          gold: colors.gold,
          red: colors["hype-red"],
          green: colors["hype-green"],
          "green-ink": colors["hype-green-ink"],
        },
        live: colors.live,
        error: colors.error,
        success: colors.success,
        "success-subtle": colors["success-subtle"],
        warning: colors.warning,
        "warning-subtle": colors["warning-subtle"],
        info: colors.info,
        "info-subtle": colors["info-subtle"],
        gold: colors.gold,
        "gold-light": colors["gold-light"],
        "gold-dark": colors["gold-dark"],
        background: colors.sand.DEFAULT,
        foreground: colors.ink.DEFAULT,
        border: colors.line.DEFAULT,
        input: colors.line.DEFAULT,
        ring: colors.gold,
      },
      fontFamily: {
        disp: ["var(--font-disp)", "Hanken Grotesk", "sans-serif"],
        body: ["var(--font-body)", "Hanken Grotesk", "sans-serif"],
        poster: ["var(--font-poster)", "Anton", "sans-serif"],
        serif: ["var(--font-serif)", "Instrument Serif", "Georgia", "serif"],
      },
      fontSize: {
        "2xs": [type.sizes["2xs"], String(type.lineHeights.normal)],
        xs: [type.sizes.xs, String(type.lineHeights.normal)],
        sm: [type.sizes.sm, String(type.lineHeights.normal)],
        base: [type.sizes.base, String(type.lineHeights.normal)],
        md: [type.sizes.md, String(type.lineHeights.normal)],
        lg: [type.sizes.lg, String(type.lineHeights.normal)],
        xl: [type.sizes.xl, String(type.lineHeights.normal)],
        "2xl": [type.sizes["2xl"], String(type.lineHeights.tight)],
        "3xl": [type.sizes["3xl"], String(type.lineHeights.tight)],
        "4xl": [type.sizes["4xl"], String(type.lineHeights.tight)],
        "5xl": [type.sizes["5xl"], String(type.lineHeights.tight)],
        "6xl": [type.sizes["6xl"], String(type.lineHeights.tight)],
        hero: [type.sizes.hero, String(type.lineHeights.tight)],
        "hero-md": [type.sizes["hero-md"], String(type.lineHeights.tight)],
        headline: [type.sizes.headline, String(type.lineHeights.tight)],
        "display-sm": [type.sizes["display-sm"], String(type.lineHeights.tight)],
        display: [type.sizes.display, String(type.lineHeights.tight)],
        "poster-md": [type.sizes["poster-md"], String(type.lineHeights.tight)],
      },
      maxWidth: {
        hype: maxWidths.content,
        prose: maxWidths.prose,
        display: maxWidths.display,
      },
      borderRadius: {
        sm: radius.sm,
        md: radius.md,
        lg: radius.lg,
        full: radius.full,
        "hype-lg": radius.lg,
      },
      letterSpacing: {
        tightest: type.tracking.tightest,
        tighter: type.tracking.tighter,
        tight: type.tracking.tight,
        normal: type.tracking.normal,
        button: type.tracking.button,
        eyebrow: type.tracking.eyebrow,
      },
      boxShadow: {
        sm: shadows.sm,
        md: shadows.md,
        lg: shadows.lg,
        xl: shadows.xl,
        glass: shadows.glass,
        gold: shadows.gold,
        inner: shadows.inner,
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: ".5", transform: "scale(.85)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmerGold: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      animation: {
        marquee: "marquee 50s linear infinite",
        "pulse-dot": "pulseDot 1.4s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "shimmer-gold": "shimmerGold 4s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
