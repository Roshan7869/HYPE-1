"use client";

import { useEffect, useState } from "react";
import { onCartWishlistChange } from "@/lib/cart-wishlist-events";

export interface CartWishlistCounts {
  cart: number;
  wishlist: number;
  /** True once the initial fetch has resolved (success or failure). */
  hydrated: boolean;
}

/**
 * Cart + wishlist badge counts.
 *
 * Lifted out of the (now-removed) `FloatingCartWishlist` widget so the nav
 * buttons in `SiteHeader` can reuse the same source of truth:
 *   1. On mount: fetch `/api/cart` + `/api/wishlist` (mock-backed).
 *   2. On mutation: live updates via the `hype:cart-changed` /
 *      `hype:wishlist-changed` window events dispatched by pages that mutate
 *      cart/wishlist state (`lib/cart-wishlist-events.ts`).
 *
 * Counts silently stay at 0 if the API is unreachable.
 */
export function useCartWishlistCounts(): CartWishlistCounts {
  const [counts, setCounts] = useState<{ cart: number; wishlist: number }>({
    cart: 0,
    wishlist: 0,
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      try {
        const [cartRes, wishRes] = await Promise.all([
          fetch("/api/cart", { cache: "no-store" }),
          fetch("/api/wishlist", { cache: "no-store" }),
        ]);
        const cartJson = cartRes.ok ? await cartRes.json() : { items: [] };
        const wishJson = wishRes.ok ? await wishRes.json() : { items: [] };
        if (cancelled) return;
        setCounts({
          cart: Array.isArray(cartJson?.items) ? cartJson.items.length : 0,
          wishlist: Array.isArray(wishJson?.items) ? wishJson.items.length : 0,
        });
      } catch {
        // Badges just stay at 0 if the API is down.
      } finally {
        if (!cancelled) setHydrated(true);
      }
    }

    hydrate();

    const unsubscribe = onCartWishlistChange((next) => setCounts(next), {
      cart: 0,
      wishlist: 0,
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  return { ...counts, hydrated };
}