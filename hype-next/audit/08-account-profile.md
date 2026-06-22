# 08 — Account: Profile & Settings Audit

**File:** `src/app/account/profile/page.tsx` (908 lines)

## Current Architecture

- AccountShell wrapper with breadcrumb
- 6 settings sections: Profile, Addresses, Security, Notifications, Payments, Account (danger zone)
- Tab-based navigation within settings
- Toast notifications on save
- Password strength meter
- Inline mock data for addresses and payment methods

## Issues

### P1-001: All form submissions are simulated
**Category:** Functionality
**Severity:** Major
**File:** `src/app/account/profile/page.tsx` lines 220-225

```tsx
onSubmit={(event) => {
  event.preventDefault();
  toast("Profile details saved", "success");
}}
```

No actual API call. Just prevents default and shows a toast. Same pattern for all sections (password, notifications, addresses, payments).

**Fix:** Wire to API:
```tsx
onSubmit={async (event) => {
  event.preventDefault();
  await fetch('/api/account/profile', { method: 'PUT', body: formData });
  toast("Profile details saved", "success");
}}
```

### P1-002: No avatar upload functionality
**Category:** Functionality
**Severity:** Major
**File:** `src/app/account/profile/page.tsx` lines 178-184

```tsx
<button
  type="button"
  className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gold text-ink transition-transform active:scale-[0.97]"
  aria-label="Upload profile photo"
>
  <Camera className="h-4 w-4" aria-hidden />
</button>
```

Camera button exists but does nothing. No file input, no upload handler.

**Fix:**
```tsx
const fileInputRef = useRef<HTMLInputElement>(null);

<button onClick={() => fileInputRef.current?.click()} aria-label="Upload profile photo">
  <Camera className="h-4 w-4" />
</button>
<input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
```

### P1-003: Address delete has no confirmation
**Category:** Functionality
**Severity:** Minor
**File:** `src/app/account/profile/page.tsx` lines 309-311

```tsx
function removeAddress(id: string) {
  setAddresses((items) => items.filter((item) => item.id !== id));
  toast("Address removed", "success");
}
```

Instant deletion with no confirmation dialog. Users can accidentally delete addresses.

**Fix:** Add confirmation:
```tsx
if (!confirm("Remove this address?")) return;
```

Or use a modal dialog for better UX.

### P1-004: No email change functionality
**Category:** Functionality
**Severity:** Minor
**File:** `src/app/account/profile/page.tsx` line 240

```tsx
<Input id="email" ... defaultValue="roshan@example.com" readOnly className="bg-cream-3" />
<VerifiedBadge />
```

Email is read-only with a "Verified" badge. No way to change email. This is common (email change requires verification flow) but should be documented.

**Fix:** Add "Change email" link that opens a verification flow (send OTP to new email, verify, update).

### P2-001: Payment methods section has no "Add Card" flow
**Category:** Functionality
**Severity:** Minor

The Payments section shows 2 existing methods (HDFC card, UPI) but no "Add new card" or "Add UPI" button.

**Fix:** Add "Add Payment Method" button that opens a form (card number, expiry, CVV) or UPI ID input.

### P2-002: Notification toggles use raw checkboxes
**Category:** Visual
**Severity:** Cosmetic
**File:** `src/app/account/profile/page.tsx` lines 498-500

```tsx
<input type="checkbox" checked={checked} onChange={...} />
```

Raw HTML checkboxes. Should use a styled toggle switch for better luxury feel.

**Fix:** Create a Toggle component or use `@/components/ui/toggle`:
```tsx
<Toggle checked={checked} onChange={...} />
```

### P2-003: "Danger Zone" has no destructive actions
**Category:** Functionality
**Severity:** Minor

The "Account" tab (labeled with AlertTriangle icon) doesn't show any actual destructive actions (delete account, deactivate, export data).

**Fix:** Add:
- "Download my data" (GDPR compliance)
- "Deactivate account" (temporary)
- "Delete account" (permanent, with confirmation)

### P2-004: No 2FA setup flow
**Category:** Functionality
**Severity:** Minor
**File:** `src/app/account/profile/page.tsx` lines 432-443

The Security section mentions "Two-step verification" but it's just an informational box. No setup flow, no QR code, no OTP verification.

**Fix:** Add "Enable 2FA" button that opens setup flow:
1. Enter phone number
2. Receive OTP
3. Verify OTP
4. 2FA enabled

### P2-005: tracking-[0.12em] and tracking-[0.18em] arbitrary violations
**Category:** Design System
**Severity:** Minor
**File:** `src/app/account/profile/page.tsx` lines 191, 80, 122, 128, 135, 150
**Code:** `tracking-[0.12em]`, `tracking-[0.18em]`
**Fix:** Use `tracking-eyebrow` (0.15em) or add `tracking-label` token.

## What's Working

- AccountShell wrapper with breadcrumb — consistent
- 6 comprehensive settings sections — good coverage
- Tab-based navigation with icons — clear and organized
- Account overview card with avatar, name, verified badge, and stats — excellent
- Password strength meter with real-time feedback — good security UX
- Password show/hide toggle — good UX
- Password match validation — prevents typos
- Address management with default selection — functional
- Toast notifications on save — good feedback
- Responsive layout — works on mobile
- Semantic colors: success, warning, gold, ink, muted — token-compliant
- FormField component with labels, hints, and errors — well-structured
- SettingsCard component with title, description, action — consistent

## Verdict

The profile/settings page is the most feature-complete account page. It has 6 well-organized sections with good visual design. The main gap is that nothing actually saves — all form submissions are simulated. The avatar upload button does nothing, payment methods can't be added, and 2FA has no setup flow. These are backend integration tasks, not UX issues. The UX foundation is solid.