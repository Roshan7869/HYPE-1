"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Download, X, MapPin, CreditCard, HelpCircle, Star, RotateCw, Calendar } from "lucide-react";
import { AccountShell } from "@/components/account/account-shell";
import { StatusTimeline } from "@/components/shared/status-timeline";
import { ProductImage } from "@/components/shared/product-image";
import { SectionReveal } from "@/components/motion";
import { formatINR } from "@/lib/utils";

type OrderDetail = {
  id: string;
  date: string;
  time: string;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  items: { id: string; name: string; variant: string; qty: number; price: number; thumbGradient: string }[];
  shipping: { name: string; line1: string; city: string; phone: string };
  payment: string;
};

const ORDER_DETAILS: Record<string, OrderDetail> = {
  "ORD-10928": {
    id: "ORD-10928",
    date: "9 Jun 2026",
    time: "2:30 PM",
    status: "processing",
    items: [
      { id: "i1", name: "Air Jordan 1 Retro High OG 'Chicago'", variant: "UK 9 · DS/Brand New", qty: 2, price: 24999, thumbGradient: "linear-gradient(135deg, #E5DCC9 0%, #FAF7F1 100%)" },
      { id: "i2", name: "Yeezy 350 V2 Black", variant: "UK 8 · DS/Brand New", qty: 1, price: 18499, thumbGradient: "linear-gradient(135deg, #9A9286 0%, #0A0908 100%)" },
    ],
    shipping: { name: "Roshan Khatri", line1: "123 MG Road, Near Central Mall, Fort", city: "Mumbai, Maharashtra — 400001", phone: "+91 98765 43210" },
    payment: "Cash on Delivery",
  },
  "ORD-10921": {
    id: "ORD-10921",
    date: "5 Jun 2026",
    time: "10:15 AM",
    status: "shipped",
    items: [
      { id: "i1", name: "Nike Dunk Low Panda", variant: "UK 10 · DS/Brand New", qty: 1, price: 9999, thumbGradient: "linear-gradient(135deg, #FAF7F1 0%, #E5DCC9 100%)" },
    ],
    shipping: { name: "Roshan Khatri", line1: "123 MG Road, Near Central Mall, Fort", city: "Mumbai, Maharashtra — 400001", phone: "+91 98765 43210" },
    payment: "UPI · Google Pay",
  },
  "ORD-10893": {
    id: "ORD-10893",
    date: "1 Jun 2026",
    time: "4:45 PM",
    status: "delivered",
    items: [
      { id: "i1", name: "Off-White x AJ1 Chicago", variant: "UK 9 · DS/Brand New", qty: 1, price: 83999, thumbGradient: "linear-gradient(135deg, rgba(192,154,78,0.15) 0%, #FAF7F1 100%)" },
    ],
    shipping: { name: "Roshan Khatri", line1: "123 MG Road, Near Central Mall, Fort", city: "Mumbai, Maharashtra — 400001", phone: "+91 98765 43210" },
    payment: "Credit Card · ending 4242",
  },
  "ORD-10854": {
    id: "ORD-10854",
    date: "25 May 2026",
    time: "1:00 PM",
    status: "cancelled",
    items: [
      { id: "i1", name: "Adidas Samba OG Cloud White", variant: "UK 9 · DS", qty: 1, price: 12999, thumbGradient: "linear-gradient(135deg, #FAF7F1 0%, rgba(192,154,78,0.15) 100%)" },
    ],
    shipping: { name: "Roshan Khatri", line1: "123 MG Road, Near Central Mall, Fort", city: "Mumbai, Maharashtra — 400001", phone: "+91 98765 43210" },
    payment: "Cash on Delivery (refunded)",
  },
};

