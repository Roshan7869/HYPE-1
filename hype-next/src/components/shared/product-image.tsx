"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Gucci-style product image crossfade.
 *
 * Two absolutely-positioned images stacked via z-index. On hover, the
 * primary image crossfades to the alternate view with a subtle scale
 * (1.05 → 1.0) on the alternate layer. Uses next/image for optimization,
 * lazy loading, and proper <img> tags (SEO, OG, accessibility).
 *
 * Graceful degradation: if no alternate image is provided, the primary
 * image does a simple scale(1.04) zoom on hover. If no primaryUrl is
 * provided, only the gradient fallback renders.
 *
 * Easing: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` — "luxury ease".
 */

const LUXURY_EASE = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

interface ProductImageProps {
  primaryUrl?: string;
  /** Optional alternate/hover image. Falls back to a scale zoom if omitted. */
  hoverUrl?: string;
  /** Background gradient (3-stop) used while loading or as fallback. */
  gradient: string;
  /** Aspect ratio of the image container. Default 4/5 (tall portrait). */
  aspect?: string;
  className?: string;
  /** Optional overlay rendered above both image layers (badges, text). */
  overlay?: React.ReactNode;
  /** Internal padding (matches `p-` class) for the overlay. */
  overlayPadding?: string;
  /** Bottom-up dark gradient opacity (0-1) for legibility. */
  bottomGradient?: number;
  /** When true, the parent will be considered "always hovered" (e.g. on mobile). */
  forceHover?: boolean;
  /** Children for any extra layered elements (e.g. a permanent label). */
  children?: React.ReactNode;
  /** Round the container. Default true. */
  rounded?: boolean;
  /** Alt text for the primary image (accessibility). Defaults to empty (decorative). */
  alt?: string;
  /** Sizes attribute for next/image responsive loading. */
  sizes?: string;
  /** When true, marks the image as priority (loads eagerly, for above-the-fold). */
  priority?: boolean;
}

export function ProductImage({
  primaryUrl,
  hoverUrl,
  gradient,
  aspect = "4/5",
  className,
  overlay,
  overlayPadding = "p-3.5",
  bottomGradient = 0.5,
  forceHover = false,
  children,
  rounded = true,
  alt = "",
  sizes = "(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw",
  priority = false,
}: ProductImageProps) {
  const [hovered, setHovered] = useState(false);

  // Reduced motion
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const showAlt = (hovered || forceHover) && !!hoverUrl && !reduceMotion;
  const showZoom = (hovered || forceHover) && !hoverUrl && !reduceMotion;

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        rounded && "rounded-md",
        className,
      )}
      style={{ aspectRatio: aspect, background: gradient }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Primary image layer — next/image with fill */}
      {primaryUrl && (
        <div
          className="absolute inset-0"
          style={{
            opacity: showAlt ? 0 : 1,
            transition: `opacity 500ms ${LUXURY_EASE}`,
          }}
        >
          <Image
            src={primaryUrl}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn(
              "object-cover",
              !hoverUrl && showZoom && "transition-transform",
            )}
            style={
              !hoverUrl
                ? {
                    transform: showZoom ? "scale(1.04)" : "scale(1)",
                    transition: `transform 700ms ${LUXURY_EASE}`,
                  }
                : undefined
            }
          />
        </div>
      )}

      {/* Hover (alternate) image layer — crossfades in on hover */}
      {hoverUrl && (
        <div
          className="absolute inset-0"
          style={{
            opacity: showAlt ? 1 : 0,
            transform: showAlt ? "scale(1)" : "scale(1.05)",
            transition: `opacity 700ms ${LUXURY_EASE}, transform 700ms ${LUXURY_EASE}`,
            willChange: "opacity, transform",
          }}
        >
          <Image
            src={hoverUrl}
            alt=""
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>
      )}

      {/* Bottom-up dark gradient for legibility */}
      {bottomGradient > 0 && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
          style={{
            background: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,${bottomGradient}) 100%)`,
          }}
          aria-hidden
        />
      )}

      {/* Palette multiply overlay (warm-tinted) */}
      <div className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-30" aria-hidden />

      {/* Foreground overlay (badges, labels) */}
      {overlay && (
        <div className={cn("pointer-events-none absolute inset-0 z-[1]", overlayPadding)}>
          {overlay}
        </div>
      )}

      {children}
    </div>
  );
}
