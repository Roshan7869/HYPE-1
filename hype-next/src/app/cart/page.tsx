"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
  ShoppingBag,
  Lock,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ProductImage } from "@/components/shared/product-image";
import { ProductCardV2 } from "@/components/shared/product-card-v2";
import { SectionReveal } from "@/components/motion";
import { fadeUp, stagger, reduceMotion } from "@/lib/motion";
import { formatINR } from "@/lib/utils";
import { AUCTIONS } from "@/lib/mock-data";
import { notifyCartChanged } from "@/lib/cart-wishlist-events";

type CartItem = {
  id: string;
  name: string;
  variant: string;
  condition: string;
  price: number;
  quantity: number;
  gradient: string;
  max: number;
  imageUrl?: string;
};

const INITIAL: CartItem[] = [
  {
    id: "ci-1",
    name: "Air Jordan 1 High Retro Chicago",
    variant: "UK 9",
    condition: "DS / Brand New",
    price: 24999,
    quantity: 2,
    gradient: "linear-gradient(135deg, #E6E4D5 0%, #D9D6C5 100%)",
    max: 5,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "ci-2",
    name: "Yeezy 350 V2 Black",
    variant: "UK 8",
    condition: "DS / Brand New",
    price: 18499,
    quantity: 1,
    gradient: "linear-gradient(135deg, #2A2724 0%, #1A1815 100%)",
    max: 3,
    imageUrl: "https://images.unsplash.com/photo-1600185365483-26d7a07cc762?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "ci-3",
    name: "Nike Dunk Low Panda",
    variant: "UK 10",
    condition: "DS / Brand New",
    price: 9999,
    quantity: 1,
    gradient: "linear-gradient(135deg, #F2F0E9 0%, #E6E4D5 100%)",
    max: 5,
    imageUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d94?auto=format&fit=crop&q=80&w=600",
  },
];

