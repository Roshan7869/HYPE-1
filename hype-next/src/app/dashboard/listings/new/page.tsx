"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, TrendingUp, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ListingStepper } from "@/components/dashboard/listing-stepper";
import { SectionReveal } from "@/components/motion";
import { reduceMotion } from "@/lib/motion";

const TRENDING = [
  { name: "Jordan 1 Retro High", sub: "Mocha", avg: "₹24,500", demand: "High Demand", grad: "linear-gradient(150deg,#c9a25e,#0c0b0a)" },
  { name: "Nike Dunk Low", sub: "Panda", avg: "₹15,800", demand: "High Demand", grad: "linear-gradient(150deg,#7e776b,#0c0b0a)" },
  { name: "Yeezy 350 V2", sub: "Beluga", avg: "₹18,900", demand: "Selling Fast", grad: "linear-gradient(150deg,#b3403d,#0c0b0a)", variant: "live" as const },
  { name: "New Balance 9060", sub: "Grey", avg: "₹22,100", demand: "High Demand", grad: "linear-gradient(150deg,#a39a8c,#0c0b0a)" },
  { name: "Adidas Samba OG", sub: "Green", avg: "₹12,900", demand: "Trending", grad: "linear-gradient(150deg,#8E6E33,#0c0b0a)", variant: "default" as const },
];

const POPULAR = ["Jordan 1", "Apple", "Rolex", "New Balance 9060", "Corteiz", "Travis Scott"];

export default function CreateListingPage() {
  return (
    <div>
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Dashboard", href: "/dashboard/orders" },
          { label: "Listings", href: "/dashboard/listings" },
          { label: "New Listing", href: "/dashboard/listings/new" },
          { label: "New Listing" },
        ]}
      />

      <div className="px-6 md:px-8">
        <motion.div
          className="dash-head"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion({ duration: 0.4, ease: [0.16, 1, 0.3, 1] })}
        >
          <h1 className="font-disp text-display font-extrabold leading-[1.02] tracking-tighter">
            List Your Next Drop
          </h1>
          <p className="mt-2 text-lg text-muted">Start by searching the product you want to sell.</p>
        </motion.div>

        <ListingStepper
          steps={[
            { label: "Product", current: true },
            { label: "Details" },
            { label: "Condition" },
            { label: "Photos" },
            { label: "Pricing" },
            { label: "Review" },
          ]}
        />

        <SectionReveal>
          <div className="rounded-[20px] bg-cream p-6 transition-all duration-200 hover:shadow-md">
            <div className="flex flex-col gap-3.5 sm:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-[12px] bg-white px-[22px] py-[18px] text-base text-muted-2 transition-colors duration-200 hover:border-ink">
                <Search className="h-[18px] w-[18px]" />
                Search sneakers, brands, SKU or collections
              </div>
              <Link
                href="/dashboard/listings/new/details"
                className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-ink px-10 py-[18px] text-base font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:bg-black"
              >
                Search
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="text-base text-muted">Popular searches:</span>
              {POPULAR.map((p) => (
                <button
                  key={p}
                  className="rounded-full border border-line bg-white px-[18px] py-2.5 text-base font-medium transition-all duration-200 hover:border-ink hover:shadow-sm"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.05}>
          <div className="mt-10 mb-1 flex items-center gap-2.5 font-disp text-2xl font-extrabold">
            <TrendingUp className="h-6 w-6 text-hype-green-ink" />
            Trending Right Now
          </div>
          <p className="mb-6 text-base text-muted">Most listed sneakers this week</p>

          <div className="grid grid-cols-2 gap-[18px] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {[...TRENDING, ...TRENDING].map((t, i) => (
              <Link
                key={i}
                href="/dashboard/listings/new/details"
                className="block rounded-[14px] border border-line-soft bg-cream-2 p-3.5 transition-all duration-200 hover:border-ink hover:shadow-md"
              >
                <div
                  className="flex aspect-[1/0.82] items-center justify-center rounded-[10px] text-center font-disp text-sm font-bold text-white/85"
                  style={{ background: t.grad }}
                >
                  <div className="px-2">
                    {t.name}
                    <br />
                    {t.sub}
                  </div>
                </div>
                <div className="mt-3 text-base font-semibold">{t.name}</div>
                <div className="mt-0.5 text-sm text-muted">{t.sub}</div>
                <div className="mt-2 font-disp text-base font-extrabold">
                  {t.avg} <span className="text-sm font-medium text-muted">avg.</span>
                </div>
                <Badge
                  variant={t.variant ?? "default"}
                  className="mt-3"
                >
                  {t.demand}
                </Badge>
              </Link>
            ))}
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
