import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: "sm" | "md" | "lg";
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, intensity = "md", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl border backdrop-blur-xl shadow-glass",
          intensity === "sm" && "border-white/10 bg-white/30",
          intensity === "md" && "border-white/15 bg-white/50",
          intensity === "lg" && "border-white/20 bg-white/70",
          className,
        )}
        {...props}
      />
    );
  },
);
GlassCard.displayName = "GlassCard";
