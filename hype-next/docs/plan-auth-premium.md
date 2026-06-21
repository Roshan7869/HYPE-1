# Auth Pages Premium Varnish Plan

**Goal:** Apply a consistent premium UI/UX shell and styling to all auth pages under `src/app/`.

**Scope:**
- `src/app/login/page.tsx`
- `src/app/signup/page.tsx`
- `src/app/forgot-password/page.tsx`
- `src/app/reset-password/page.tsx`
- `src/app/authentication/page.tsx`

**Constraints (from project plan):**
- Additive-only; do not remove existing UI/UX behaviour.
- Use design tokens in `src/lib/tokens.ts`.
- Use motion primitives from `@/components/motion`.
- Standard page shell: `SiteHeader`, `Breadcrumb`, section rhythm, `Footer`.
- Unified glass/card style: `rounded-hype-lg` (20px), `border-line`, consistent labels, error banner, social button.
- No emojis.
- No new frameworks.
- Do not edit `src/components/layout/auth-shell.tsx`.

**Phases:**

| Phase | Type | Description | Output |
|-------|------|-------------|--------|
| P0 | research | Read target pages, tokens, motion barrel, layout shell | state notes |
| P1 | state | Confirm deltas: auth-shell vs standard shell, duplicated helpers, inconsistent labels | state-analysis |
| P2 | plan | Create shared auth primitives + page edit plan | this file |
| P3 | implement | Add shared components; edit each auth page | code changes |
| P4 | test | `npx tsc --noEmit && npm run lint` clean | pass |
| P5 | verify | Confirm all pages render same shell, no unused imports, motion entry present | audit |

**Shared components to create:**
- `src/components/auth/auth-card.tsx` — `MotionCard`-based entry card.
- `src/components/auth/auth-field.tsx` — standard label + error layout.
- `src/components/auth/auth-error.tsx` — standard error banner.
- `src/components/auth/auth-social-button.tsx` — Google social button.
- `src/components/auth/auth-divider.tsx` — hairline divider with uppercase label.

**Breadcrumbs:**
- Login: Home / Login
- Signup: Home / Sign up
- Forgot Password: Home / Login / Forgot password
- Reset Password: Home / Login / Reset password
- Authentication: Home / Authentication

**Verification:**
- Typecheck passes.
- Lint passes with no unused imports.
- No edits to `auth-shell.tsx`.
