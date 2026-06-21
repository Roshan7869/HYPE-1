"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.error("[HYPE Error Boundary]", error);
    }
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h2 className="font-disp text-hero font-extrabold tracking-tighter text-ink">
        Something went wrong
      </h2>
      <p className="mt-3 max-w-md text-base leading-relaxed text-ink-muted">
        An unexpected error occurred. Please try again or go back to the home page.
      </p>
      <div className="mt-8 flex gap-4">
        <button
          onClick={reset}
          className="inline-flex h-12 items-center rounded-full bg-ink px-8 text-base font-bold text-cream-2 transition-colors hover:bg-black active:scale-[0.97]"
        >
          Try Again
        </button>
        <a
          href="/"
          className="inline-flex h-12 items-center rounded-full border border-ink px-8 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-cream-2 active:scale-[0.97]"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}
