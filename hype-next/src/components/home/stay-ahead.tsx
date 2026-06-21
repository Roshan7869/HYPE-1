"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { dur, ease } from "@/lib/motion";

export function StayAhead() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (email.includes("@")) setSubmitted(true);
  }

  return (
    <section className="bg-grain-dark relative overflow-hidden bg-ink py-16 text-cream-2 md:py-20 lg:py-24">
      <div className="wrap relative grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-10">
        <div>
          <span className="inline-flex items-center gap-2 text-2xs font-semibold uppercase tracking-eyebrow text-gold-light">
            <span className="h-px w-6 bg-gold" />
            The Ledger · Weekly
          </span>
          <h2 className="mt-3 font-disp text-[clamp(32px,5vw,56px)] font-normal leading-[0.95] tracking-tighter">
            Stay ahead
            <br className="md:hidden" />
            <span className="italic text-cream-2/55"> of the drop.</span>
          </h2>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-cream-2/55 md:mt-5">
            A weekly note from the floor: lots ending, new consignments, market
            notes from our specialists. No noise.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: dur.base, ease: ease.out }}
              className="flex items-center gap-3 rounded-md border border-line-light/30 bg-line-light/10 p-5"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/40 text-gold">
                <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
              <span className="text-sm text-cream-2/75">
                You&apos;re in. Watch your inbox on Friday.
              </span>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: dur.base, ease: ease.out }}
              onSubmit={handleSubmit}
              className="w-full"
            >
              <div className="group flex w-full items-center rounded-md border border-line-light/30 bg-line-light/10 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-within:border-gold/40 hover:border-line-light/50">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@studio.com"
                  required
                  className="min-w-0 flex-1 bg-transparent px-4 py-4 text-base text-cream-2 placeholder:text-cream-2/30 outline-none md:px-5 md:text-base"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="group/btn mr-1.5 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-cream-2 text-ink transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-gold hover:scale-105 active:scale-95"
                >
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    strokeWidth={2.2}
                  />
                </button>
              </div>
              <p className="mt-3 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/30">
                One note a week · Unsubscribe anytime
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
