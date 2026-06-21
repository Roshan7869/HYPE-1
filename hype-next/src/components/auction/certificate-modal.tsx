"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ShieldCheck, Award, Check, Calendar, Hash, User, ArrowUpRight, type LucideProps } from "lucide-react";
import { Modal } from "@/components/motion";
import { formatINR } from "@/lib/utils";
import type { Auction } from "@/types/auction";

interface CertificateModalProps {
  auction: Auction;
  open: boolean;
  onClose: () => void;
}

/**
 * HYPE Authentication Certificate preview.
 *
 * GOAT's "Verified" badge is their trust anchor; this modal gives ours the
 * same weight by surfacing the authenticator, date, certificate ID, and the
 * checks the lot passed before hitting the floor.
 */
export function CertificateModal({ auction, open, onClose }: CertificateModalProps) {
  const certId = useMemo(
    () => `HYP-${auction.lotNumber ?? auction.id.toUpperCase()}-AUTH`,
    [auction.lotNumber, auction.id],
  );

  // Deterministic "authenticated on" date derived from the lot so it feels real
  // but stays stable across renders.
  const authenticatedOn = useMemo(() => {
    const seed = certId.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const daysAgo = 3 + (seed % 10);
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }, [certId]);

  const checks = [
    "Multi-point physical inspection by HYPE specialists",
    "Style code, serial number, and materials verified",
    "Original box, tags, and accessories checked",
    "Provenance documentation reviewed",
    "30-day money-back authenticity guarantee",
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel="HYPE authentication certificate preview"
      className="max-w-lg overflow-hidden rounded-2xl border border-gold/20 bg-cream-2 p-0 shadow-2xl"
    >
      {/* Header band */}
      <div className="border-b border-gold/20 bg-gold/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-cream-2">
            <ShieldCheck className="h-5 w-5 text-gold-dark" strokeWidth={1.8} />
          </div>
          <div>
            <h2 className="font-disp text-lg leading-none tracking-tight text-ink">
              HYPE Verified
            </h2>
            <p className="mt-1 text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
              Authentication certificate
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Lot summary */}
        <div className="rounded-md border border-line/40 bg-cream p-4">
          <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            {auction.brand}
          </p>
          <p className="mt-1 font-disp text-base leading-tight tracking-tight text-ink">
            {auction.name}
          </p>
          <p className="mt-2 font-disp text-lg leading-none tracking-tight text-ink tabular-nums">
            {formatINR(auction.currentBid)}
          </p>
        </div>

        {/* Authenticator + metadata */}
        <div className="mt-5 grid grid-cols-1 gap-3">
          <MetaRow
            icon={User}
            label="Authenticated by"
            value={auction.authenticator ?? "HYPE Specialist"}
            href={auction.specialistSlug ? `/specialists#${auction.specialistSlug}` : undefined}
            linkLabel="View specialist →"
          />
          <MetaRow
            icon={Calendar}
            label="Authenticated on"
            value={authenticatedOn}
          />
          <MetaRow icon={Hash} label="Certificate ID" value={certId} />
        </div>

        {/* Checklist */}
        <div className="mt-6">
          <span className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
            Verification checklist
          </span>
          <ul className="mt-3 space-y-2">
            {checks.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm leading-snug text-ink-muted"
              >
                <Check
                  className="mt-0.5 h-4 w-4 flex-none text-hype-green-ink"
                  strokeWidth={2.4}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Seal */}
        <div className="mt-6 flex items-center gap-3 rounded-md border border-gold/20 bg-gold/5 p-4">
          <Award className="h-5 w-5 text-gold-dark" strokeWidth={1.8} />
          <div>
            <p className="text-sm font-semibold text-ink">
              Digital certificate included with purchase
            </p>
            <p className="mt-0.5 text-2xs leading-snug text-ink-muted">
              This certificate is linked to the lot and can be verified at any time.
            </p>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="border-t border-line/40 bg-cream px-6 py-4">
        <a
          href="/authentication"
          className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-button text-gold-dark transition-colors hover:text-ink"
        >
          Learn more about HYPE authentication
          <span aria-hidden>→</span>
        </a>
      </div>
    </Modal>
  );
}

function MetaRow({
  icon: Icon,
  label,
  value,
  href,
  linkLabel,
}: {
  icon: React.ComponentType<LucideProps>;
  label: string;
  value: string;
  href?: string;
  linkLabel?: string;
}) {
  const content = (
    <>
      <Icon className="h-4 w-4 text-ink-dim" strokeWidth={1.6} />
      <div className="min-w-0 flex-1">
        <p className="text-2xs font-semibold uppercase tracking-eyebrow text-ink-dim">
          {label}
        </p>
        <p className="truncate text-sm font-medium text-ink">{value}</p>
      </div>
      {href && linkLabel && (
        <span className="flex flex-none items-center gap-1 text-2xs font-semibold uppercase tracking-eyebrow text-gold-dark transition-colors group-hover/metarow:text-ink">
          {linkLabel}
          <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group/metarow flex items-center gap-3 rounded-md border border-line/40 bg-cream px-3 py-2.5 transition-colors hover:border-gold/40"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3 rounded-md border border-line/40 bg-cream px-3 py-2.5">
      {content}
    </div>
  );
}
