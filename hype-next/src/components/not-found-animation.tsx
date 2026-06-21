"use client";

import { motion } from "framer-motion";
import { reduceMotion } from "@/lib/motion";

export function NotFoundAnimation({
  children,
  className,
  delay = 0,
  type = "fadeUp",
}: {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
  type?: "scale" | "fadeUp" | "fadeIn";
}) {
  if (type === "scale") {
    return (
      <motion.p
        aria-hidden
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={reduceMotion({ duration: 0.7, ease: [0.16, 1, 0.3, 1] })}
        className={className}
      >
        {children}
      </motion.p>
    );
  }

  if (type === "fadeIn") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduceMotion({ duration: 0.5, delay })}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion({ duration: 0.5, delay })}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function NotFound404() {
  return (
    <motion.p
      aria-hidden
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={reduceMotion({ duration: 0.7, ease: [0.16, 1, 0.3, 1] })}
      className="select-none font-disp text-[160px] font-extrabold leading-[0.9] tracking-tighter text-ink/[0.08] md:text-[200px]"
    >
      404
    </motion.p>
  );
}

export function NotFoundHeading() {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion({ duration: 0.5, delay: 0.1 })}
      className="-mt-10 font-disp text-2xl font-extrabold tracking-tighter text-ink md:text-headline"
    >
      Page Not Found
    </motion.h1>
  );
}

export function NotFoundSubtext() {
  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={reduceMotion({ duration: 0.5, delay: 0.18 })}
      className="mt-3 max-w-md text-base leading-[1.6] text-muted"
    >
      The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
    </motion.p>
  );
}

export function NotFoundButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion({ duration: 0.5, delay: 0.25 })}
      className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
    >
      <a
        href="/shop"
        className="inline-flex h-12 items-center rounded-full bg-ink px-8 text-base font-bold text-white transition-colors hover:bg-black"
      >
        Browse Products
      </a>
      <a
        href="/"
        className="inline-flex h-12 items-center rounded-full border-[1.5px] border-ink px-8 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-white"
      >
        Go Home
      </a>
    </motion.div>
  );
}