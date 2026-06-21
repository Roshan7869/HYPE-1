"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, ArrowLeft, CheckCircle2, AlertTriangle, KeyRound } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthCard, AuthField } from "@/components/auth";
import { PasswordStrengthMeter } from "@/components/auth/password-strength";
import { dur, ease, fadeUp, modalContent, reduceMotion, stagger } from "@/lib/motion";

export default function ResetPasswordPage() {
  return (
    <div className="page bg-sand">
      <SiteHeader />
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Login", href: "/login" },
          { label: "Reset password" },
        ]}
      />

      <main className="flex-1 py-10 md:py-16">
        <div className="wrap">
          <Suspense
            fallback={
              <AuthCard className="max-w-[460px]">
                <ResetSkeleton />
              </AuthCard>
            }
          >
            <ResetPasswordInner />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ResetSkeleton() {
  return (
    <div className="flex flex-col items-center py-8 text-muted">
      <motion.div
        className="h-10 w-10 rounded-full border-2 border-line border-t-ink"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
      />
      <p className="mt-4 text-base">Loading…</p>
    </div>
  );
}

function ResetPasswordInner() {
  const params = useSearchParams();
  const token = params.get("token") ?? "";

  // null = checking, true = valid, false = invalid/expired
  const [tokenState, setTokenState] = useState<null | boolean>(null);
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      // Treat empty / "expired" tokens as invalid. Otherwise valid.
      setTokenState(Boolean(token) && token !== "expired");
    }, 600);
    return () => clearTimeout(t);
  }, [token]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setDone(true);
  }

  return (
    <AuthCard className="max-w-[460px]">
      <AnimatePresence mode="wait" initial={false}>
        {tokenState === null && (
          <motion.div
            key="loading"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-8 text-muted"
          >
            <motion.div
              className="h-10 w-10 rounded-full border-2 border-line border-t-ink"
              animate={{ rotate: 360 }}
              transition={reduceMotion({
                duration: 0.9,
                repeat: Infinity,
                ease: "linear",
              })}
            />
            <p className="mt-4 text-base">Verifying reset link...</p>
          </motion.div>
        )}

        {tokenState === false && !done && (
          <motion.div
            key="invalid"
            variants={modalContent}
            initial="hidden"
            animate="show"
            exit="exit"
            transition={reduceMotion({ duration: dur.base, ease: ease.out })}
          >
            <div className="flex flex-col items-center text-center">
              <motion.div
                animate={{ x: [0, -6, 6, -4, 4, 0] }}
                transition={reduceMotion({ duration: 0.6, ease: ease.inOut })}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-500"
              >
                <AlertTriangle className="h-7 w-7" strokeWidth={1.5} />
              </motion.div>
              <h1 className="mt-6 font-disp text-2xl font-extrabold tracking-tighter text-ink">
                Link Expired or Invalid
              </h1>
              <p className="mt-2 max-w-[320px] text-base leading-[1.5] text-muted">
                This password reset link has expired or already been used. Please
                request a new one.
              </p>
            </div>
            <Link
              href="/forgot-password"
              className="mt-8 flex h-[52px] w-full items-center justify-center rounded-full bg-ink text-base font-bold text-white transition-all duration-200 hover:scale-[1.01] hover:bg-black"
            >
              Request New Link
            </Link>
          </motion.div>
        )}

        {tokenState === true && !done && (
          <motion.div
            key="form"
            variants={stagger(0.08, 0.05)}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, scale: 0.96 }}
          >
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center">
              <motion.div
                className="flex h-12 w-12 items-center justify-center rounded-full bg-cream-3"
                whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
              >
                <KeyRound className="h-6 w-6 text-ink" />
              </motion.div>
              <h1 className="mt-6 font-disp text-2xl font-extrabold tracking-tighter text-ink">
                Reset Your Password
              </h1>
              <p className="mt-2 text-base text-muted">
                Create a new password for your account.
              </p>
            </motion.div>

            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <AuthField id="pw" label="New Password">
                <div className="relative">
                  <Input
                    id="pw"
                    type={showPw ? "text" : "password"}
                    value={pw}
                    onChange={(e) => setPw(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className="pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                    aria-label="Toggle password"
                  >
                    {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <PasswordStrengthMeter password={pw} />
              </AuthField>

              <AuthField id="confirm" label="Confirm New Password">
                <div className="relative">
                  <Input
                    id="confirm"
                    type={showConfirm ? "text" : "password"}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className="pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((s) => !s)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                    aria-label="Toggle confirm"
                  >
                    {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </AuthField>

              <motion.div variants={fadeUp}>
                <Button
                  type="submit"
                  size="lg"
                  className="h-[52px] w-full text-base"
                  disabled={loading || pw.length < 8 || pw !== confirm}
                >
                  {loading ? "Resetting..." : "Reset Password"}
                </Button>
              </motion.div>
            </form>

            <motion.div variants={fadeUp}>
              <Link
                href="/login"
                className="mt-6 flex items-center justify-center gap-2 text-base font-semibold text-ink hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Login
              </Link>
            </motion.div>
          </motion.div>
        )}

        {done && (
          <motion.div
            key="success"
            variants={modalContent}
            initial="hidden"
            animate="show"
            exit="exit"
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={reduceMotion({
                type: "spring",
                stiffness: 260,
                damping: 18,
              })}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"
            >
              <CheckCircle2 className="h-8 w-8" strokeWidth={1.5} />
            </motion.div>
            <h1 className="mt-6 font-disp text-2xl font-extrabold tracking-tighter text-ink">
              Password Reset Successful
            </h1>
            <p className="mt-2 text-base leading-[1.5] text-muted">
              Your password has been updated. You can now log in with your new
              password.
            </p>
            <Link
              href="/login"
              className="mt-8 flex h-[52px] w-full items-center justify-center rounded-full bg-ink text-base font-bold text-white transition-all duration-200 hover:scale-[1.01] hover:bg-black"
            >
              Go to Login
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthCard>
  );
}
