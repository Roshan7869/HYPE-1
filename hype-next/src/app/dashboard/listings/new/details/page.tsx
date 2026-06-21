"use client";

import { motion } from "framer-motion";
import { ChevronRight, Box, Palette, Calendar, Tag, Lightbulb } from "lucide-react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ListingStepper, BackLink } from "@/components/dashboard/listing-stepper";
import { SectionReveal } from "@/components/motion";
import { reduceMotion } from "@/lib/motion";

const OPTIONS = [
  { icon: Box, title: "Size", desc: "Select the size of your item", optional: false },
  { icon: Palette, title: "Colorway", desc: "Select the color or colorway", optional: false },
  { icon: Calendar, title: "Year of Release", desc: "Select the year of release", optional: false },
  { icon: Tag, title: "Style / SKU", desc: "Select the style or SKU if available", optional: true },
];

export default function CreateListingDetailsPage() {
  return (
    <div>
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Dashboard", href: "/dashboard/orders" },
          { label: "Listings", href: "/dashboard/listings" },
          { label: "New Listing", href: "/dashboard/listings/new" },
          { label: "Details" },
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

        <BackLink href="/dashboard/listings/new">Back</BackLink>

        <ListingStepper
          steps={[
            { label: "Product", done: true },
            { label: "Details", current: true },
            { label: "Condition" },
            { label: "Photos" },
            { label: "Pricing" },
            { label: "Review" },
          ]}
        />

        <SectionReveal>
          <div className="grid grid-cols-1 gap-[30px] rounded-hype-lg bg-cream p-9 lg:grid-cols-[1fr_290px]">
            <div>
              <div className="mb-6 flex items-start gap-4">
                <div className="mt-0.5 flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full bg-ink font-disp text-base font-extrabold text-white">
                  2
                </div>
                <div>
                  <h2 className="font-disp text-xl font-extrabold leading-tight tracking-tighter">
                    Select Product Details
                  </h2>
                  <p className="mt-1 text-base text-muted">Choose the option that best matches your item.</p>
                </div>
              </div>

              {OPTIONS.map((o) => {
                const Icon = o.icon;
                return (
                  <a
                    key={o.title}
                    href="/dashboard/listings/new/size"
                    className="mb-3.5 flex cursor-pointer items-center gap-[18px] rounded-[14px] border border-line-soft bg-white p-5 transition-all duration-200 hover:border-ink hover:shadow-md"
                  >
                    <span className="flex w-[30px] flex-none justify-center">
                      <Icon className="h-6 w-6" strokeWidth={1.7} />
                    </span>
                    <div className="flex-1">
                      <b className="text-md font-bold">
                        {o.title}{" "}
                        {o.optional && (
                          <span className="ml-1 font-medium text-muted-2">(Optional)</span>
                        )}
                      </b>
                      <div className="text-base text-muted">{o.desc}</div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#b8afa0]" strokeWidth={2.5} />
                  </a>
                );
              })}

              <div className="mt-8 flex items-center justify-between">
                <a
                  href="/dashboard/listings/new"
                  className="inline-flex h-12 items-center rounded-full border-[1.5px] border-ink px-7 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  Back
                </a>
                <div className="flex items-center gap-2">
                  <a
                    href="/dashboard/listings"
                    className="inline-flex h-12 items-center rounded-full border-[1.5px] border-ink px-6 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    Save as Draft
                  </a>
                  <a
                    href="/dashboard/listings/new/size"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-base font-bold text-white transition-colors hover:bg-black"
                  >
                    Next step
                    <ChevronRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <aside className="self-start rounded-[16px] border border-line-soft bg-[#e9e1d4] p-5">
              <div className="mb-3 flex items-center gap-2.5 text-base font-bold">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-ink text-white">
                  <Lightbulb className="h-3 w-3" strokeWidth={2} />
                </span>
                Why this matters
              </div>
              <p className="text-base leading-[1.5] text-[#6f6a60]">
                Accurate product details help HYPE authenticate your item faster and increase buyer
                trust. Items with complete information sell 2.3x faster on average.
              </p>
            </aside>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
