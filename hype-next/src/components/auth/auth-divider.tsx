"use client";

export function AuthDivider({ label }: { label: string }) {
  return (
    <div className="my-6 flex items-center gap-4">
      <div className="h-px flex-1 bg-line" />
      <span className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
        {label}
      </span>
      <div className="h-px flex-1 bg-line" />
    </div>
  );
}
