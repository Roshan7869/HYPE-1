/**
 * Task 3.4.2 — Single perk row used in the "Why HYPE+" comparison block
 * and elsewhere on the membership page. Pure presentational.
 */

import { Check, Minus } from "lucide-react";

export function PerkRow({
  label,
  included,
}: {
  label: string;
  included: boolean;
}) {
  return (
    <div className="flex items-center gap-2 border-b border-line/30 py-2.5 text-sm last:border-b-0">
      {included ? (
        <Check className="h-4 w-4 flex-none text-gold-dark" strokeWidth={2.4} />
      ) : (
        <Minus className="h-4 w-4 flex-none text-ink-dim" strokeWidth={2.2} />
      )}
      <span className={included ? "text-ink" : "text-ink-dim line-through"}>
        {label}
      </span>
    </div>
  );
}
