"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  ShieldCheck,
  Plus,
  Banknote,
  QrCode,
  CreditCard,
  X,
  MapPin,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ProductImage } from "@/components/shared/product-image";
import { PincodeInput, type PincodeLocation } from "@/components/shared/pincode-input";
import { SectionReveal } from "@/components/motion";
import { fadeUp, stagger, reduceMotion } from "@/lib/motion";
import { cn, formatINR } from "@/lib/utils";

type Address = {
  id: string;
  name: string;
  line1: string;
  city: string;
  state: string;
  pin: string;
  phone: string;
  isDefault: boolean;
};

const ADDRESSES: Address[] = [
  {
    id: "a1",
    name: "Roshan Khatri",
    line1: "123 MG Road, Near Central Mall, Fort",
    city: "Mumbai",
    state: "Maharashtra",
    pin: "400001",
    phone: "+91 98765 43210",
    isDefault: true,
  },
  {
    id: "a2",
    name: "Work Address",
    line1: "42 Hitech City, Madhapur",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500081",
    phone: "+91 98765 43210",
    isDefault: false,
  },
];

const ORDER_ITEMS = [
  {
    id: "o1",
    name: "Air Jordan 1 High Retro Chicago",
    variant: "UK 9 · DS/Brand New",
    qty: 2,
    price: 24999,
    gradient: "linear-gradient(135deg, #E6E4D5 0%, #D9D6C5 100%)",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "o2",
    name: "Yeezy 350 V2 Black",
    variant: "UK 8 · DS/Brand New",
    qty: 1,
    price: 18499,
    gradient: "linear-gradient(135deg, #2A2724 0%, #1A1815 100%)",
    imageUrl: "https://images.unsplash.com/photo-1600185365483-26d7a07cc762?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "o3",
    name: "Nike Dunk Low Panda",
    variant: "UK 10 · DS/Brand New",
    qty: 1,
    price: 9999,
    gradient: "linear-gradient(135deg, #F2F0E9 0%, #E6E4D5 100%)",
    imageUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d94?auto=format&fit=crop&q=80&w=600",
  },
];

const STATES = [
  "Andhra Pradesh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Karnataka",
  "Kerala",
  "Maharashtra",
  "Punjab",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
];

const UPI_APPS = [
  { id: "gpay", name: "Google Pay" },
  { id: "phonepe", name: "PhonePe" },
  { id: "paytm", name: "Paytm" },
  { id: "bhim", name: "BHIM" },
];

