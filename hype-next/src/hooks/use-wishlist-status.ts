"use client";

import { useEffect, useState } from "react";

interface WishlistStatus {
  isSaved: boolean;
  isLoading: boolean;
}

/**
 * Check if a single auction is in the user's wishlist.
 *
 * On mount, fetches `/api/wishlist` and checks membership.
 * Listens for `hype:wishlist-changed` events to re-check whenever
 * any card mutates the wishlist — so all cards stay in sync without
 * a global store.
 *
 * SSR-safe: returns `{ isSaved: false, isLoading: true }` during
 * server render; hydrates on the client.
 */
export function useWishlistStatus(auctionId: string): WishlistStatus {
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      try {
        const res = await fetch("/api/wishlist", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!res.ok) return;
        const json = await res.json();
        if (cancelled) return;
        const ids: string[] = Array.isArray(json?.items)
          ? json.items.map((i: { auctionId?: string; id?: string }) => i.auctionId ?? i.id)
          : [];
        setIsSaved(ids.includes(auctionId));
      } catch {
        // Silently leave isSaved = false if API is unreachable or times out.
      } finally {
        clearTimeout(timeoutId);
        if (!cancelled) setIsLoading(false);
      }
    }

    check();

    function onWishlistChanged() {
      check();
    }

    window.addEventListener("hype:wishlist-changed", onWishlistChanged);
    return () => {
      cancelled = true;
      window.removeEventListener("hype:wishlist-changed", onWishlistChanged);
    };
  }, [auctionId]);

  return { isSaved, isLoading };
}