const STATUS_LABELS: Record<OrderDetail["status"], string> = {
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const order = ORDER_DETAILS[id];

  const subtotal = order ? order.items.reduce((s, i) => s + i.price * i.qty, 0) : 0;
  const taxes = Math.round(subtotal * 0.18);
  const total = subtotal + taxes;

  if (!order) {
    return (
      <AccountShell
        title="Order not found"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Account", href: "/account/profile" },
          { label: "My Orders", href: "/account/orders" },
          { label: id },
        ]}
      >
        <div className="mb-5 flex items-center gap-3 text-base text-muted">
          <Link href="/account/orders" className="flex items-center gap-1.5 transition-colors hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Back to Orders
          </Link>
        </div>
        <div className="rounded-hype-lg border border-line bg-white p-12 text-center shadow-sm">
          <p className="font-disp text-lg font-extrabold tracking-tighter text-ink">
            Order #{id} not found
          </p>
          <p className="mt-2 text-base text-muted">
            This order may have been removed or the link is incorrect.
          </p>
          <Link
            href="/account/orders"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-bold text-white transition-colors hover:bg-black"
          >
            View all orders
          </Link>
        </div>
      </AccountShell>
    );
  }

  return (
    <AccountShell
      title={`Order #${id}`}
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "Account", href: "/account/profile" },
        { label: "My Orders", href: "/account/orders" },
        { label: id },
      ]}
    >
      <div className="mb-5 flex items-center gap-3 text-base text-muted">
        <Link href="/account/orders" className="flex items-center gap-1.5 transition-colors hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Back to Orders
        </Link>
      </div>

      <div className="space-y-5">
        <SectionReveal delay={0.05}>
          <div className="rounded-hype-lg border border-line bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-disp text-lg font-extrabold tracking-tighter text-ink">Order #{id}</p>
                <p className="mt-1 flex items-center gap-1.5 text-base text-muted">
                  <Calendar className="h-3.5 w-3.5 flex-none text-ink-dim" strokeWidth={1.6} />
                  Placed on {order.date} at {order.time}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-warning-subtle px-3 py-1 text-sm font-bold uppercase tracking-wide text-warning">
                  <span className="h-1.5 w-1.5 rounded-full bg-warning" />
                  {STATUS_LABELS[order.status]}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="flex h-11 items-center gap-2 rounded-full border-2 border-ink px-5 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-white">
                  <X className="h-4 w-4" /> Cancel Order
                </button>
                <button className="flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-base font-bold text-white transition-colors hover:bg-black">
                  <MapPin className="h-4 w-4" /> Track Package
                </button>
              </div>
            </div>
            <button className="mt-4 flex items-center gap-1.5 text-base font-semibold text-ink transition-colors hover:text-ink-muted">
              <Download className="h-4 w-4" /> Download Invoice
            </button>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <div className="rounded-hype-lg border border-line bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
            <h2 className="mb-6 font-disp text-lg font-extrabold tracking-tighter">Order Status</h2>
            <StatusTimeline
              steps={[
                { label: "Order Placed", time: `${order.date}, ${order.time}`, state: "done" },
                { label: "Confirmed", state: order.status === "processing" ? "current" : "done" },
                { label: "Shipped", state: order.status === "shipped" ? "current" : order.status === "delivered" ? "done" : "pending" },
                { label: "Out for Delivery", state: order.status === "delivered" ? "done" : "pending" },
                { label: "Delivered", state: order.status === "delivered" ? "done" : "pending" },
              ]}
            />
          </div>
        </SectionReveal>

        <SectionReveal delay={0.11}>
          <div className="rounded-hype-lg border border-line bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
            <h2 className="mb-5 font-disp text-lg font-extrabold tracking-tighter">Items</h2>
            <div className="space-y-4">
              {order.items.map((i) => (
                <div key={i.id} className="flex items-center gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                  <ProductImage
                    gradient={i.thumbGradient}
                    aspect="1/1"
                    rounded={false}
                    className="h-16 w-16 flex-none rounded-xl"
                  />
                  <div className="flex-1">
                    <h3 className="text-base font-bold">{i.name}</h3>
                    <p className="text-sm text-muted">{i.variant} · Qty: {i.qty}</p>
                  </div>
                  <span className="text-base font-bold">{formatINR(i.price * i.qty)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
              <button className="flex h-10 items-center gap-2 rounded-full border border-ink px-4 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white">
                <Star className="h-4 w-4" /> Write Review
              </button>
              <button className="flex h-10 items-center gap-2 rounded-full border border-ink px-4 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white">
                <RotateCw className="h-4 w-4" /> Buy Again
              </button>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.14}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-hype-lg border border-line bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
              <h2 className="mb-4 font-disp text-lg font-extrabold tracking-tighter">Shipping Address</h2>
              <p className="text-base font-bold">{order.shipping.name}</p>
              <p className="mt-1 text-base text-muted">{order.shipping.line1}</p>
              <p className="text-base text-muted">{order.shipping.city}</p>
              <p className="mt-2 text-base text-muted">{order.shipping.phone}</p>
            </div>
            <div className="rounded-hype-lg border border-line bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
              <h2 className="mb-4 flex items-center gap-2 font-disp text-lg font-extrabold tracking-tighter">
                <CreditCard className="h-5 w-5" /> Payment Info
              </h2>
              <p className="text-base font-bold">{order.payment}</p>
              <dl className="mt-4 space-y-2 text-base">
                <Row label="Subtotal" value={formatINR(subtotal)} />
                <Row label="Shipping" value="Free" />
                <Row label="Taxes (GST)" value={formatINR(taxes)} />
                <div className="my-2 h-px bg-line" />
                <div className="flex items-center justify-between">
                  <dt className="font-bold text-ink">Total</dt>
                  <dd className="font-disp text-lg font-extrabold">{formatINR(total)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.17}>
          <div className="rounded-hype-lg border border-line bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
            <h2 className="mb-3 flex items-center gap-2 font-disp text-lg font-extrabold tracking-tighter">
              <HelpCircle className="h-5 w-5" /> Need Help?
            </h2>
            <p className="text-base text-muted">
              Our support team is here 9 AM – 9 PM IST, every day.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/contact" className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-black">
                Contact Support
              </Link>
              <Link href="/faq" className="rounded-full border border-ink px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white">
                FAQ
              </Link>
              <Link href="/faq" className="rounded-full border border-ink px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white">
                Return Policy
              </Link>
            </div>
          </div>
        </SectionReveal>
      </div>
    </AccountShell>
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
