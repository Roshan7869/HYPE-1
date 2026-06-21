import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Fragment } from "react";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <div className="border-b border-line/40 bg-cream-2/80 backdrop-blur-sm">
      <div className="wrap flex items-center gap-2 py-4 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
        {crumbs.map((c, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <Fragment key={i}>
              {c.href && !isLast ? (
                <Link
                  href={c.href}
                  className="transition-colors duration-200 hover:text-ink"
                >
                  {c.label}
                </Link>
              ) : (
                <span className={isLast ? "text-ink" : ""}>{c.label}</span>
              )}
              {!isLast && <ChevronRight className="h-2.5 w-2.5 text-ink-dim" strokeWidth={2} />}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
