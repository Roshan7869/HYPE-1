"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";
import { AccountShell } from "@/components/account/account-shell";
import { EmptyState, SectionReveal } from "@/components/motion";
import { ProductCardV2 } from "@/components/shared/product-card-v2";
import { AUCTIONS } from "@/lib/mock-data";
import { reduceMotion } from "@/lib/motion";
import { notifyWishlistChanged } from "@/lib/cart-wishlist-events";

const WISHLIST_IDS = AUCTIONS.slice(0, 6).map((a) => a.id);
const RECENTLY_VIEWED = AUCTIONS.slice(10, 14);

export default function WishlistPage() {
  const [wishlistIds, setWishlistIds] = useState<string[]>(WISHLIST_IDS);

  function remove(id: string) {
    setWishlistIds((ids) => {
      const next = ids.filter((i) => i !== id);
      notifyWishlistChanged(next.length);
      return next;
    });
  }

  return (
    <AccountShell
      title="My Wishlist"
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Account", href: "/account/profile" },
        { label: "Wishlist" },
      ]}
    >
      <SectionReveal delay={0.05}>
        {wishlistIds.length === 0 ? (
          <EmptyState
            icon={<Heart className="h-6 w-6" strokeWidth={1.4} />}
            title="Your wishlist is empty"
            description="Save items you love by clicking the heart icon while browsing."
            action={
              <Link
                href="/shop"
                className="inline-flex h-12 items-center rounded-full bg-ink px-8 text-base font-bold text-white transition-colors hover:bg-ink-soft"
              >
                Browse Products
              </Link>
            }
          />
        ) : (
          <>
            <p className="mb-5 text-base text-muted">{wishlistIds.length} items</p>
            <motion.div
              className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4"
              layout
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {wishlistIds.map((id, i) => {
                  const auction = AUCTIONS.find((a) => a.id === id);
                  if (!auction) return null;
                  return (
                    <motion.div
                      key={id}
                      layout
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={reduceMotion({ duration: 0.25, ease: [0.16, 1, 0.3, 1] })}
                      className="relative"
                    >
                      <button
                        onClick={() => remove(id)}
                        className="absolute left-2 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-ink/50 text-white backdrop-blur-sm transition-colors hover:bg-ink/70"
                        aria-label="Remove from wishlist"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                      <ProductCardV2
                        auction={auction}
                        variant="shop-dark"
                        mode="buy-now"
                        index={i}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            <section className="mt-16">
              <h2 className="mb-5 font-disp text-lg font-extrabold tracking-tighter">Recently Viewed</h2>
              <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
                {RECENTLY_VIEWED.map((a, i) => (
                  <ProductCardV2
                    key={a.id}
                    auction={a}
                    variant="shop-dark"
                    mode="buy-now"
                    index={i}
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </SectionReveal>
    </AccountShell>
  );
}
