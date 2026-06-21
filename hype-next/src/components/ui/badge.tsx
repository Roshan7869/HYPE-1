import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-2xs font-semibold uppercase tracking-eyebrow leading-none transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
  {
    variants: {
      variant: {
        default: "bg-cream-3 text-ink-muted",
        success: "bg-success-subtle text-success",
        warning: "bg-warning-subtle text-warning",
        error: "bg-red-50 text-error",
        info: "bg-info-subtle text-info",
        live: "bg-live text-white",
        outline: "border border-current bg-transparent",
        gold: "bg-gold/10 text-gold border border-gold/20",
        neutral: "bg-ink/5 text-ink-muted",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
