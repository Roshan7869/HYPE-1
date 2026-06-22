"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, KeyRound } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AuthCard,
  AuthField,
} from "@/components/auth";
import { reduceMotion } from "@/lib/motion";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    setCooldown(60);
    try {
      await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {
      // ignore — UI cooldown is the key UX
    }
    const t = setInterval(() => {
      setCooldown((c) => {
        if (c <= 1) {
          clearInterval(t);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
  }

  return (
    <div className="page bg-sand">
      <SiteHeader />
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Login", href: "/login" },
          { label: "Forgot password" },
        ]}
      />

      <main className="flex-1 py-10 md:py-16">
        <div className="wrap">
          <AuthCard>
            <AnimatePresence mode="wait" initial={false}>
              {!sent ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={reduceMotion({ duration: 0.3 })}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream-3">
                      <KeyRound className="h-6 w-6 text-gold" />
                    </div>
                    <h1 className="mt-6 font-disp text-2xl font-extrabold tracking-tighter text-ink">
                      Forgot Your Password?
                    </h1>
                    <p className="mt-2 max-w-[320px] text-base leading-[1.5] text-muted">
                      Enter your email and we&apos;ll send you instructions to reset your password.
                    </p>
                  </div>

                  <form onSubmit={onSubmit} className="mt-8 space-y-5">
                    <AuthField id="email" label="Email Address" error={error ?? undefined}>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                      />
                    </AuthField>

                    <Button
                      type="submit"
                      size="lg"
                      className="h-[52px] w-full text-base"
                      disabled={loading}
                    >
                      {loading ? "Sending..." : "Send Reset Link"}
                    </Button>
                  </form>

                  <Link
                    href="/login"
                    className="mt-6 flex items-center justify-center gap-2 text-base font-semibold text-ink hover:underline"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back to Login
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={reduceMotion({
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  })}
                >
                  <div className="flex flex-col items-center text-center">
                    <CheckCircle2
                      className="h-12 w-12 text-gold-dark"
                      strokeWidth={1.5}
                    />
                    <h1 className="mt-6 font-disp text-2xl font-extrabold tracking-tighter text-ink">
                      Check Your Email
                    </h1>
                    <p className="mt-2 text-base leading-[1.5] text-muted">
                      We&apos;ve sent a password reset link to{" "}
                      <span className="font-semibold text-ink">{email}</span>. The
                      link expires in 24 hours.
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={resend}
                      disabled={cooldown > 0}
                      className="h-[52px] flex-1 rounded-full border-2 border-ink text-base font-bold text-ink transition-colors hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend email"}
                    </button>
                    <Link
                      href="/login"
                      className="flex h-[52px] flex-1 items-center justify-center rounded-full bg-ink text-base font-bold text-white transition-colors hover:bg-ink/90"
                    >
                      Back to Login
                    </Link>
                  </div>

                  <p className="mt-6 text-center text-sm text-muted">
                    Didn&apos;t get it? Check your spam folder.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </AuthCard>
        </div>
      </main>

      <Footer />
    </div>
  );
}
