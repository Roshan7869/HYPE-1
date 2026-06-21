"use client";

import Link from "next/link";
import { useState } from "react";
import { SectionReveal, Stagger, MotionButton } from "@/components/motion";
import {
  Sparkles,
  Camera,
  Tag,
  Calendar,
  Palette,
  Box,
  Gavel,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  ChevronRight,
  Lightbulb,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Breadcrumb } from "@/components/layout/breadcrumb";

/**
 * Task B7 — Collapsed all-in-one listing form.
 * Additive: single-page form combining Details → Condition → Photos → Pricing → Review.
 * Sits alongside the existing 5-step wizard — does not replace it.
 * Sellers who prefer the guided flow can still use /dashboard/listings/new/details.
 */

const CONDITIONS = [
  { id: "new", label: "Brand New", desc: "Deadstock, never worn, original box", priceMult: 1.0 },
  { id: "like-new", label: "Like New", desc: "Worn 1-2 times, no visible flaws", priceMult: 0.85 },
  { id: "excellent", label: "Excellent", desc: "Light wear, no major flaws", priceMult: 0.75 },
  { id: "good", label: "Good", desc: "Visible wear but fully functional", priceMult: 0.6 },
  { id: "fair", label: "Fair", desc: "Heavy wear, structural concerns", priceMult: 0.45 },
];

const SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12", "Free Size"];
const COLORS = ["Black", "White", "Red", "Blue", "Green", "Brown", "Multi"];
const YEARS = ["2024", "2023", "2022", "2021", "2020", "2019", "Earlier"];

type SectionProps = {
  n: number;
  title: string;
  desc: string;
  children: React.ReactNode;
};

function Section({ n, title, desc, children }: SectionProps) {
  return (
    <SectionReveal
      className="rounded-hype-lg border border-line-soft bg-cream-2 p-6 transition-all duration-200 hover:shadow-sm lg:p-8"
    >
      <div className="mb-6 flex items-start gap-4">
        <div className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-ink font-disp text-base font-extrabold text-cream-2">
          {n}
        </div>
        <div>
          <h2 className="font-disp text-xl font-extrabold leading-tight tracking-tighter">
            {title}
          </h2>
          <p className="mt-1 text-base text-ink-muted">{desc}</p>
        </div>
      </div>
      {children}
    </SectionReveal>
  );
}

