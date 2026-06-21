"use client";

import { useEffect } from "react";

/**
 * Task 3.5.1 — PWA register.
 * Registers /sw.js with the browser. Silent on failure (Safari private mode etc.).
 * Logs a one-time console message so devs know it's wired.
 */
export function PwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    // Defer registration until after first paint for Lighthouse perf
    const t = window.setTimeout(() => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Silent fail — service worker is optional
      });
    }, 1500);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}