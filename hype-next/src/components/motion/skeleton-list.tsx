"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

interface SkeletonListProps {
  /** Number of placeholder rows (for display only — does not render extra rows). */
  count?: number; // eslint-disable-line @typescript-eslint/no-unused-vars
  /** ms the skeletons are shown before resolving. Default 600ms. */
  delay?: number;
  /** Class for the wrapper. */
  className?: string;
}

/**
 * Skeleton list that auto-resolves after `delay` ms.
 * Use as `loading={true}` preview for sections that fetch from the server.
 * Additive: replaces nothing, sits inside any container.
 */
export function SkeletonList({ delay = 600, className }: SkeletonListProps) {
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setResolved(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <AnimatePresence mode="wait">
      {resolved ? (
        <motion.div
          key="resolved"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className={`flex items-center gap-2 text-xs font-semibold text-emerald-700 ${className ?? ""}`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          Data loaded
        </motion.div>
      ) : (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={`flex items-center gap-2 text-xs font-semibold text-muted ${className ?? ""}`}
        >
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Loading…
        </motion.div>
      )}
    </AnimatePresence>
  );
}
