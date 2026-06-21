"use client";

import { useState, useCallback, useRef } from "react";
import { useToast } from "@/components/motion/toast";
import { notifyCartChanged, notifyWishlistChanged } from "@/lib/cart-wishlist-events";
import type { Auction } from "@/types/auction";

interface CardActions {
  toggleWishlist: () => Promise<void>;
  addToCart: (qty?: number) => Promise<void>;
  isWishlistLoading: boolean;
  isCartLoading: boolean;
}

/**
 * Cart + wishlist mutation actions for a single product card.
 *
 * Each method:
 *   1. Calls the mock API endpoint
 *   2. Re-fetches the count so the floating badge stays in sync
 *   3. Dispatches the corresponding `hype:*-changed` window event
 *   4. Shows a toast (success / error)
 *
 * Callers are responsible for `preventDefault` + `stopPropagation` on
 * the underlying click — this hook only handles the async work.
 *
 * The `inFlightRef` guard prevents double-submission from rapid clicks.
 */
export function useCardActions(
  auction: Auction,
  isCurrentlySaved: boolean,
): CardActions {
  const toast = useToast();
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const [isCartLoading, setIsCartLoading] = useState(false);
  const inFlight = useRef(false);

  const refreshWishlistCount = useCallback(async () => {
    try {
      const res = await fetch("/api/wishlist", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        notifyWishlistChanged(Array.isArray(json?.items) ? json.items.length : 0);
      }
    } catch {
      // Badge update is best-effort.
    }
  }, []);

  const refreshCartCount = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        notifyCartChanged(Array.isArray(json?.items) ? json.items.length : 0);
      }
    } catch {
      // Badge update is best-effort.
    }
  }, []);

  const toggleWishlist = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setIsWishlistLoading(true);
    try {
      const method = isCurrentlySaved ? "DELETE" : "POST";
      const res = await fetch("/api/wishlist", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ auctionId: auction.id }),
      });
      if (!res.ok) throw new Error("wishlist request failed");
      toast(
        isCurrentlySaved ? "Removed from wishlist" : "Added to wishlist",
        isCurrentlySaved ? "info" : "success",
      );
      await refreshWishlistCount();
    } catch {
      toast("Couldn't update wishlist — try again", "error");
    } finally {
      setIsWishlistLoading(false);
      inFlight.current = false;
    }
  }, [auction.id, isCurrentlySaved, toast, refreshWishlistCount]);

  const addToCart = useCallback(
    async (qty = 1) => {
      if (inFlight.current) return;
      inFlight.current = true;
      setIsCartLoading(true);
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ auctionId: auction.id, qty }),
        });
        if (!res.ok) throw new Error("cart request failed");
        toast("Added to bag", "success");
        await refreshCartCount();
      } catch {
        toast("Couldn't add to bag — try again", "error");
      } finally {
        setIsCartLoading(false);
        inFlight.current = false;
      }
    },
    [auction.id, toast, refreshCartCount],
  );

  return { toggleWishlist, addToCart, isWishlistLoading, isCartLoading };
}
