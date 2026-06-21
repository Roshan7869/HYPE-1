"use client";

import { useEffect, useState } from "react";
import { splitTimer } from "@/lib/utils";

interface TimerProps {
  /** Total seconds to count down from. */
  initialSeconds: number;
  className?: string;
  variant?: "hero" | "card" | "inline";
}

/**
 * Live countdown timer. Decrements every second.
 * Renders "--:--" placeholder on SSR / first paint to avoid hydration
 * mismatch from time elapsing between server and client render.
 */
export function Timer({ initialSeconds, className = "", variant = "card" }: TimerProps) {
  const [mounted, setMounted] = useState(false);
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = setInterval(() => {
      setSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [seconds]);

  const { hours, minutes, seconds: secs } = splitTimer(seconds);
  const showHours = seconds >= 3600;

  const label = `${showHours ? hours + " hours " : ""}${minutes} minutes ${secs} seconds remaining`;

  // SSR + first client paint: show static placeholder to avoid mismatch
  if (!mounted) {
    const placeholder = showHours ? "--:--:--" : "--:--";
    if (variant === "hero") {
      return (
        <span aria-live="polite" aria-label={label} className={`flex items-start gap-[14px] font-disp font-extrabold ${className}`}>
          <span className="text-3xl tracking-tight">{placeholder}</span>
        </span>
      );
    }
    return (
      <span aria-live="polite" aria-label={label} className={className}>
        {placeholder}
      </span>
    );
  }

  if (variant === "hero") {
    const urgent = seconds > 0 && seconds <= 120;
    return (
      <span
        aria-live="polite"
        aria-label={label}
        className={`flex items-start gap-[14px] font-disp font-extrabold transition-colors duration-300 ${
          urgent ? "text-live animate-pulse" : ""
        } ${className}`}
      >
        <span className="text-3xl tracking-tight">{showHours ? hours : minutes}</span>
        <span className="text-headline">:</span>
        <span className="text-3xl tracking-tight">{showHours ? minutes : secs}</span>
        {showHours && (
          <>
            <span className="text-headline">:</span>
            <span className="text-3xl tracking-tight">{secs}</span>
          </>
        )}
      </span>
    );
  }

  if (variant === "inline") {
    const urgent = seconds > 0 && seconds <= 120;
    return (
      <span
        aria-live="polite"
        aria-label={label}
        className={`${urgent ? "text-live animate-pulse" : ""} ${className}`}
      >
        {showHours ? `${hours}:${minutes}:${secs}` : `${minutes}:${secs}`}
      </span>
    );
  }

  // card
  const urgentCard = seconds > 0 && seconds <= 120;
  return (
    <span
      aria-live="polite"
      aria-label={label}
      className={`${urgentCard ? "text-live animate-pulse" : ""} ${className}`}
    >
      {showHours ? `${hours}:${minutes}:${secs}` : `${minutes}:${secs}`}
    </span>
  );
}
