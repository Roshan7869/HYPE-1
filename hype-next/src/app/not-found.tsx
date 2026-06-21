import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import {
  NotFound404,
  NotFoundHeading,
  NotFoundSubtext,
  NotFoundButtons,
} from "@/components/not-found-animation";
import { NotFoundSearch } from "@/components/not-found-search";

export default function NotFound() {
  return (
    <div className="page">
      <SiteHeader />
      <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Page not found" }]} />

      <main className="wrap flex flex-col items-center px-4 pb-20 pt-8 text-center">
        <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-eyebrow text-ink-muted">
          <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
          This lot has gone to a private sale.
        </div>
        <NotFound404 />
        <NotFoundHeading />
        <NotFoundSubtext />
        <NotFoundButtons />

        <div className="my-10 flex w-full max-w-md items-center gap-4">
          <div className="h-px flex-1 bg-line" />
          <span className="text-sm font-bold uppercase tracking-eyebrow text-ink-muted">or try searching</span>
          <div className="h-px flex-1 bg-line" />
        </div>

        <NotFoundSearch />

        <p className="mt-12 text-sm font-bold uppercase tracking-eyebrow text-ink-muted">Popular Pages</p>
        <nav className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-base font-semibold text-ink">
          <Link href="/shop" className="transition-colors hover:text-gold-dark active:scale-[0.97]">Shop</Link>
          <span className="text-ink-muted">·</span>
          <Link href="/live-auctions" className="transition-colors hover:text-gold-dark active:scale-[0.97]">Auctions</Link>
          <span className="text-ink-muted">·</span>
          <Link href="/sell-with-us" className="transition-colors hover:text-gold-dark active:scale-[0.97]">Sell With Us</Link>
          <span className="text-ink-muted">·</span>
          <Link href="/faq" className="transition-colors hover:text-gold-dark active:scale-[0.97]">Help</Link>
        </nav>
      </main>

      <Footer />
    </div>
  );
}
