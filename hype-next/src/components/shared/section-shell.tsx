import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionShellProps {
  children: ReactNode;
  className?: string;
  bg?: string;
  id?: string;
  py?: string;
}

export function SectionShell({
  children,
  className,
  bg,
  id,
  py = "py-16 md:py-20",
}: SectionShellProps) {
  return (
    <section id={id} className={cn(py, bg, className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  cta?: ReactNode;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, cta, align = "left" }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-8 md:mb-10 flex flex-wrap items-end justify-between gap-4",
        align === "center" && "justify-center text-center",
      )}
    >
      <div>
        {eyebrow && (
          <span className="eyebrow flex items-center gap-2">{eyebrow}</span>
        )}
        <h2
          className={cn(
            "mt-2 font-disp text-hero font-extrabold leading-[1.05] tracking-tighter text-ink md:text-2xl",
            align === "center" && "mx-auto max-w-display",
          )}
        >
          {title}
        </h2>
      </div>
      {cta}
    </div>
  );
}
