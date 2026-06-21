"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/constants";
import { InstagramIcon, TwitterXIcon, YouTubeIcon } from "@/components/shared/social-icons";

export function Footer() {
  return (
    <footer className="bg-grain-dark relative overflow-hidden bg-ink text-cream-2/65">
      <div className="wrap hidden gap-12 py-20 md:grid md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr]">
        <FooterBrand />
        <FooterCol title="Market" links={FOOTER_LINKS.market} />
        <FooterCol title="Account" links={FOOTER_LINKS.account} />
        <FooterCol title="Sell" links={FOOTER_LINKS.sell} />
        <FooterCol title="Company" links={FOOTER_LINKS.company} />
        <FooterCol title="Support" links={FOOTER_LINKS.support} />
      </div>

      <div className="md:hidden">
        <div className="px-5 pt-14 pb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="font-disp text-3xl tracking-tight text-cream-2">HYPE</span>
            <span className="relative inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-gold/40">
              <span className="h-0.5 w-0.5 rounded-full bg-gold" />
            </span>
          </div>
          <p className="mb-5 text-sm text-cream-2/45">The market decides.</p>
          <div className="flex justify-center gap-3">
            <SocialBtn label="Instagram" icon={<InstagramIcon className="h-3.5 w-3.5" />} />
            <SocialBtn label="Twitter" icon={<TwitterXIcon className="h-3 w-3" />} />
            <SocialBtn label="YouTube" icon={<YouTubeIcon className="h-3.5 w-3.5" />} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line-light/30 px-5 py-10">
          <FooterCol title="Market" links={FOOTER_LINKS.market} compact />
          <FooterCol title="Account" links={FOOTER_LINKS.account} compact />
          <FooterCol title="Sell" links={FOOTER_LINKS.sell} compact />
          <FooterCol title="Company" links={FOOTER_LINKS.company} compact />
        </div>

        <div className="border-t border-line-light/30 px-5 py-8">
          <FooterCol title="Support" links={FOOTER_LINKS.support} compact />
        </div>

        <div className="border-t border-line-light/30 px-5 py-6">
          <p className="mb-3 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/35">
            Download the app
          </p>
          <div className="flex gap-2">
            <span className="group/badge relative inline-flex flex-1 items-center justify-center rounded-md border border-line-light/30 bg-line-light/10 py-2.5 text-sm text-cream-2/55">
              App Store
              <ArrowUpRight className="absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-0 transition-opacity duration-200 group-hover/badge:opacity-100" strokeWidth={1.8} />
            </span>
            <span className="group/badge relative inline-flex flex-1 items-center justify-center rounded-md border border-line-light/30 bg-line-light/10 py-2.5 text-sm text-cream-2/55">
              Google Play
              <ArrowUpRight className="absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-0 transition-opacity duration-200 group-hover/badge:opacity-100" strokeWidth={1.8} />
            </span>
          </div>
          <p className="mt-5 text-center text-2xs text-cream-2/25">© 2026 HYPE. All rights reserved.</p>
        </div>
      </div>

      <div className="hidden border-t border-line-light/30 md:block">
        <div className="wrap flex flex-col items-start justify-between gap-4 py-6 md:flex-row md:items-center">
          <div className="text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/30">
            Hand-authenticated in Mumbai & Tokyo
          </div>
          <div className="flex items-center gap-4 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/30">
            <span>© 2026 HYPE</span>
            <span>·</span>
            <span>All rights reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialBtn({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <Link
      href="/about"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-md border border-line-light/30 text-cream-2/45 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-line-light-strong hover:text-cream-2 hover:-translate-y-[1px]"
    >
      {icon}
    </Link>
  );
}

function FooterBrand() {
  return (
    <div>
      <div className="mb-5 flex items-center gap-2">
        <span className="font-disp text-3xl leading-none tracking-tight text-cream-2">
          HYPE
        </span>
        <span className="relative inline-flex h-5 w-5 items-center justify-center rounded-full border border-gold/40">
          <span className="h-1 w-1 rounded-full bg-gold" />
        </span>
      </div>
      <p className="mb-3 max-w-[280px] text-base leading-relaxed text-cream-2/55">
        The market decides. India&apos;s auction house for rare sneakers, streetwear,
        watches, and collectibles.
      </p>
      <p className="text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/30">
        Hand-authenticated · Shipped worldwide
      </p>
      <div className="mt-6 flex gap-3">
        <SocialBtn label="Instagram" icon={<InstagramIcon className="h-4 w-4" />} />
        <SocialBtn label="Twitter" icon={<TwitterXIcon className="h-3.5 w-3.5" />} />
        <SocialBtn label="YouTube" icon={<YouTubeIcon className="h-4 w-4" />} />
      </div>
    </div>
  );
}

function FooterCol({
  title,
  links,
  compact = false,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
  compact?: boolean;
}) {
  return (
    <div>
      <h4
        className={
          compact
            ? "mb-3 text-2xs font-semibold uppercase tracking-eyebrow text-cream-2/70"
            : "mb-5 font-disp text-xl tracking-tight text-cream-2"
        }
      >
        {title}
      </h4>
      <ul className={compact ? "flex flex-col gap-2.5" : "flex flex-col gap-3"}>
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className={
                compact
                  ? "text-sm text-cream-2/45 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-cream-2"
                  : "text-base text-cream-2/45 transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-cream-2"
              }
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