export default function CollapsedListingPage() {
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [year, setYear] = useState<string | null>(null);
  const [condition, setCondition] = useState<string | null>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const [pricingMode, setPricingMode] = useState<"reserve" | "buy-now">("reserve");
  const [startPrice, setStartPrice] = useState("0");
  const [reserve, setReserve] = useState("");
  const [buyNow, setBuyNow] = useState("");
  const [duration, setDuration] = useState("7");

  const canSubmit =
    size && color && year && condition && photos.length >= 3 && startPrice;

  const handleAddPhoto = () => {
    if (photos.length < 8) {
      setPhotos([...photos, `Photo ${photos.length + 1}`]);
    }
  };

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

      <div className="wrap">
        <SectionReveal className="dash-head">
          <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-eyebrow text-gold-dark">
            <Sparkles className="h-3 w-3" />
            Fast-track mode
          </p>
          <h1 className="font-disp text-display font-extrabold leading-[1.02] tracking-tighter">
            List in one go.
          </h1>
          <p className="mt-2 text-lg text-ink-muted">
            All five steps on a single page — for sellers who know exactly what they&apos;re listing.
          </p>
        </SectionReveal>

        <div className="mb-6 flex items-center justify-between rounded-xl border border-gold/20 bg-gold/5 px-4 py-3 text-sm">
          <span className="flex items-center gap-2 text-ink-muted">
            <Lightbulb className="h-3.5 w-3.5 text-gold-dark" />
            Prefer the guided flow?
          </span>
          <Link
            href="/dashboard/listings/new/details"
            className="inline-flex items-center gap-1 font-semibold text-gold-dark transition-all duration-200 hover:text-gold active:scale-[0.97]"
          >
            Switch to step-by-step
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>

        <Stagger
          delay={0.08}
          className="space-y-6"
        >
          {/* 1. Details */}
          <Section
            n={1}
            title="Product details"
            desc="Size, colorway, and year of release."
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <PickerGroup
                icon={Box}
                label="Size"
                value={size}
                options={SIZES}
                onChange={setSize}
              />
              <PickerGroup
                icon={Palette}
                label="Colorway"
                value={color}
                options={COLORS}
                onChange={setColor}
              />
              <PickerGroup
                icon={Calendar}
                label="Year of release"
                value={year}
                options={YEARS}
                onChange={setYear}
              />
            </div>
          </Section>

          {/* 2. Condition */}
          <Section
            n={2}
            title="Condition"
            desc="Be honest — buyers trust precise descriptions."
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {CONDITIONS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCondition(c.id)}
                  className={cn(
                    "rounded-xl border p-4 text-left transition-all duration-200 hover:border-ink hover:shadow-md active:scale-[0.97]",
                    condition === c.id
                      ? "border-ink bg-ink/[0.04] shadow-sm"
                      : "border-line-soft bg-white",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-base font-bold text-ink">{c.label}</p>
                    {condition === c.id && (
                      <CheckCircle2 className="h-4 w-4 text-ink" strokeWidth={2.2} />
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-snug text-muted">
                    {c.desc}
                  </p>
                  <p className="mt-2 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark">
                    ~{Math.round(c.priceMult * 100)}% of retail
                  </p>
                </button>
              ))}
            </div>
          </Section>

          {/* 3. Photos */}
          <Section
            n={3}
            title="Photos"
            desc="3-8 photos. Natural light, clean background, all angles."
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => {
                const filled = i < photos.length;
                return (
                  <button
                    key={i}
                    onClick={handleAddPhoto}
                    className={cn(
                      "flex aspect-square flex-col items-center justify-center rounded-xl border-2 border-dashed text-sm transition-all duration-200 hover:border-ink hover:shadow-md active:scale-[0.97]",
                      filled
                        ? "border-ink bg-ink/[0.04] text-ink"
                        : "border-line bg-white text-ink-muted",
                    )}
                  >
                    {filled ? (
                      <>
                        <Camera className="h-5 w-5" strokeWidth={1.6} />
                        <span className="mt-1 font-semibold">{photos[i]}</span>
                      </>
                    ) : (
                      <>
                        <Camera className="h-5 w-5 opacity-40" strokeWidth={1.4} />
                        <span className="mt-1">Add photo</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-ink-dim">
              {photos.length}/8 photos · First 3 are required
            </p>
          </Section>

          {/* 4. Pricing */}
          <Section
            n={4}
            title="Pricing & auction length"
            desc="Reserve lets the market decide; Buy-now lets you set a ceiling."
          >
            <div className="mb-5 inline-flex rounded-full border border-line-soft bg-white p-1">
              <button
                onClick={() => setPricingMode("reserve")}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-bold uppercase tracking-eyebrow transition-all duration-200 hover:shadow-sm active:scale-[0.97]",
                  pricingMode === "reserve"
                    ? "bg-ink text-cream-2"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                Reserve auction
              </button>
              <button
                onClick={() => setPricingMode("buy-now")}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-bold uppercase tracking-eyebrow transition-all duration-200 hover:shadow-sm active:scale-[0.97]",
                  pricingMode === "buy-now"
                    ? "bg-ink text-cream-2"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                Buy now
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <NumberField
                label="Starting price"
                value={startPrice}
                onChange={setStartPrice}
                icon={Tag}
                required
              />
              {pricingMode === "reserve" ? (
                <NumberField
                  label="Reserve (min)"
                  value={reserve}
                  onChange={setReserve}
                  icon={ShieldCheck}
                  placeholder="Optional"
                />
              ) : (
                <NumberField
                  label="Buy-now price"
                  value={buyNow}
                  onChange={setBuyNow}
                  icon={Gavel}
                  required
                />
              )}
              <DurationField value={duration} onChange={setDuration} />
            </div>
          </Section>

          {/* 5. Review */}
          <Section
            n={5}
            title="Review & submit"
            desc="One last check before it goes live."
          >
            <div className="mb-5 rounded-xl border border-line-soft bg-white p-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <SummaryRow label="Size" value={size ?? "—"} />
                <SummaryRow label="Colorway" value={color ?? "—"} />
                <SummaryRow label="Year" value={year ?? "—"} />
                <SummaryRow label="Condition" value={CONDITIONS.find((c) => c.id === condition)?.label ?? "—"} />
                <SummaryRow label="Photos" value={`${photos.length}/8`} />
                <SummaryRow label="Starting" value={`₹${startPrice}`} />
                <SummaryRow label="Duration" value={`${duration} days`} />
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-sm text-ink-muted">
                <ShieldCheck className="h-4 w-4 text-gold-dark" strokeWidth={1.6} />
                Authentication is included free. HYPE specialists verify every lot before it goes live.
              </p>
              <MotionButton
                disabled={!canSubmit}
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-bold uppercase tracking-eyebrow transition-all",
                  canSubmit
                    ? "bg-ink text-cream-2 hover:shadow-gold"
                    : "cursor-not-allowed bg-line/40 text-ink-muted",
                )}
              >
                Submit listing
                <ChevronRight className="h-3.5 w-3.5" />
              </MotionButton>
            </div>
          </Section>
        </Stagger>
      </div>
    </div>
  );
}

function PickerGroup({
  icon: Icon,
  label,
  value,
  options,
  onChange,
}: {
  icon: React.ElementType;
  label: string;
  value: string | null;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-1.5 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted">
        <Icon className="h-3 w-3" />
        {label}
      </label>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm transition-all duration-200 hover:border-ink hover:shadow-sm active:scale-[0.97]",
              value === o
                ? "border-ink bg-ink text-cream-2"
                : "border-line-soft bg-white text-ink",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  icon: Icon,
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  icon: React.ElementType;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-1.5 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted">
        <Icon className="h-3 w-3" />
        {label}
        {required && <span className="text-hype-red">*</span>}
      </label>
      <input
        type="number"
        value={value}
        placeholder={placeholder ?? "0"}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-md border border-line-soft bg-white px-3 text-base tabular-nums outline-none transition-colors focus:border-ink/40"
      />
    </div>
  );
}

function DurationField({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const opts = ["3", "5", "7", "10", "14"];
  return (
    <div>
      <label className="mb-2 flex items-center gap-1.5 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted">
        <TrendingUp className="h-3 w-3" />
        Duration
      </label>
      <div className="flex flex-wrap gap-1.5">
        {opts.map((d) => (
          <button
            key={d}
            onClick={() => onChange(d)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm transition-all duration-200 hover:border-ink hover:shadow-sm active:scale-[0.97]",
              value === d
                ? "border-ink bg-ink text-cream-2"
                : "border-line-soft bg-white text-ink",
            )}
          >
            {d}d
          </button>
        ))}
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
        {label}
      </p>
      <p className="mt-0.5 font-semibold text-ink">{value}</p>
    </div>
  );
}
