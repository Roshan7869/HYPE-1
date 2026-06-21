"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StepperStep {
  label: string;
  done?: boolean;
  current?: boolean;
}

export function ListingStepper({ steps }: { steps: StepperStep[] }) {
  return (
    <motion.div
      className="mb-9 flex items-start gap-0"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {steps.map((s, i) => (
        <div key={s.label} className="flex flex-1 items-start">
          <div className={cn("flex flex-col items-center gap-2", s.current && "stp-active")}>
            <div className="relative">
              <div
                className={cn(
                  "z-[2] flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] bg-white font-disp text-lg font-extrabold transition-colors",
                  s.done
                    ? "border-ink bg-ink text-white"
                    : s.current
                      ? "border-ink bg-ink text-white"
                      : "border-line text-muted-2",
                )}
              >
                {s.done ? <Check className="h-5 w-5" strokeWidth={3} /> : i + 1}
              </div>
              {s.current && (
                <motion.div
                  className="absolute inset-0 -z-10 rounded-full bg-ink/20"
                  animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.25, 0.5] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </div>
            <div
              className={cn(
                "hidden text-center text-sm font-medium leading-tight sm:block sm:text-sm",
                s.current ? "font-semibold text-ink" : s.done ? "text-ink" : "text-muted-2",
              )}
            >
              {s.label}
            </div>
          </div>
          {i < steps.length - 1 && (
            <motion.div
              className={cn(
                "mt-6 h-[1.5px] min-w-[16px] flex-1 sm:min-w-[40px]",
                s.done ? "bg-gradient-to-r from-ink to-gold" : "bg-line",
              )}
              initial={s.done ? { scaleX: 0, originX: 0 } : undefined}
              animate={s.done ? { scaleX: 1 } : undefined}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
            />
          )}
        </div>
      ))}
    </motion.div>
  );
}

export function BackLink({ href, children }: { href: string; children?: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="mb-5 mt-7 inline-flex items-center gap-2 text-md font-medium transition-colors duration-200 hover:text-ink"
    >
      <ArrowLeft className="h-4 w-4" />
      {children ?? "Back"}
    </Link>
  );
}
