"use client";

import type { ReactNode } from "react";
import { MotionCard } from "@/components/motion";
import { cn } from "@/lib/utils";

export function AuthCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <MotionCard
      reveal
      hover={false}
      className={cn(
        "mx-auto w-full max-w-[440px] rounded-hype-lg border border-line bg-white p-8 shadow-lg md:p-10",
        className,
      )}
    >
      {children}
    </MotionCard>
  );
}
