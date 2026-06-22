import { Trophy, BadgeCheck } from "lucide-react";
import { formatINR } from "@/lib/utils";

interface WinnerTestimonial {
  name: string;
  item: string;
  amount: number;
  date: string;
  verified: boolean;
}

const WINNERS: WinnerTestimonial[] = [
  {
    name: "Rahul M.",
    item: "Air Jordan 1 Chicago",
    amount: 45000,
    date: "2 weeks ago",
    verified: true,
  },
  {
    name: "Aishwarya K.",
    item: "Nike Dunk Low Panda",
    amount: 18500,
    date: "1 month ago",
    verified: true,
  },
  {
    name: "Vikram S.",
    item: "Yeezy 350 Zebra",
    amount: 32000,
    date: "3 weeks ago",
    verified: true,
  },
];

export function WinnerTestimonials() {
  return (
    <section className="mt-12 rounded-md border border-line/40 bg-cream-2 p-8">
      <div className="flex items-center gap-2">
        <Trophy className="h-5 w-5 text-gold-dark" strokeWidth={1.8} />
        <h3 className="font-disp text-headline leading-tight tracking-tight text-ink">
          Recent winners
        </h3>
      </div>
      <p className="mt-2 text-sm text-ink-muted">
        Real bidders. Real wins. Verified deliveries.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {WINNERS.map((w) => (
          <div
            key={w.name}
            className="rounded-md border border-line/40 bg-cream p-4 transition-all duration-200 hover:border-gold/30 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-ink">{w.name}</span>
              {w.verified && (
                <BadgeCheck className="h-4 w-4 text-gold-dark" strokeWidth={2} />
              )}
            </div>
            <p className="mt-1 text-xs text-ink-muted">{w.item}</p>
            <div className="mt-3 flex items-baseline justify-between">
              <b className="font-disp text-lg font-bold tabular-nums text-ink">
                {formatINR(w.amount)}
              </b>
              <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
                {w.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