export default function CheckoutPage() {
  const [addresses, setAddresses] = useState<Address[]>(ADDRESSES);
  const [addressId, setAddressId] = useState<string | undefined>(ADDRESSES[0]?.id);
  const [payment, setPayment] = useState<"cod" | "upi" | "card" | "netbanking" | null>("cod");
  const [upiApp, setUpiApp] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [needsGstin, setNeedsGstin] = useState(false);
  const [gstin, setGstin] = useState("");

  const subtotal = ORDER_ITEMS.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = 0;
  const taxes = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + taxes;
  const codFee = payment === "cod" ? 50 : 0;
  const grandTotal = total + codFee;

  const canPlace = addressId && payment;

  async function placeOrder() {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1200));
    const orderId = "ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    window.location.href = `/order/${orderId}`;
  }

  return (
    <div className="page bg-sand">
      <SiteHeader />
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />

      <main className="flex-1 wrap pb-20">
        <SectionReveal>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <ShieldCheck className="h-4 w-4 text-gold-dark" />
              <span>SSL Encrypted · 100% Secure</span>
            </div>
            <div className="hidden items-center gap-2 text-base font-semibold text-muted md:flex">
              <Lock className="h-4 w-4" /> Secure Checkout
            </div>
          </div>
        </SectionReveal>

        <motion.div
          className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]"
          variants={stagger(0.1, 0.1)}
          initial="hidden"
          animate="show"
        >
          <div>
            <Section n={1} title="Shipping Address" done={Boolean(addressId)}>
              <div className="space-y-3">
                <button
                  onClick={() => setShowAdd(true)}
                  className="group flex w-full items-center gap-4 rounded-2xl border-2 border-dashed border-line p-5 text-muted transition-colors hover:border-ink hover:text-ink"
                  type="button"
                >
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-cream-3 transition-colors group-hover:bg-ink group-hover:text-white">
                    <Plus className="h-5 w-5" />
                  </span>
                  <span className="text-base font-semibold">Add New Address</span>
                </button>

                {addresses.map((a) => (
                  <label
                    key={a.id}
                    className={cn(
                      "flex cursor-pointer items-start gap-4 rounded-2xl border bg-cream-2 p-5 transition-all",
                      addressId === a.id
                        ? "border-ink shadow-[0_0_0_3px_rgba(12,11,10,0.06)]"
                        : "border-line",
                    )}
                  >
                    <input
                      type="radio"
                      name="shipping-address"
                      checked={addressId === a.id}
                      onChange={() => setAddressId(a.id)}
                      className="peer sr-only"
                    />
                    <span
                      className={cn(
                        "mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 transition-colors",
                        addressId === a.id ? "border-ink" : "border-line",
                      )}
                      aria-hidden
                    >
                      {addressId === a.id && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-ink">{a.name}</span>
                        {a.isDefault && (
                          <span className="rounded bg-ink px-2 py-0.5 text-xs font-bold text-white">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-base leading-[1.5] text-muted">{a.line1}</p>
                      <p className="text-base text-muted">
                        {a.city}, {a.state} — {a.pin}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-base text-muted">
                        <MapPin className="h-3.5 w-3.5" /> {a.phone}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="text-base font-semibold text-ink hover:underline"
                    >
                      Edit
                    </button>
                  </label>
                ))}
              </div>
            </Section>

            <Section n={2} title="Payment Method" done={Boolean(payment)}>
              <div className="space-y-3">
                <PaymentCard
                  selected={payment === "cod"}
                  onSelect={() => setPayment("cod")}
                  icon={Banknote}
                  title="Cash on Delivery"
                  subtitle={`Pay ${formatINR(grandTotal)} when your order arrives`}
                  description="Inspect the lot at your door before paying. Return within 7 days if it doesn't match the listing."
                  extra="+ ₹50 COD fee"
                  accent="neutral"
                  badge="Pay on arrival"
                />
                <PaymentCard
                  selected={payment === "upi"}
                  onSelect={() => setPayment("upi")}
                  icon={QrCode}
                  title="UPI"
                  subtitle={
                    upiApp
                      ? `Pay via ${UPI_APPS.find((u) => u.id === upiApp)?.name}`
                      : "Google Pay, PhonePe, Paytm, BHIM"
                  }
                  description="Instant transfer from your bank. No fees, no chargeback risk — funds settle in seconds."
                  accent="gold"
                  badge="Recommended"
                >
                  {payment === "upi" && (
                    <div>
                      <p className="mb-3 text-sm font-semibold uppercase tracking-eyebrow text-muted">
                        Select app
                      </p>
                      <div className="grid grid-cols-4 gap-3">
                        {UPI_APPS.map((u) => (
                          <button
                            key={u.id}
                            type="button"
                            onClick={() => setUpiApp(u.id)}
                            className={cn(
                              "flex h-16 items-center justify-center rounded-xl border bg-cream-2 text-sm font-semibold transition-all",
                              upiApp === u.id
                                ? "border-ink shadow-[0_0_0_2px_rgba(12,11,10,0.05)]"
                                : "border-line hover:border-ink",
                            )}
                          >
                            {u.name.split(" ")[0]}
                          </button>
                        ))}
                      </div>
                      <div className="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-line bg-cream-2 p-4">
                        <QrCode className="mt-0.5 h-5 w-5 flex-none text-ink-muted" />
                        <div>
                          <p className="text-sm font-semibold text-ink">Scan the QR at checkout</p>
                          <p className="mt-1 text-sm text-muted">
                            After selecting your app, open it and scan the QR code that appears here to complete the transaction.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </PaymentCard>
                <PaymentCard
                  selected={payment === "card"}
                  onSelect={() => setPayment("card")}
                  icon={CreditCard}
                  title="Credit / Debit Card"
                  subtitle="Visa, Mastercard, Rupay, Amex"
                  description="All major networks accepted. Tokenized for next time so checkout takes one tap."
                  accent="ink"
                  badge="Tokenized"
                >
                  {payment === "card" && (
                    <div className="space-y-3">
                      <Input placeholder="Card number" inputMode="numeric" />
                      <Input placeholder="Name on card" />
                      <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="MM / YY" />
                        <Input placeholder="CVV" type="password" />
                      </div>
                      <label className="flex items-center gap-2 text-base text-muted">
                        <input type="checkbox" className="h-4 w-4 rounded border-line accent-ink" />
                        Save card for future payments
                      </label>
                    </div>
                  )}
                </PaymentCard>
                <PaymentCard
                  selected={payment === "netbanking"}
                  onSelect={() => setPayment("netbanking")}
                  icon={Building2}
                  title="Net Banking"
                  subtitle="All major Indian banks supported"
                  description="Direct transfer via RBI-registered partners. Best for high-value auctions where UPI limits cap out."
                  accent="success"
                  badge="High value"
                >
                  {payment === "netbanking" && (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold uppercase tracking-eyebrow text-muted">
                        Popular banks
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {["HDFC", "ICICI", "SBI", "Axis", "Kotak", "Yes Bank"].map((bank) => (
                          <button
                            key={bank}
                            type="button"
                            className="flex h-11 items-center justify-center rounded-lg border border-line bg-cream-2 text-sm font-semibold text-ink transition-all hover:border-ink"
                          >
                            {bank}
                          </button>
                        ))}
                      </div>
                      <p className="text-sm text-muted">
                        You&apos;ll be redirected to your bank&apos;s secure portal to authorize the transfer.
                      </p>
                    </div>
                  )}
                </PaymentCard>
              </div>

              {/* Trust signals — audit P1-007 */}
              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-line/60 bg-cream-3 p-5">
                <div className="flex items-center gap-2.5">
                  <Lock className="h-5 w-5 flex-none text-success" strokeWidth={2} />
                  <p className="text-sm text-ink-muted">
                    256-bit encrypted payment. Your card details are never stored.
                  </p>
                </div>
                <div className="flex items-center gap-3 border-t border-line/50 pt-3">
                  <span className="text-2xs font-bold uppercase tracking-eyebrow text-ink-dim">
                    We accept
                  </span>
                  <div className="flex items-center gap-2">
                    {["VISA", "MC", "RuPay", "UPI"].map((brand) => (
                      <span
                        key={brand}
                        className="rounded-md border border-line/60 bg-cream-2 px-2.5 py-1 text-2xs font-bold uppercase tracking-eyebrow text-ink-muted"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            <Section n={3} title="Order Review">
              <div className="rounded-2xl border border-line bg-cream-2 p-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-disp text-lg font-extrabold">Items in your order</h3>
                  <Link href="/cart" className="text-base font-semibold text-ink hover:underline">
                    Edit cart
                  </Link>
                </div>
                {ORDER_ITEMS.map((it) => (
                  <div key={it.id} className="flex items-center gap-4 border-b border-line py-4 last:border-b-0">
                    <ProductImage
                      primaryUrl={it.imageUrl}
                      gradient={it.gradient}
                      aspect="1/1"
                      className="h-12 w-12 flex-none rounded-lg"
                      rounded={false}
                      bottomGradient={0.2}
                    />
                    <div className="flex-1">
                      <h4 className="text-base font-bold">{it.name}</h4>
                      <p className="text-sm text-muted">
                        {it.variant} · Qty: {it.qty}
                      </p>
                    </div>
                    <span className="text-base font-bold">{formatINR(it.price * it.qty)}</span>
                  </div>
                ))}

                <label className="mt-4 flex cursor-pointer items-center gap-2 text-base text-muted">
                  <input
                    type="checkbox"
                    checked={needsGstin}
                    onChange={(e) => setNeedsGstin(e.target.checked)}
                    className="h-4 w-4 rounded border-line accent-ink"
                  />
                  I have a GSTIN (business purchase)
                </label>
                <AnimatePresence initial={false}>
                  {needsGstin && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduceMotion({ duration: 0.25, ease: [0.16, 1, 0.3, 1] })}
                      style={{ overflow: "hidden" }}
                    >
                      <Input
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value.toUpperCase())}
                        placeholder="15-character GSTIN"
                        className="mt-3"
                        maxLength={15}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Button
                size="lg"
                disabled={!canPlace || processing}
                onClick={placeOrder}
                className="mt-6 hidden h-[56px] w-full gap-2 text-md lg:flex"
              >
                <Lock className="h-4 w-4" />
                {processing ? "Processing..." : `Place Order · ${formatINR(grandTotal)}`}
              </Button>
              <p className="mt-3 hidden text-center text-sm text-muted lg:block">
                By placing this order, you agree to our{" "}
                <Link href="/terms" className="font-semibold text-ink underline-offset-4 hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="font-semibold text-ink underline-offset-4 hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </Section>
          </div>

          <motion.aside
            className="lg:sticky lg:top-[100px] lg:self-start"
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            <div className="rounded-[20px] border border-line bg-cream-2 p-8">
              <h2 className="font-disp text-lg font-extrabold tracking-tighter">Order Summary</h2>
              <div className="mt-5 space-y-3">
                {ORDER_ITEMS.map((it) => (
                  <div key={it.id} className="flex items-center justify-between gap-3 text-base">
                    <span className="line-clamp-1 flex-1 text-muted">
                      {it.name} × {it.qty}
                    </span>
                    <span className="font-semibold">{formatINR(it.price * it.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="my-5 h-px bg-line" />
              <dl className="space-y-3 text-base">
                <Row label="Subtotal" value={formatINR(subtotal)} />
                <Row label="Shipping" value="Free" />
                <Row label="Taxes (GST)" value={formatINR(taxes)} />
                {codFee > 0 && <Row label="COD Fee" value={formatINR(codFee)} />}
              </dl>
              <div className="my-5 h-px bg-line" />
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">Total</span>
                <span className="font-disp text-xl font-extrabold">{formatINR(grandTotal)}</span>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      </main>

      {/* Mobile sticky place-order bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-cream-2 p-4 lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Total payable</p>
            <p className="font-disp text-xl font-extrabold text-ink">{formatINR(grandTotal)}</p>
          </div>
          <Button
            size="lg"
            disabled={!canPlace || processing}
            onClick={placeOrder}
            className="h-[52px] gap-2 px-6 text-base"
          >
            <Lock className="h-4 w-4" />
            {processing ? "..." : "Place Order"}
          </Button>
        </div>
        <p className="mt-2 text-center text-xs text-muted">
          By placing, you agree to{" "}
          <Link href="/terms" className="font-semibold text-ink underline-offset-4 hover:underline">
            Terms
          </Link>{" "}
          &amp;{" "}
          <Link href="/privacy" className="font-semibold text-ink underline-offset-4 hover:underline">
            Privacy
          </Link>
        </p>
      </div>

      <Footer />

      {showAdd && (
        <AddressFormModal
          onClose={() => setShowAdd(false)}
          onSave={(newAddress) => {
            const id = `a-${Date.now()}`;
            const next: Address = { ...newAddress, id, isDefault: false };
            setAddresses((prev) => [...prev, next]);
            setAddressId(id);
            setShowAdd(false);
          }}
        />
      )}
    </div>
  );
}

function Section({
  n,
  title,
  done,
  children,
}: {
  n: number;
  title: string;
  done?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10 first:mt-0">
      <div className="mb-5 flex items-center gap-3">
        <div
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-white",
            done ? "bg-gold-dark" : "bg-ink",
          )}
        >
          {done ? "✓" : n}
        </div>
        <h2 className="font-disp text-lg font-extrabold tracking-tighter">{title}</h2>
      </div>
      {children}
    </section>
  );
}

type PaymentAccent = "gold" | "ink" | "success" | "neutral";

const ACCENT_LEFT: Record<PaymentAccent, string> = {
  gold: "border-l-gold-dark",
  ink: "border-l-ink",
  success: "border-l-emerald-600",
  neutral: "border-l-ink/20",
};

const ACCENT_BADGE: Record<PaymentAccent, string> = {
  gold: "bg-gold/15 text-gold-dark border-gold-dark/30",
  ink: "bg-ink/5 text-ink border-ink/15",
  success: "bg-emerald-50 text-emerald-700 border-emerald-600/30",
  neutral: "bg-cream-3 text-ink-muted border-ink/15",
};

function PaymentCard({
  selected,
  onSelect,
  icon: Icon,
  title,
  subtitle,
  description,
  extra,
  badge,
  accent = "neutral",
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  description?: string;
  extra?: string;
  badge?: string;
  accent?: PaymentAccent;
  children?: React.ReactNode;
}) {
  return (
    <label
      className={cn(
        "relative block cursor-pointer overflow-hidden rounded-2xl border border-l-[3px] bg-cream-2 p-5 transition-all",
        ACCENT_LEFT[accent],
        selected
          ? "border-ink border-l-[3px] shadow-[0_0_0_3px_rgba(12,11,10,0.06)]"
          : "border-line",
      )}
    >
      <div className="flex items-center gap-4">
        <input
          type="radio"
          name="payment-method"
          checked={selected}
          onChange={onSelect}
          className="peer sr-only"
        />
        <span
          className={cn(
            "flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 transition-colors",
            selected ? "border-ink" : "border-line",
          )}
          aria-hidden
        >
          {selected && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
        </span>
        <Icon className="h-6 w-6 flex-none" />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-md font-semibold text-ink">{title}</h3>
            {badge && (
              <span
                className={cn(
                  "rounded-full border px-2 py-0.5 text-2xs font-bold uppercase tracking-eyebrow",
                  ACCENT_BADGE[accent],
                )}
              >
                {badge}
              </span>
            )}
          </div>
          <p className="text-base text-muted">{subtitle}</p>
          {description && (
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{description}</p>
          )}
        </div>
        {extra && <span className="text-sm font-semibold text-amber-600">{extra}</span>}
      </div>
      <AnimatePresence initial={false}>
        {children && (
          <motion.div
            key="payment-detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduceMotion({ duration: 0.3, ease: [0.16, 1, 0.3, 1] })}
            style={{ overflow: "hidden" }}
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </label>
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

function AddressFormModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (address: Omit<Address, "id" | "isDefault">) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pin, setPin] = useState("");
  const [pinLocation, setPinLocation] = useState<PincodeLocation | null>(null);
  const [touched, setTouched] = useState(false);

  const phoneDigits = phone.replace(/\D/g, "");
  const isValid =
    name.trim().length >= 2 &&
    phoneDigits.length >= 10 &&
    line1.trim().length >= 5 &&
    city.trim().length >= 2 &&
    state.trim().length >= 2 &&
    /^[1-9][0-9]{5}$/.test(pin) &&
    pinLocation !== null;

  const handlePinResolve = (loc: PincodeLocation) => {
    setPinLocation(loc);
    // Autofill city + state from the PIN lookup, but don't overwrite manual edits
    setCity((prev) => prev || loc.district);
    setState((prev) => prev || loc.state);
  };

  const handlePinClear = () => {
    setPinLocation(null);
    // Only clear if they were autofilled (match the last resolved values)
    if (pinLocation) {
      setCity((prev) => (prev === pinLocation.district ? "" : prev));
      setState((prev) => (prev === pinLocation.state ? "" : prev));
    }
  };

  const handleSave = () => {
    setTouched(true);
    if (!isValid) return;
    onSave({
      name: name.trim(),
      phone: phone.trim(),
      line1: line1.trim(),
      city: city.trim(),
      state: state.trim(),
      pin,
    });
  };

  return (
    <AnimatePresence initial={false}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={reduceMotion({ duration: 0.2 })}
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={reduceMotion({ duration: 0.3, ease: [0.16, 1, 0.3, 1] })}
          className="max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-3xl bg-cream-2 p-10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-disp text-xl font-extrabold tracking-tighter">Add New Address</h2>
            <button onClick={onClose} className="text-muted hover:text-ink" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Input
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={touched && name.trim().length < 2}
                />
                {touched && name.trim().length < 2 && (
                  <p className="mt-1 text-2xs text-error">Enter your full name</p>
                )}
              </div>
              <div>
                <Input
                  placeholder="Phone"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={touched && phoneDigits.length < 10}
                />
                {touched && phoneDigits.length < 10 && (
                  <p className="mt-1 text-2xs text-error">Enter a valid 10-digit phone</p>
                )}
              </div>
            </div>
            <div>
              <Input
                placeholder="Address Line 1"
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                aria-invalid={touched && line1.trim().length < 5}
              />
              {touched && line1.trim().length < 5 && (
                <p className="mt-1 text-2xs text-error">Enter your street address</p>
              )}
            </div>
            <Input
              placeholder="Address Line 2 (optional)"
              value={line2}
              onChange={(e) => setLine2(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Input
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  aria-invalid={touched && city.trim().length < 2}
                />
                {touched && city.trim().length < 2 && (
                  <p className="mt-1 text-2xs text-error">Enter city</p>
                )}
              </div>
              <div>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  aria-invalid={touched && state.trim().length < 2}
                  className="h-11 w-full rounded-md border border-line bg-cream-2 px-3 text-sm text-ink outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
                >
                  <option value="">State</option>
                  {STATES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                {touched && state.trim().length < 2 && (
                  <p className="mt-1 text-2xs text-error">Select state</p>
                )}
              </div>
            </div>
            <PincodeInput
              value={pin}
              onChange={(p) => setPin(p)}
              onResolve={handlePinResolve}
              onClear={handlePinClear}
            />
            {touched && !/^[1-9][0-9]{5}$/.test(pin) && (
              <p className="-mt-2 text-2xs text-error">Enter a valid 6-digit PIN code</p>
            )}
            <label className="flex items-center gap-2 text-base text-muted">
              <input type="checkbox" className="h-4 w-4 rounded border-line accent-ink" />
              Set as default address
            </label>
          </div>
          <div className="mt-7 flex gap-3">
            <Button variant="outline" onClick={onClose} className="h-12 flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="h-12 flex-1"
              aria-disabled={!isValid}
              style={!isValid ? { opacity: 0.5, pointerEvents: "none" } : undefined}
            >
              Save Address
            </Button>
          </div>
          {touched && !isValid && (
            <p className="mt-3 text-center text-2xs text-ink-dim">
              Please fill all required fields to save the address.
            </p>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
