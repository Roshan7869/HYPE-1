"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, AlertCircle, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AuthCard,
  AuthField,
} from "@/components/auth";
import {
  PasswordStrengthMeter,
  getPasswordStrength,
} from "@/components/auth/password-strength";
import { OtpModal } from "@/components/auth/otp-modal";

export default function SignupPage() {
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [otpOpen, setOtpOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const strength = getPasswordStrength(password);
  const passwordsValid = strength.score === 4 && password === confirm;
  const canSubmit = name && email && phone.length === 10 && passwordsValid && agreed;

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter a valid email address";
    if (phone.length !== 10) e.phone = "Enter a 10-digit mobile number";
    if (strength.score < 4) e.password = "Password does not meet all requirements";
    if (password !== confirm) e.confirm = "Passwords do not match";
    if (!agreed) e.terms = "You must agree to the terms";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    setLoading(false);
    setOtpOpen(true);
  }

  async function completeSignup() {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors((prev) => ({ ...prev, email: data.error ?? "Signup failed" }));
        return;
      }
      setOtpOpen(false);
      window.location.href = "/account/profile";
    } catch {
      setErrors((prev) => ({ ...prev, terms: "Something went wrong. Please try again." }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page bg-sand">
      <SiteHeader />
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Sign up" },
        ]}
      />

      <main className="flex-1 py-10 md:py-16">
        <div className="wrap">
          <AuthCard className="max-w-[480px]">
            <h1 className="text-center font-disp text-2xl font-bold tracking-tight text-ink">
              Create Your Account
            </h1>
            <div className="mx-auto mt-3 flex w-32 items-center gap-2">
              <div className="h-px flex-1 bg-line" />
              <Sparkles className="h-3 w-3 text-gold-dark" strokeWidth={1.8} />
              <div className="h-px flex-1 bg-line" />
            </div>
            <p className="mt-3 text-center text-base text-muted">
              Join India&apos;s premier live auction marketplace
            </p>

            <div className="mt-8">
              <form onSubmit={onSubmit} className="space-y-5">
              <AuthField id="name" label="Full Name" error={errors.name}>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Roshan Kumar"
                  autoComplete="name"
                />
              </AuthField>

              <AuthField id="email" label="Email Address" error={errors.email}>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </AuthField>

              <AuthField id="phone" label="Phone Number" error={errors.phone}>
                <div className="flex">
                  <span className="flex h-11 w-[60px] flex-none items-center justify-center rounded-l-md border border-r-0 border-line bg-cream-3 text-base font-semibold text-ink">
                    +91
                  </span>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    placeholder="9876543210"
                    autoComplete="tel-national"
                    className="rounded-l-none"
                  />
                </div>
              </AuthField>

              <AuthField id="password" label="Password" error={errors.password}>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                  >
                    {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <PasswordStrengthMeter password={password} />
              </AuthField>

              <AuthField id="confirm" label="Confirm Password" error={errors.confirm}>
                <div className="relative">
                  <Input
                    id="confirm"
                    type={showConfirm ? "text" : "password"}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((s) => !s)}
                    aria-label="Toggle confirm password"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                  >
                    {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </AuthField>

              <div>
                <label className="flex cursor-pointer items-start gap-2.5">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={agreed}
                    onClick={() => setAgreed((a) => !a)}
                    className={`mt-0.5 flex h-[18px] w-[18px] flex-none items-center justify-center rounded border-2 transition-colors ${
                      agreed ? "border-ink bg-ink text-white" : "border-line bg-white"
                    }`}
                  >
                    {agreed && (
                      <svg
                        viewBox="0 0 12 10"
                        className="h-2.5 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M1 5l3 3 7-7" />
                      </svg>
                    )}
                  </button>
                  <span className="text-base leading-[1.5] text-muted">
                    I agree to the{" "}
                    <Link
                      href="/terms"
                      className="font-semibold text-ink underline-offset-4 hover:underline"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="font-semibold text-ink underline-offset-4 hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {errors.terms && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-error">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.terms}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-[52px] w-full text-base"
                disabled={!canSubmit || loading}
              >
                {loading ? "Creating account..." : "Create Account"}
              </Button>
            </form>
            </div>

            <p className="mt-7 text-center text-base text-muted">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-ink underline-offset-4 hover:underline"
              >
                Login
              </Link>
            </p>
          </AuthCard>
        </div>
      </main>

      <Footer />

      <OtpModal
        open={otpOpen}
        phone={phone}
        onVerify={completeSignup}
        onClose={() => setOtpOpen(false)}
      />
    </div>
  );
}
