# Page 09 — Auth Pages

**Status:** 🟡 NEEDS VERIFICATION
**Pages:** Login, Signup, Forgot Password, Reset Password, Authentication (OTP)

---

## Login (`/login`) — PRD 10-AUTH-LOGIN.md

### Spec
```
├── H1: "Welcome back"
├── Email input (type=email)
├── Password input (type=password, show/hide toggle)
├── Remember me checkbox
├── "Forgot password?" link
├── Submit: "Sign In" (solid black, full width)
├── Divider: "or continue with"
├── Social: Google + Apple buttons (outline)
└── "Don't have an account? Sign up" link
```

### Current
Check `src/app/login/page.tsx`:
- [ ] All fields present
- [ ] Show/hide password toggle
- [ ] Remember me
- [ ] Forgot password link → /forgot-password
- [ ] Social buttons (Google, Apple)
- [ ] Sign up link
- [ ] Validation + toasts
- [ ] Redirect after login (intended destination or /)

---

## Signup (`/signup`) — PRD 11-AUTH-SIGNUP.md

### Spec
```
├── H1: "Create your account"
├── Name input
├── Email input
├── Password input + strength meter
├── Confirm password
├── Role toggle: "I want to buy" / "I want to sell"
├── Terms checkbox (required, links to /terms)
├── Submit: "Create Account" (solid black)
├── Divider + Social buttons
└── "Already have an account? Sign in" link
```

### Current
Check `src/app/signup/page.tsx`:
- [ ] All fields
- [ ] Password strength meter (visual)
- [ ] Role toggle (buyer/seller)
- [ ] Terms checkbox required
- [ ] Social signup
- [ ] Validation: passwords match, email format, strength
- [ ] On success: redirect to intended or dashboard

---

## Forgot Password (`/forgot-password`) — PRD 12-AUTH-FORGOT-PASSWORD.md

### Spec
```
├── H1: "Reset your password"
├── Text: "Enter your email and we'll send a reset link"
├── Email input
├── Submit: "Send Reset Link"
├── Success state: "Check your inbox" + resend timer (60s)
└── "Back to sign in" link
```

### Current
Check `src/app/forgot-password/page.tsx`:
- [ ] Email input + validation
- [ ] Send button + loading state
- [ ] Success state with resend countdown
- [ ] Back to login link

---

## Reset Password (`/reset-password`) — PRD 13-AUTH-RESET-PASSWORD.md

### Spec
```
├── H1: "Set new password"
├── Password input + strength meter
├── Confirm password
├── Submit: "Reset Password"
├── Success: "Password updated. Signing in..." → redirect to /login
└── Token validation: invalid/expired token handling
```

### Current
Check `src/app/reset-password/page.tsx`:
- [ ] Token from URL params validated
- [ ] Password + confirm with strength meter
- [ ] Match validation
- [ ] Submit + loading
- [ ] Success redirect
- [ ] Expired/invalid token error handling

---

## Authentication / OTP (`/authentication`) — PRD (referenced)

### Spec
```
OTP modal/page for email/phone verification
├── 6-digit input (auto-focus, auto-advance)
├── Resend timer
├── Verify button
└── "Didn't receive? Resend" link
```

### Current
Check `src/app/authentication/page.tsx`:
- [ ] 6-digit input with auto-advance
- [ ] Resend timer
- [ ] Verify action
- [ ] Integration with signup/login flows

---

## Shared Requirements
- [ ] All forms: client-side validation + server-side (API routes)
- [ ] Toast notifications for errors/success
- [ ] Loading states on submit
- [ ] Accessibility: labels, focus management, ARIA
- [ ] Consistent styling: inputs, buttons, cards
- [ ] Mobile: full-width inputs, stacked layout
- [ ] Session: useSession hook, cookies via /api/auth/session

---

## Tasks
- [ ] Verify all 5 pages render correctly
- [ ] Test full flows: signup → OTP → login → forgot → reset
- [ ] Check password strength meter visual
- [ ] Test social auth buttons (Google, Apple)
- [ ] Verify role toggle on signup creates correct user type
- [ ] Test remember me persistence
- [ ] Check redirect logic (intended destination)
- [ ] OTP auto-advance and paste handling