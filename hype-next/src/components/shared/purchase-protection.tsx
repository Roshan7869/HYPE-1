import { ShieldCheck, RefreshCw, Truck, Clock } from "lucide-react";

/**
 * HYPE Promise — purchase protection trust band.
 *
 * 1stDibs pattern: surfaces the 4 protection pillars on every PDP and
 * checkout page so HNI buyers see the safety net before they transact.
 *
 * Server component — no hooks, no client-side behavior.
 */
const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Authenticity Guaranteed",
    desc: "Every lot is inspected by HYPE specialists before listing.",
  },
  {
    icon: RefreshCw,
    title: "Money-Back Promise",
    desc: "30-day return on any authenticity dispute. No questions.",
  },
  {
    icon: Truck,
    title: "Insured Global Shipping",
    desc: "FedEx Priority, fully insured. Coverage up to 150% of hammer.",
  },
  {
    icon: Clock,
    title: "24-Hour Cancellation",
    desc: "Change your mind within 24h of winning. Full refund.",
  },
];

export function PurchaseProtection() {
  return (
    <section
      aria-label="HYPE Purchase Protection"
      className="mt-8 rounded-md border border-gold/20 bg-gold/5 p-6 md:p-8"
    >
      <div className="mb-5 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        <span className="text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
          The HYPE Promise
        </span>
      </div>
      <h3 className="font-disp text-xl leading-tight tracking-tight text-ink">
        Bid with absolute confidence.
      </h3>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="flex flex-col gap-2 rounded-md border border-line/40 bg-cream-2 p-4"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
              <Icon className="h-4 w-4 text-gold-dark" strokeWidth={1.8} />
            </div>
            <p className="text-sm font-bold text-ink">{title}</p>
            <p className="text-2xs leading-snug text-ink-muted">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