const RECOMMENDED = AUCTIONS.slice(0, 4);

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(INITIAL);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal > 0 ? 0 : 0;
  const taxes = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + taxes;

  function setQty(id: string, d: 1 | -1) {
    setItems((arr) => {
      const next = arr.map((i) =>
        i.id === id ? { ...i, quantity: Math.max(1, Math.min(i.max, i.quantity + d)) } : i,
      );
      notifyCartChanged(next.length);
      return next;
    });
  }
  function remove(id: string) {
    setItems((arr) => {
      const next = arr.filter((i) => i.id !== id);
      notifyCartChanged(next.length);
      return next;
    });
  }

  return (
    <div className="page">
      <SiteHeader />
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <main className="flex-1 wrap pt-6 pb-20">
        {items.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <SectionReveal>
              <div className="mb-8">
                <h1 className="font-disp text-2xl font-extrabold tracking-tighter text-ink">
                  Your Bag
                </h1>
                <p className="mt-1 text-base text-muted">
                  {items.length} item{items.length > 1 ? "s" : ""}
                </p>
              </div>
            </SectionReveal>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
              <div>
                <motion.div
                  className="rounded-hype-lg border border-line bg-cream-2 px-6"
                  variants={stagger(0.05, 0.05)}
                  initial="hidden"
                  animate="show"
                >
                  <AnimatePresence initial={false}>
                    {items.map((i) => (
                      <motion.div
                        key={i.id}
                        variants={fadeUp}
                        exit={{ opacity: 0, x: -20, height: 0, paddingTop: 0, paddingBottom: 0 }}
                        transition={reduceMotion({ duration: 0.25, ease: [0.16, 1, 0.3, 1] })}
                        className="flex gap-5 border-b border-line py-6 last:border-b-0"
                      >
                        <ProductImage
                          primaryUrl={i.imageUrl}
                          gradient={i.gradient}
                          aspect="1/1"
                          className="h-20 w-20 flex-none rounded-xl"
                          rounded={false}
                          bottomGradient={0.2}
                        />
                        <div className="flex flex-1 flex-col">
                          <h3 className="font-disp text-md font-bold text-ink">{i.name}</h3>
                          <p className="mt-1 text-base text-muted">
                            {i.variant} · {i.condition}
                          </p>
                          <p className="mt-2 text-md font-bold text-ink">{formatINR(i.price)}</p>
                        </div>
                        <div className="flex flex-col items-end justify-between">
                          <button
                            onClick={() => remove(i.id)}
                            className="text-muted transition-colors hover:text-error"
                            aria-label="Remove from cart"
                          >
                            <Trash2 className="h-[18px] w-[18px]" />
                          </button>
                          <Qty value={i.quantity} onChange={(d) => setQty(i.id, d)} max={i.max} />
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                <Link
                  href="/shop"
                  className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-ink hover:underline"
                >
                  <ArrowLeft className="h-4 w-4" /> Continue Shopping
                </Link>
              </div>

              <aside className="lg:sticky lg:top-[100px] lg:self-start">
                <div className="rounded-[20px] border border-line bg-cream-2 p-8">
                  <h2 className="font-disp text-lg font-extrabold tracking-tighter">
                    Order Summary
                  </h2>
                  <dl className="mt-6 space-y-3 text-base">
                    <Row label="Subtotal" value={formatINR(subtotal)} />
                    <Row label="Shipping" value={shipping === 0 ? "Free" : formatINR(shipping)} />
                    <Row label="Taxes (GST)" value={formatINR(taxes)} />
                  </dl>
                  <div className="my-5 h-px bg-line" />
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-ink">Total</span>
                    <span className="font-disp text-xl font-extrabold text-ink">
                      {formatINR(total)}
                    </span>
                  </div>
                  <p className="mt-1 text-right text-sm text-muted">including GST</p>

                  <Link href="/checkout">
                    <Button size="lg" className="mt-6 h-[52px] w-full gap-2 text-base">
                      <Lock className="h-4 w-4" />
                      Proceed to Checkout
                    </Button>
                  </Link>
                </div>
              </aside>
            </div>

            <section className="mt-16">
              <SectionReveal>
                <h2 className="mb-6 font-disp text-xl font-extrabold tracking-tighter">
                  You May Also Like
                </h2>
              </SectionReveal>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {RECOMMENDED.map((r, idx) => (
                  <ProductCardV2
                    key={r.id}
                    auction={r}
                    variant="shop-dark"
                    mode="buy-now"
                    index={idx}
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

function Qty({ value, onChange, max }: { value: number; onChange: (d: 1 | -1) => void; max: number }) {
  return (
    <div className="inline-flex h-9 items-center rounded-lg border border-line">
      <button
        type="button"
        onClick={() => onChange(-1)}
        disabled={value <= 1}
        className="flex h-full w-9 items-center justify-center text-muted transition-colors hover:bg-cream-2 disabled:opacity-40"
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="flex w-10 items-center justify-center text-base font-semibold">{value}</span>
      <button
        type="button"
        onClick={() => onChange(1)}
        disabled={value >= max}
        className="flex h-9 w-9 items-center justify-center text-muted transition-colors hover:bg-cream-2 disabled:opacity-40"
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className="font-semibold text-ink">{value}</dd>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
      <ShoppingBag className="h-16 w-16 text-muted-2" strokeWidth={1.2} />
      <h1 className="mt-6 font-disp text-xl font-extrabold tracking-tighter text-ink">
        Your bag is empty
      </h1>
      <p className="mt-2 text-base text-muted">
        Looks like you haven&apos;t added anything to your bag yet.
      </p>
      <Link
        href="/shop"
        className="mt-6 inline-flex h-[48px] items-center gap-2 rounded-full bg-ink px-8 text-base font-bold text-white transition-colors hover:bg-ink/90"
      >
        <Heart className="h-4 w-4" />
        Continue Shopping
      </Link>
    </div>
  );
}
