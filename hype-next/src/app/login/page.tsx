"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, Lock } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AuthCard,
  AuthError,
  AuthField,
} from "@/components/auth";
import { reduceMotion } from "@/lib/motion";

export default function LoginPage() {
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, remember }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Invalid email or password");
        return;
      }
      // Redirect to account on success
      window.location.href = "/account/profile";
    } catch {
      setError("Something went wrong. Please try again.");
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
          { label: "Login" },
        ]}
      />

      <main className="flex-1 py-10 md:py-16">
        <div className="wrap">
          <AuthCard>
            <Lock className="mx-auto mb-3 h-7 w-7 text-gold" strokeWidth={1.4} />
            <h1 className="text-center font-disp text-2xl font-bold tracking-tight text-ink">
              Login to Your Account
            </h1>
            <p className="mt-2 text-center text-base text-muted">
              Enter your email and password to continue
            </p>

            <div className="mt-8">
              <form onSubmit={onSubmit} className="space-y-5">
              <AuthField id="email" label="Email Address">
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </AuthField>

              <AuthField id="password" label="Password">
                <div className="relative">
                  <Input
                    id="password"
                    type={show ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                  >
                    {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </AuthField>

              <div className="flex items-center justify-between pt-1">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={remember}
                    onClick={() => setRemember((r) => !r)}
                    className={`flex h-[18px] w-[18px] items-center justify-center rounded border-2 transition-colors ${
                      remember ? "border-ink bg-ink text-white" : "border-line bg-white"
                    }`}
                  >
                    {remember && (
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
                  <span className="text-base text-muted">Remember me</span>
                </label>
                <Link
                  href="/forgot-password"
                  className="text-base font-semibold text-ink underline-offset-4 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-6 h-[52px] w-full text-base"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Login to Account"}
              </Button>

              <AnimatePresence initial={false}>
                {error && (
                  <motion.div
                    key="err"
                    initial={{ opacity: 0, y: -6, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -6, height: 0 }}
                    transition={reduceMotion({ duration: 0.25 })}
                    style={{ overflow: "hidden" }}
                  >
                    <AuthError>{error}</AuthError>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
            </div>

            <p className="mt-7 text-center text-base text-muted">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-bold text-ink underline-offset-4 hover:underline"
              >
                Sign up
              </Link>
            </p>
          </AuthCard>
        </div>
      </main>

      <Footer />
    </div>
  );
}
