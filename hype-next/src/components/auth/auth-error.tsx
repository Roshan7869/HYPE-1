"use client";

import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";

export function AuthError({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 rounded-lg border border-error/20 bg-error/5 px-4 py-3 text-sm text-error">
      <AlertCircle className="h-4 w-4 flex-none" />
      {children}
    </div>
  );
}
