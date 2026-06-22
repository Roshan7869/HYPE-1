# 09 — Authentication Pages Audit

**Files:**
- `src/app/login/page.tsx` (196 lines)
- `src/app/signup/page.tsx` (315 lines)

## Current Architecture

**Login:**
- Split layout: left form, right product image panel
- Email + password fields
- "Remember me" checkbox
- Google OAuth button (decorative)
- Link to signup

**Signup:**
- Split layout: left form, right product image panel
- 3-step flow: Account → Details → Verify
- Email, password, name, phone, OTP verification
- Password strength meter
- Google OAuth button (decorative)

## Issues

### P0-001: Login form submission is simulated
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/login/page.tsx` lines 60-70

```tsx
async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setSubmitting(true);
  await new Promise((r) => setTimeout(r, 800));
  setSubmitting(false);
  // No redirect, no auth, no token
}
```

The login form prevents default, waits 800ms, sets submitting to false, and... nothing. No authentication, no redirect, no error handling. The user stays on the login page.

**Fix:**
```tsx
async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setSubmitting(true);
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, remember }),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    router.push('/account/bids');
  } catch (err) {
    setError('Invalid email or password');
  } finally {
    setSubmitting(false);
  }
}
```

### P0-002: Signup form submission is simulated
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/signup/page.tsx` lines 70-90

Same pattern — setTimeout, no actual account creation, no OTP sent.

### P0-003: Google OAuth button is decorative
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/login/page.tsx` line 130, `src/app/signup/page.tsx` line 260

```tsx
<button className="...">
  <GoogleIcon /> Continue with Google
</button>
```

No `onClick` handler. No OAuth flow. Button does nothing.

**Fix:** Either implement Google OAuth (using NextAuth or custom) or remove the button entirely. A non-functional OAuth button erodes trust.

### P0-004: No "Forgot password" link
**Category:** Functionality
**Severity:** Critical
**File:** `src/app/login/page.tsx`

There is no "Forgot password?" link anywhere on the login page. This is a standard auth requirement — users who forget their password have no recovery path.

**Fix:** Add below the password field:
```tsx
<div className="flex items-center justify-between">
  <label className="flex items-center gap-2">
    <input type="checkbox" ... /> Remember me
  </label>
  <Link href="/forgot-password" className="text-sm font-semibold text-ink underline">
    Forgot password?
  </Link>
</div>
```

### P1-001: No error states for invalid credentials
**Category:** Functionality
**Severity:** Major
**File:** `src/app/login/page.tsx`

No error message display. If login fails (in a real implementation), there's no UI to show "Invalid email or password".

**Fix:** Add error state:
```tsx
{error && (
  <div className="rounded-md bg-error-subtle p-3 text-sm font-semibold text-error">
    {error}
  </div>
)}
```

### P1-002: Signup OTP step doesn't send real OTP
**Category:** Functionality
**Severity:** Major
**File:** `src/app/signup/page.tsx` lines 200-230

The OTP step shows a 6-digit input grid, but:
1. No OTP is actually sent
2. Any input is accepted (no validation)
3. The "Verify" button just advances the step

**Fix:** Generate OTP, send via SMS/email, validate input against sent OTP:
```tsx
async function sendOTP() {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  await fetch('/api/auth/send-otp', { method: 'POST', body: JSON.stringify({ phone, otp }) });
  setExpectedOTP(otp);
}
```

### P1-003: No terms/privacy checkbox on signup
**Category:** Functionality
**Severity:** Major
**File:** `src/app/signup/page.tsx`

No "I agree to Terms of Service and Privacy Policy" checkbox. This is legally required for Indian e-commerce (IT Act 2000, DPDP Act 2023).

**Fix:** Add before signup submit:
```tsx
<label className="flex items-start gap-2">
  <input type="checkbox" required className="mt-1" />
  <span className="text-sm text-muted">
    I agree to the <Link href="/terms" className="underline">Terms</Link> and 
    <Link href="/privacy" className="underline">Privacy Policy</Link>
  </span>
</label>
```

### P1-004: tracking-[0.18em] arbitrary violations
**Category:** Design System
**Severity:** Minor
**File:** `src/app/login/page.tsx` lines 80, 88
**File:** `src/app/signup/page.tsx` lines 100, 108
**Code:** `tracking-[0.18em]`
**Fix:** Use `tracking-eyebrow` token.

### P2-001: No social proof on auth pages
**Category:** Trust
**Severity:** Minor

No "Join 100K+ collectors" or "Trusted by 50K+ buyers" trust signals. These reduce signup friction.

**Fix:** Add to the right panel below product image:
```tsx
<div className="mt-6 text-center text-sm text-white/70">
  Join 100,000+ collectors bidding on HYPE
</div>
```

### P2-002: No "Login as guest" option
**Category:** Functionality
**Severity:** Minor

No option to browse/bid without creating an account. Some luxury buyers prefer to browse first.

**Fix:** Add "Continue as guest" link that redirects to shop. Prompt login at checkout.

## What's Working

- Split layout (form left, product image right) — luxury feel
- Password strength meter on signup — good security UX
- 3-step signup flow (Account → Details → Verify) — progressive disclosure
- Password show/hide toggle — good UX
- Responsive layout — form stacks on mobile
- Product image panel with dark overlay — visually strong
- OTP input grid (6 boxes) — well-designed (if non-functional)
- Breadcrumb on both pages — navigation aid
- SectionReveal animations — smooth entrance

## Verdict

The auth pages have excellent visual design and structure (split layout, multi-step signup, password strength). The critical issue is that NOTHING works — login doesn't log in, signup doesn't create accounts, Google OAuth is decorative, OTP is fake, and there's no forgot password link. These are backend integration tasks, but the "forgot password" missing link is a pure UX gap. The Google OAuth button should be removed until implemented — a dead button is worse than no button.