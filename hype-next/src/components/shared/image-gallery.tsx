"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  /** Image URLs in display order. First image is the main hero shot. */
  images: string[];
  /** Accessible alt text (shared across all images unless overridden). */
  alt: string;
  /** Optional eyebrow chip rendered top-left of hero. */
  eyebrow?: string;
  /** Optional className for outer wrapper. */
  className?: string;
}

const ZOOM_BG =
  "bg-[radial-gradient(circle_at_30%_30%,#fff8eb,#c4a882_55%,#5a4a36_100%)]";

/**
 * PDP image gallery with thumb strip and click-to-zoom.
 * Pan via mouse-move when zoomed. Keyboard: ← / → to step, Esc to close zoom.
 * Pure additive — no removal of `<ProductImage>` or any other existing block.
 */
export function ImageGallery({ images, alt, eyebrow, className }: ImageGalleryProps) {
  const [idx, setIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const mainRef = useRef<HTMLDivElement | null>(null);

  const total = Math.max(images.length, 1);
  const current = images[idx] ?? images[0];

  const step = useCallback(
    (delta: number) => {
      setIdx((i) => (i + delta + total) % total);
    },
    [total],
  );

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!zoomed) return;
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  }

  return (
    <div className={cn("space-y-3", className)}>
      {/* Hero */}
      <div
        ref={mainRef}
        className={cn(
          "group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-md border border-line/40",
          ZOOM_BG,
        )}
        onClick={() => setZoomed(true)}
        onMouseMove={onMove}
        role="button"
        tabIndex={0}
        aria-label={`${alt} — click to zoom`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "Enter" || e.key === " ") setZoomed(true);
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current ?? idx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: current ? `url(${current})` : undefined }}
            aria-label={alt}
          />
        </AnimatePresence>

        {/* Eyebrow */}
        {eyebrow && (
          <div className="absolute left-4 top-4 z-[1] inline-flex items-center gap-1.5 rounded-full border border-cream-2/30 bg-cream-2/15 px-3 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2 backdrop-blur-sm">
            {eyebrow}
          </div>
        )}

        {/* Zoom hint */}
        <div className="absolute right-4 top-4 z-[1] inline-flex items-center gap-1 rounded-full border border-cream-2/30 bg-cream-2/15 px-2.5 py-1 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2 opacity-0 transition-opacity group-hover:opacity-100">
          <ZoomIn className="h-3 w-3" />
          Zoom
        </div>

        {/* Step controls (hover) */}
        {total > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-[1] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-cream-2/30 bg-cream-2/15 text-cream-2 opacity-0 backdrop-blur-sm transition-opacity hover:bg-cream-2/25 group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-[1] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-cream-2/30 bg-cream-2/15 text-cream-2 opacity-0 backdrop-blur-sm transition-opacity hover:bg-cream-2/25 group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Counter pill */}
        {total > 1 && (
          <div className="absolute bottom-4 right-4 z-[1] rounded-full border border-cream-2/30 bg-cream-2/15 px-2.5 py-1 font-disp text-xs tracking-tight text-cream-2 backdrop-blur-sm">
            {idx + 1} / {total}
          </div>
        )}
      </div>

      {/* Thumb strip */}
      {total > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.slice(0, 4).map((url, i) => (
            <button
              key={url + i}
              onClick={() => setIdx(i)}
              aria-label={`View image ${i + 1}`}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-md border transition-all",
                ZOOM_BG,
                idx === i
                  ? "border-ink ring-2 ring-ink/15"
                  : "border-line/40 opacity-70 hover:opacity-100",
              )}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${url})` }}
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence initial={false}>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-6"
            onClick={() => setZoomed(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setZoomed(false);
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Zoomed image"
            tabIndex={-1}
          >
            <div
              className="relative h-full w-full max-w-5xl cursor-zoom-out"
              onMouseMove={onMove}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="h-full w-full bg-cover bg-no-repeat"
                style={{
                  backgroundImage: current ? `url(${current})` : undefined,
                  backgroundPosition: `${origin.x}% ${origin.y}%`,
                  backgroundSize: "180%",
                }}
                aria-label={alt}
              />
            </div>
            {total > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  className="absolute left-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream-2/30 bg-cream-2/15 text-cream-2 backdrop-blur-sm hover:bg-cream-2/25"
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  className="absolute right-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream-2/30 bg-cream-2/15 text-cream-2 backdrop-blur-sm hover:bg-cream-2/25"
                  aria-label="Next"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-cream-2/30 bg-cream-2/15 px-4 py-2 text-xs font-semibold uppercase tracking-eyebrow text-cream-2 backdrop-blur-sm">
              {idx + 1} / {total} · Esc to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
