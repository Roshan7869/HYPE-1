# Design Resources & Skills — Complete System Inventory

> Generated 2026-06-21 | Authoritative reference for all design capabilities available to HYPE
> Provider: `deepseek-v4-flash:cloud` via Ollama

---

## Table of Contents

1. [Hermes Agent Skills (Design-Relevant)](#1-hermes-agent-skills-design-relevant)
2. [HYPE .claude/skills (Project-Specific Design Skills)](#2-hype-claudeskills-project-specific-design-skills)
3. [Open Design Systems (144 Brand Design Systems)](#3-open-design-systems-144-brand-design-systems)
4. [Open Design Craft Discipline Docs](#4-open-design-craft-discipline-docs)
5. [Open Design Skills (Presentation & Asset Generation)](#5-open-design-skills-presentation--asset-generation)
6. [HYPE Design Documents & Audits](#6-hype-design-documents--audits)
7. [HYPE Core Design Artifacts (In-Repo)](#7-hype-core-design-artifacts-in-repo)
8. [Data Sets & Assets](#8-data-sets--assets)

---

## 1. Hermes Agent Skills (Design-Relevant)

Located at `~/.hermes/skills/` — 109 total skills, filtered to design-relevant below.

### Category: `design`

| Skill | Location | Description |
|-------|----------|-------------|
| **hype-luxury-design-audit** | `~/.hermes/skills/design/hype-luxury-design-audit/SKILL.md` | 374-line luxury benchmark. Audit and upgrade hyPE toward world-class luxury-grade UI/UX benchmarked against Apple, Gucci, Hermès, Aēsop, Net-a-Porter, Christie's. Design philosophy, gap analysis, a11y/contrast patterns. |
| **emil-design-eng** | `~/.hermes/skills/emil-design-eng/` → symlink to `~/.agents/skills/emil-design-eng/` | 679 lines. Emil Kowalski's philosophy on UI polish, component design, animation decisions, and invisible details. Core: taste is trained, unseen details compound, beauty is leverage. |
| **review-animations** | `~/.hermes/skills/review-animations/` → symlink to `~/.agents/skills/review-animations/` | Reviews animation and motion code against Emil Kowalski's design engineering philosophy. Default to flagging; approval is earned. Has STANDARDS.md companion. |

| Symlink | Target |
|---------|--------|
| `emil-design-eng` | `~/.agents/skills/emil-design-eng/` |
| `review-animations` | `~/.agents/skills/review-animations/` |

### Category: `creative` (Design-Adjacent)

| Skill | Description |
|-------|-------------|
| **architecture-diagram** | Dark-themed SVG architecture/cloud/infra diagrams as HTML. |
| **ascii-art** | ASCII art via pyfiglet, cowsay, boxes, image-to-ascii. |
| **ascii-video** | Convert video/audio to colored ASCII MP4/GIF. |
| **baoyu-article-illustrator** | Article illustrations: type × style × palette consistency. |
| **baoyu-comic** | Knowledge comics (知识漫画): educational, biography, tutorial. |
| **baoyu-infographic** | Infographics: 21 layouts × 21 styles. |
| **claude-design** | Design one-off HTML artifacts (landing, deck, prototype). |
| **comfyui** | ComfyUI image/video/audio generation — install, launch, manage nodes/models. |
| **design-md** | Author/validate/export Google's DESIGN.md token spec files. |
| **excalidraw** | Hand-drawn Excalidraw JSON diagrams (arch, flow, seq). |
| **humanizer** | Humanize text: strip AI-isms and add real voice. |
| **ideation** | Generate project ideas via creative constraints. |
| **manim-video** | Manim CE animations: 3Blue1Brown math/algo videos. |
| **p5js** | p5.js sketches: gen art, shaders, interactive, 3D. |
| **pixel-art** | Pixel art with era palettes (NES, Game Boy, PICO-8). |
| **popular-web-designs** | 54 real design systems (Stripe, Linear, Vercel) as HTML/CSS. |
| **pretext** | DOM-free text layout for ASCII art, kinetic typography. |
| **sketch** | Throwaway HTML mockups: 2-3 design variants to compare. |
| **songwriting-and-ai-music** | Songwriting craft and Suno AI music prompts. |
| **touchdesigner-mcp** | Control TouchDesigner via MCP — 36 native tools for real-time visuals. |

### Category: `frontend`

| Skill | Description |
|-------|-------------|
| **gucci-product-hover-crossfade** | Gucci-style product card hover image crossfade. Smooth opacity + scale transition, IntersectionObserver preloading, reduced-motion support. |

### Category: `software-development` (Design-Engineering)

| Skill | Description |
|-------|-------------|
| **design-engineering-execution** | Full lifecycle for product redesign: competitive audit, design engineering research from world-class sources, graphify codebase mapping, 5 engineering role contexts, unit-level task decomposition. |
| **hermes-agent-skill-authoring** | Author in-repo SKILL.md: frontmatter, validator, structure. |

### Category: `data-science`

| Skill | Description |
|-------|-------------|
| **algotrading-optimization** | Charts, FlowSurface Rust terminal, charting audits. |

---

## 2. HYPE .claude/skills (Project-Specific Design Skills)

Located at `hype-next/.claude/skills/` — 10 skills + 2 symlinks:

| Skill | Files | Scope |
|-------|-------|-------|
| **banner-design** | `SKILL.md`, `references/banner-sizes-and-styles.md` | Ad/banner design specs |
| **brand** | `SKILL.md`, 8 references (approval checklist, asset organization, brand guidelines, color palette, consistency checklist, logo usage, messaging, typography specs, visual identity, voice framework), 1 template | Full brand identity system |
| **design** | `SKILL.md`, 14 references (banner sizes, CIP deliverable guide, CIP design, CIP prompt engineering, CIP style guide, design routing, icon design, logo color psychology, logo design, logo prompt engineering, logo style guide, slides copywriting, slides creation, slides HTML template, slides layout patterns, slides strategies, social photos design) | General design with CIP (Character-Image-Prompt) methodology |
| **design-system** | `SKILL.md`, 7 references (component specs, component tokens, primitive tokens, semantic tokens, states & variants, tailwind integration, token architecture) | Token architecture + component spec system |
| **emil-design-eng** | Symlink → `/home/roshan/.agents/skills/emil-design-eng/` | Emil Kowalski UI polish philosophy |
| **review-animations** | Symlink → `/home/roshan/.agents/skills/review-animations/` (has `STANDARDS.md`) | Animation review framework |
| **slides** | `SKILL.md`, 6 references (copywriting formulas, create, HTML template, layout patterns, slide strategies) | Presentation/slide design |
| **ui-styling** | `SKILL.md`, 6 references (canvas design system, shadcn accessibility, shadcn components, shadcn theming, tailwind customization, tailwind responsive, tailwind utilities) | shadcn/ui + Tailwind styling |
| **ui-ux-pro-max** | `SKILL.md`, `data/`, `scripts/` | High-end UI/UX development methodology |

---

## 3. Open Design Systems (144 Brand Design Systems)

Located at `/home/roshan/open-design/design-systems/` — each directory contains `DESIGN.md` plus optional assets.

### Luxury / Premium Systems (directly relevant to HYPE)

| # | System | Path | Aesthetic |
|---|--------|------|-----------|
| 1 | **apple** | `design-systems/apple/DESIGN.md` | Minimal chrome, full-bleed media, SF Pro typography, industrial precision |
| 2 | **nike** | `design-systems/nike/DESIGN.md` | Monochrome UI (#111111/#FFFFFF), Nike Futura ND 96px, pill buttons, image hover swap |
| 3 | **stripe** | `design-systems/stripe/DESIGN.md` | Precise spacing, modern polish, gradient treatments |
| 4 | **tesla** | `design-systems/tesla/DESIGN.md` | Clean automotive UI, dark mode, functional minimalism |
| 5 | **shopify** | `design-systems/shopify/DESIGN.md` | E-commerce UX patterns, admin panel conventions |
| 6 | **bmw-m** | `design-systems/bmw-m/DESIGN.md` | M tricolor discipline, uppercase labels, near-black canvas, 0.33s uniform cubic-bezier |
| 7 | **bugatti** | `design-systems/bugatti/DESIGN.md` | Extreme 288px scale, 3-color restraint (#000/#fff/#999), monochrome austerity |
| 8 | **ferrari** | `design-systems/ferrari/DESIGN.md` | Racing heritage aesthetic, bold color blocks |
| 9 | **lamborghini** | `design-systems/lamborghini/DESIGN.md` | Angular geometry, high-contrast energy |
| 10 | **luxury** | `design-systems/luxury/DESIGN.md` | Dark aesthetic, Oswald typography, luxury e-commerce patterns |
| 11 | **premium** | `design-systems/premium/DESIGN.md` | Premium tier design patterns |
| 12 | **elegant** | `design-systems/elegant/DESIGN.md` | Serif-driven elegance, refined spacing |
| 13 | **editorial** | `design-systems/editorial/DESIGN.md` | Magazine-style layouts, editorial grids |
| 14 | **warm-editorial** | `design-systems/warm-editorial/DESIGN.md` | Terracotta accent, serif display, generous whitespace |
| 15 | **airbnb** | `design-systems/airbnb/DESIGN.md` | Hospitality/hosting UI patterns |
| 16 | **starbucks** | `design-systems/starbucks/DESIGN.md` | Brand-forward UX, green accent |
| 17 | **uber** | `design-systems/uber/DESIGN.md` | Motion-first, black/clean design |
| 18 | **coinbase** | `design-systems/coinbase/DESIGN.md` | Crypto/fintech UI conventions |
| 19 | **binance** | `design-systems/binance/DESIGN.md` | Dark crypto exchange UI |
| 20 | **kraken** | `design-systems/kraken/DESIGN.md` | Trading platform design patterns |
| 21 | **trading-terminal** | `design-systems/trading-terminal/DESIGN.md` | Dashboard/chart UI conventions |
| 22 | **supabase** | `design-systems/supabase/DESIGN.md` | Modern SaaS dark/light, green accent |
| 23 | **vercel** | `design-systems/vercel/DESIGN.md` | Modern developer tool, geist font |
| 24 | **linear-app** | `design-systems/linear-app/DESIGN.md` | Precision, shortcut-first UI |
| 25 | **warp** | `design-systems/warp/DESIGN.md` | Terminal aesthetic, blue accent |
| 26 | **raycast** | `design-systems/raycast/DESIGN.md` | Command-palette UX, keyboard-first |
| 27 | **framer** | `design-systems/framer/DESIGN.md` | Animation tool UI patterns |
| 28 | **notion** | `design-systems/notion/DESIGN.md` | Content-first, DB-driven layouts |
| 29 | **discord** | `design-systems/discord/DESIGN.md` | Social/gaming UI, blurple |
| 30 | **figma** | `design-systems/figma/DESIGN.md` | Design tool interface conventions |

### Tech/Enterprise Systems

| # | System | Path |
|---|--------|------|
| 31 | **ant** | `design-systems/ant/DESIGN.md` |
| 32 | **cisco** | `design-systems/cisco/DESIGN.md` |
| 33 | **clickhouse** | `design-systems/clickhouse/DESIGN.md` |
| 34 | **cohere** | `design-systems/cohere/DESIGN.md` |
| 35 | **composio** | `design-systems/composio/DESIGN.md` |
| 36 | **cursor** | `design-systems/cursor/DESIGN.md` |
| 37 | **elevenlabs** | `design-systems/elevenlabs/DESIGN.md` |
| 38 | **expo** | `design-systems/expo/DESIGN.md` |
| 39 | **github** | `design-systems/github/DESIGN.md` |
| 40 | **hashicorp** | `design-systems/hashicorp/DESIGN.md` |
| 41 | **huggingface** | `design-systems/huggingface/DESIGN.md` |
| 42 | **ibm** | `design-systems/ibm/DESIGN.md` |
| 43 | **intercom** | `design-systems/intercom/DESIGN.md` |
| 44 | **mastercard** | `design-systems/mastercard/DESIGN.md` |
| 45 | **meta** | `design-systems/meta/DESIGN.md` |
| 46 | **mintlify** | `design-systems/mintlify/DESIGN.md` |
| 47 | **miro** | `design-systems/miro/DESIGN.md` |
| 48 | **mistral-ai** | `design-systems/mistral-ai/DESIGN.md` |
| 49 | **mongodb** | `design-systems/mongodb/DESIGN.md` |
| 50 | **nvidia** | `design-systems/nvidia/DESIGN.md` |
| 51 | **ollama** | `design-systems/ollama/DESIGN.md` |
| 52 | **openai** | `design-systems/openai/DESIGN.md` |
| 53 | **opencode-ai** | `design-systems/opencode-ai/DESIGN.md` |
| 54 | **posthog** | `design-systems/posthog/DESIGN.md` |
| 55 | **replicate** | `design-systems/replicate/DESIGN.md` |
| 56 | **resend** | `design-systems/resend/DESIGN.md` |
| 57 | **runwayml** | `design-systems/runwayml/DESIGN.md` |
| 58 | **sanity** | `design-systems/sanity/DESIGN.md` |
| 59 | **sentry** | `design-systems/sentry/DESIGN.md` |
| 60 | **shadcn** | `design-systems/shadcn/DESIGN.md` |
| 61 | **slack** | `design-systems/slack/DESIGN.md` |
| 62 | **together-ai** | `design-systems/together-ai/DESIGN.md` |
| 63 | **webflow** | `design-systems/webflow/DESIGN.md` |
| 64 | **wise** | `design-systems/wise/DESIGN.md` |
| 65 | **x-ai** | `design-systems/x-ai/DESIGN.md` |
| 66 | **zapier** | `design-systems/zapier/DESIGN.md` |
| 67 | **airtable** | `design-systems/airtable/DESIGN.md` |
| 68 | **canva** | `design-systems/canva/DESIGN.md` |
| 69 | **loom** | `design-systems/loom/DESIGN.md` |
| 70 | **revolut** | `design-systems/revolut/DESIGN.md` |
| 71 | **superhuman** | `design-systems/superhuman/DESIGN.md` |

### Aesthetic/Artistic Systems

| # | System | Path |
|---|--------|------|
| 72 | **agentic** | `design-systems/agentic/DESIGN.md` |
| 73 | **application** | `design-systems/application/DESIGN.md` |
| 74 | **arc** | `design-systems/arc/DESIGN.md` |
| 75 | **artistic** | `design-systems/artistic/DESIGN.md` |
| 76 | **atelier-zero** | `design-systems/atelier-zero/DESIGN.md` |
| 77 | **bento** | `design-systems/bento/DESIGN.md` |
| 78 | **bmw** | `design-systems/bmw/DESIGN.md` |
| 79 | **bold** | `design-systems/bold/DESIGN.md` |
| 80 | **brutalism** | `design-systems/brutalism/DESIGN.md` |
| 81 | **cafe** | `design-systems/cafe/DESIGN.md` |
| 82 | **cal** | `design-systems/cal/DESIGN.md` |
| 83 | **claude** | `design-systems/claude/DESIGN.md` |
| 84 | **clay** | `design-systems/clay/DESIGN.md` |
| 85 | **claymorphism** | `design-systems/claymorphism/DESIGN.md` |
| 86 | **clean** | `design-systems/clean/DESIGN.md` |
| 87 | **colorful** | `design-systems/colorful/DESIGN.md` |
| 88 | **contemporary** | `design-systems/contemporary/DESIGN.md` |
| 89 | **corporate** | `design-systems/corporate/DESIGN.md` |
| 90 | **cosmic** | `design-systems/cosmic/DESIGN.md` |
| 91 | **creative** | `design-systems/creative/DESIGN.md` |
| 92 | **dashboard** | `design-systems/dashboard/DESIGN.md` |
| 93 | **default** | `design-systems/default/DESIGN.md` |
| 94 | **dithered** | `design-systems/dithered/DESIGN.md` |
| 95 | **doodle** | `design-systems/doodle/DESIGN.md` |
| 96 | **dramatic** | `design-systems/dramatic/DESIGN.md` |
| 97 | **duolingo** | `design-systems/duolingo/DESIGN.md` |
| 98 | **energetic** | `design-systems/energetic/DESIGN.md` |
| 99 | **enterprise** | `design-systems/enterprise/DESIGN.md` |
| 100 | **expressive** | `design-systems/expressive/DESIGN.md` |
| 101 | **fantasy** | `design-systems/fantasy/DESIGN.md` |
| 102 | **flat** | `design-systems/flat/DESIGN.md` |
| 103 | **friendly** | `design-systems/friendly/DESIGN.md` |
| 104 | **futuristic** | `design-systems/futuristic/DESIGN.md` |
| 105 | **glassmorphism** | `design-systems/glassmorphism/DESIGN.md` |
| 106 | **gradient** | `design-systems/gradient/DESIGN.md` |
| 107 | **hud** | `design-systems/hud/DESIGN.md` |
| 108 | **kami** | `design-systems/kami/DESIGN.md` |
| 109 | **levels** | `design-systems/levels/DESIGN.md` |
| 110 | **lingo** | `design-systems/lingo/DESIGN.md` |
| 111 | **lovable** | `design-systems/lovable/DESIGN.md` |
| 112 | **material** | `design-systems/material/DESIGN.md` |
| 113 | **minimal** | `design-systems/minimal/DESIGN.md` |
| 114 | **minimax** | `design-systems/minimax/DESIGN.md` |
| 115 | **modern** | `design-systems/modern/DESIGN.md` |
| 116 | **mono** | `design-systems/mono/DESIGN.md` |
| 117 | **neobrutalism** | `design-systems/neobrutalism/DESIGN.md` |
| 118 | **neon** | `design-systems/neon/DESIGN.md` |
| 119 | **neumorphism** | `design-systems/neumorphism/DESIGN.md` |
| 120 | **pacman** | `design-systems/pacman/DESIGN.md` |
| 121 | **paper** | `design-systems/paper/DESIGN.md` |
| 122 | **perspective** | `design-systems/perspective/DESIGN.md` |
| 123 | **pinterest** | `design-systems/pinterest/DESIGN.md` |
| 124 | **playstation** | `design-systems/playstation/DESIGN.md` |
| 125 | **professional** | `design-systems/professional/DESIGN.md` |
| 126 | **publication** | `design-systems/publication/DESIGN.md` |
| 127 | **refined** | `design-systems/refined/DESIGN.md` |
| 128 | **renault** | `design-systems/renault/DESIGN.md` |
| 129 | **retro** | `design-systems/retro/DESIGN.md` |
| 130 | **simple** | `design-systems/simple/DESIGN.md` |
| 131 | **skeumorphism** | `design-systems/skeumorphism/DESIGN.md` |
| 132 | **sleek** | `design-systems/sleek/DESIGN.md` |
| 133 | **spacex** | `design-systems/spacex/DESIGN.md` |
| 134 | **spacious** | `design-systems/spacious/DESIGN.md` |
| 135 | **spotify** | `design-systems/spotify/DESIGN.md` |
| 136 | **storytelling** | `design-systems/storytelling/DESIGN.md` |
| 137 | **tetris** | `design-systems/tetris/DESIGN.md` |
| 138 | **theverge** | `design-systems/theverge/DESIGN.md` |
| 139 | **totality-festival** | `design-systems/totality-festival/DESIGN.md` |
| 140 | **urdu** | `design-systems/urdu/DESIGN.md` |
| 141 | **vibrant** | `design-systems/vibrant/DESIGN.md` |
| 142 | **vintage** | `design-systems/vintage/DESIGN.md` |
| 143 | **vodafone** | `design-systems/vodafone/DESIGN.md` |
| 144 | **voltagent** | `design-systems/voltagent/DESIGN.md` |
| 145 | **webex** | `design-systems/webex/DESIGN.md` |
| 146 | **wired** | `design-systems/wired/DESIGN.md` |
| 147 | **xiaohongshu** | `design-systems/xiaohongshu/DESIGN.md` |

---

## 4. Open Design Craft Discipline Docs

Located at `/home/roshan/open-design/craft/` — design principles and discipline references:

| File | Topic |
|------|-------|
| `README.md` | Craft discipline overview |
| `color.md` | Color theory & palette construction |
| `animation-discipline.md` | Motion/animation principles |
| `form-validation.md` | UX form validation patterns |
| `laws-of-ux.md` | UX laws (Fitts, Hick, Jakob, etc.) |
| `anti-ai-slop.md` | Avoiding generic AI-generated design |
| `typography-hierarchy.md` | Typographic scale & hierarchy |
| `typography-hierarchy-editorial.md` | Editorial/print typography patterns |
| `typography.md` | General typography reference |
| `accessibility-baseline.md` | WCAG standards & color contrast |
| `rtl-and-bidi.md` | Right-to-left & bidirectional text |
| `state-coverage.md` | UI state coverage (loading, empty, error, edge case) |

---

## 5. Open Design Skills (Presentation & Asset Generation)

Located at `/home/roshan/open-design/skills/` — 28 skills for presentation design, generation, and asset creation:

| Skill | Type | Description |
|-------|------|-------------|
| `html-ppt-zhangzara-vellum` | Presentation | Vellum textured paper style HTML slides |
| `html-ppt-zhangzara-retro-windows` | Presentation | Retro Windows 95 aesthetic HTML slides |
| `html-ppt-zhangzara-soft-editorial` | Presentation | Soft editorial magazine-style HTML slides |
| `html-ppt-zhangzara-grove` | Presentation | Grove/nature-inspired HTML slides |
| `html-ppt-zhangzara-cobalt-grid` | Presentation | Cobalt blue grid-based HTML slides |
| `html-ppt-zhangzara-coral` | Presentation | Coral accent HTML slides |
| `html-ppt-zhangzara-biennale-yellow` | Presentation | Biennale yellow / art exhibition HTML slides |
| `html-ppt-zhangzara-peoples-platform` | Presentation | Peoples platform social HTML slides |
| `html-ppt-zhangzara-creative-mode` | Presentation | Creative mode HTML slides |
| `html-ppt-zhangzara-neo-grid-bold` | Presentation | Neo-grid bold HTML slides |
| `html-ppt-zhangzara-pin-and-paper` | Presentation | Pin-and-paper tactile HTML slides |
| `html-ppt-zhangzara-capsule` | Presentation | Capsule minimalist HTML slides |
| `html-ppt-zhangzara-bold-poster` | Presentation | Bold poster HTML slides |
| `html-ppt-zhangzara-sakura-chroma` | Presentation | Sakura chroma HTML slides |
| `html-ppt-zhangzara-pink-script` | Presentation | Pink script HTML slides |
| `html-ppt-zhangzara-blue-professional` | Presentation | Blue professional HTML slides |
| `html-ppt-zhangzara-stencil-tablet` | Presentation | Stencil tablet HTML slides |
| `html-ppt-zhangzara-signal` | Presentation | Signal-wave HTML slides |
| `html-ppt-zhangzara-raw-grid` | Presentation | Raw grid HTML slides |
| `html-ppt-taste-brutalist` | Presentation | Brutalist taste HTML slides |
| `html-ppt-pitch-deck` | Presentation | Pitch deck HTML slides |
| `html-ppt-weekly-report` | Presentation | Weekly report HTML slides |
| `html-ppt-graphify-dark-graph` | Presentation | Dark graph HTML slides |
| `pptx-html-fidelity-audit` | Audit | PPTX-to-HTML fidelity comparison |
| `audio-jingle` | Audio | Audio jingle generation |
| `motion-frames` | Motion | Motion frame sequence generation |
| `sprite-animation` | Motion | Sprite animation generation |
| `mobile-app` | App | Mobile app design pattern |
| `orbit-github` | Integration | GitHub orbit skill |
| `orbit-notion` | Integration | Notion orbit skill |
| `orbit-linear` | Integration | Linear orbit skill |
| `orbit-general` | Integration | General orbit skill |
| `design-brief` | Process | Design brief creation |
| `weekly-update` | Process | Weekly update design |
| `pm-spec` | Process | Product manager spec |
| `open-design-landing-deck` | Deck | Open Design landing deck |
| `dating-web` | UX | Dating web UX patterns |

---

## 6. HYPE Design Documents & Audits

Located at `hype-next/docs/`:

### Core Design Documents

| File | Size | Content |
|------|------|---------|
| `DESIGN.md` | ~25K | Canonical design tokens — colors, typography, motion, spacing, component anatomy. Source of truth for the HYPE design system. |
| `HYPE-COMPLETE-UX-AUDIT-2026-06-20.md` | 18.6K | Full UX audit: Grade C+ (Foundation B+, Token Compliance D, Motion C, Spacing C-, Component Completeness C+, Luxury UX Patterns D+). 81 token violations, 1,111 arbitrary text sizes, raw hex colors in 15+ files. |
| `HYPE-ROADMAP-C+-TO-A+.md` | — | Roadmap from grade C+ to A+. Plans each checkpoint. |
| `HYPE-NEXTJS-BUILD-AUDIT.md` | — | Next.js build verification status. |
| `HYPE-NEXTJS-IMPLEMENTATION-PLAN.md` | — | Implementation plan for Next.js rearchitecture. |
| `GAP-ANALYSIS.md` | — | Initial gap analysis. |
| `IMPLEMENTATION-PLAN.md` | — | General implementation plan. |
| `PAGE-STATUS.md` | — | Per-page completion status matrix. |
| `PRD-IMPLEMENTATION-MAP.md` | — | PRD-to-implementation tracing. |
| `REGRESSION-REPORT.md` | — | Regression test report. |
| `task.md` | — | Active tasks. |
| `plan-auth-premium.md` | — | Auth premium plan. |
| `plan-checkpoint0-foundation-cleanup.md` | — | Checkpoint 0 foundation cleanup. |
| `plan-p0-p1-p2-sprint.md` | — | P0/P1/P2 sprint plan. |

### Page Audits (14 files)

Located at `hype-next/docs/page-audits/`:

| # | Audit | Focus |
|---|-------|-------|
| 00 | `00-DESIGN-SYSTEM-FOUNDATION.md` | Design system health — tokens, variables, consistency |
| 01 | `01-HOMEPAGE.md` | Landing page — hero, categories, CTA structure |
| 02 | `02-NAVBAR-SITE-HEADER.md` | Navigation — mega menu, mobile, site header |
| 03 | `03-SHOP-PAGE.md` | Shop listing — grid, filters, product cards |
| 04 | `04-PRODUCT-DETAIL-SHOP.md` | PDP — gallery, info, add-to-cart flow |
| 05 | `05-LIVE-AUCTION-DETAIL.md` | Live auction PDP — countdown, bid panel, real-time |
| 06 | `06-CART-CHECKOUT.md` | Cart, checkout flow, payment form |
| 07 | `07-ACCOUNT-PAGES.md` | Account — orders, bids, wishlist, profile |
| 08 | `08-DASHBOARD-PAGES.md` | Dashboard — analytics, listings, orders, payouts, settings |
| 09 | `09-AUTH-PAGES.md` | Auth — login, signup, forgot password, reset |
| 10 | `10-SELL-WITH-US.md` | Sell flow — multi-step wizard |
| 11 | `11-STATIC-PAGES.md` | Static — about, contact, faq, membership, journal |
| 12 | `12-ADMIN-PORTAL.md` | Admin portal |
| 13 | `13-WAREHOUSE-AUTH.md` | Warehouse auth flow |
| 14 | `14-LOGISTICS-INFRA.md` | Logistics infrastructure |

### Premium Redesign Plans

| File | Content |
|------|---------|
| `docs/design/PREMIUM-REDESIGN-PLAN.md` | 10.3K — Full 19-phase premium redesign execution plan |
| `docs/design/PREMIUM-REDESIGN-PLAN-AUDIT.md` | 2.7K — Phase 6 audit: all P4/P5 tasks done (accessibility partial) |

### Swarm Output

| File | Content |
|------|---------|
| `docs/swarm-output/atomic-task-graph.json` | Task dependency graph |
| `docs/swarm-output/file-dependency-graph.json` | File dependency graph |

---

## 7. HYPE Core Design Artifacts (In-Repo)

Located within `hype-next/` itself:

| Artifact | Path | Relevance |
|----------|------|-----------|
| **DESIGN.md** | `/hype-next/DESIGN.md` | Canonical design tokens — colors, typography, spacing, motion rules, component anatomy |
| **tailwind.config.ts** | `/hype-next/tailwind.config.ts` | Tailwind mapping — all theme values, colors, fonts, spacing from tokens |
| **src/lib/tokens.ts** | `/hype-next/src/lib/tokens.ts` | Source-of-truth token values (colors, radius, maxWidths, type, shadows) |
| **src/lib/motion.ts** | `/hype-next/src/lib/motion.ts` | Motion primitives — easing curves, spring config, duration constants, framer-motion variants (fadeUp, stagger, cardHover, buttonPress, slideInRight, modalBackdrop, etc.) |
| **src/lib/fonts.ts** | `/hype-next/src/lib/fonts.ts` | Font configuration — Instrument Serif (display), Hanken Grotesk (body), Anton (poster) |
| **src/lib/utils.ts** | `/hype-next/src/lib/utils.ts` | Utility functions — cn(), formatINR, formatNumber, formatCompact, formatTime, splitTimer, clamp |
| **src/app/globals.css** | `/hype-next/src/app/globals.css` | Global styles — CSS variables from tokens, Tailwind directives, base layer |
| **src/app/layout.tsx** | `/hype-next/src/app/layout.tsx` | Root layout — global provider composition order |
| **src/lib/mock-data.ts** | `/hype-next/src/lib/mock-data.ts` | Product data — 24 lots with Unsplash URLs + gradient palettes |
| **CLAUDE.md** | `/hype-next/CLAUDE.md` | Project conventions — stack, architecture, data layer, component organization |

### Component Architecture (`src/components/`)

| Category | Dir | Role |
|----------|-----|------|
| UI Primitives | `ui/` | Button, card, input, label, badge, separator, textarea, skeleton |
| Motion Library | `motion/` | MotionCard, CountUp, Stagger, StaggerItem, Stepper, Modal, Tabs, Accordion, ToastProvider, PageTransition, ErrorState, EmptyState, Skeleton |
| Layout Chrome | `layout/` | site-header, footer, mega-menu, mobile-tab-bar, floating-cart-wishlist, account-menu, auth-shell, breadcrumb, sidebar, nav-marketplace, search-trigger |
| Feature Scoped | `auction/`, `shop/`, `checkout/`, `account/`, `dashboard/`, `sell/`, `home/`, `auth/`, `membership/` | Page-specific component trees |
| Cross-cutting | `shared/` | image-gallery, product-image, live-badge, timer, parallax, scroll-reveal, recently-viewed, size-guide, status-timeline, animated-counter, glass-card, client-only |
| Providers | `providers/` | smooth-scroll-provider |

---

## 8. Data Sets & Assets

| Asset | Location | Description |
|-------|----------|-------------|
| **Product Image Dataset** | `/home/roshan/Desktop/HYPE-1 (1)/hype-product-images-dataset.json` | 48 validated Unsplash URLs (2 per lot, 24 lots). Front + side/gallery views. Validated for correctness. |
| **Valid Unsplash IDs** | (in dataset) | 7 core IDs: `1542291026`, `1606107557195`, `1551107696`, `1552346154`, `1556905055`, `1620799139507`, `1523275335684` |
| **Runtime Store** | `.runtime-store/store.json` (gitignored) | File-based cart/wishlist/bids/checkout persistence |

---

## Summary: Design Resource Count

| Category | Count |
|----------|-------|
| Hermes Skills (design-relevant) | 3 core + 21 creative-adjacent + 1 frontend + 2 dev |
| HYPE .claude/skills (project-specific) | 10 skills |
| Open Design Systems (entire library) | 144 design systems with DESIGN.md |
| Open Craft Documents | 12 discipline references |
| Open Design Skills (presentation/asset) | 36+ skills |
| HYPE Design Docs & Audits | 31 documents + 14 page audits |
| HYPE Core Design Artifacts (in-repo) | 5 files (DESIGN.md, tokens.ts, motion.ts, tailwind.config.ts, fonts.ts) |
| **Total Design Resources** | **~260+** distinct design references |