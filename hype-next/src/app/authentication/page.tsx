import Link from "next/link";
import {
  Search,
  CheckCircle2,
  Award,
  Truck,
  ShieldCheck,
  Eye,
  Ruler,
  Tag,
  Package,
  Stamp,
  ScanLine,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { SectionReveal } from "@/components/motion";

export const metadata = { title: "Authentication — HYPE" };

const PROCESS = [
  {
    icon: Package,
    step: "01",
    title: "Intake & log",
    desc: "Every lot is received at our Mumbai authentication centre, photographed at intake, and assigned a unique HYP-XXX-AUTH certificate ID printed on the tamper-proof authentication card.",
  },
  {
    icon: Search,
    step: "02",
    title: "Multi-point physical inspection",
    desc: "Our specialists check 50+ data points: stitching density, leather grain, midsole foam density, outsole pattern, tongue tag stitching, box label fonts, and SKU consistency.",
  },
  {
    icon: Ruler,
    step: "03",
    title: "UV + material analysis",
    desc: "Stitching is tested under UV for hidden glue marks, materials are checked with a 10x loupe for counterfeit's tell-tale inconsistencies, and stitching thread composition is verified.",
  },
  {
    icon: ScanLine,
    step: "04",
    title: "Cross-reference & database",
    desc: "SKU, style code, release date, and colorway are cross-referenced against brand databases and our internal archive of 1.2L+ verified authentic samples.",
  },
  {
    icon: Stamp,
    step: "05",
    title: "HYPE Seal & certificate",
    desc: "Verified items receive a tamper-evident HYPE Seal and a certificate card with the HYP-XXX-AUTH ID, lot number, brand, size, and authentication date.",
  },
  {
    icon: Truck,
    step: "06",
    title: "Ship to buyer",
    desc: "Once verified, the lot is carefully packaged with the certificate and shipped with full insurance. The HYP-XXX-AUTH ID remains valid for re-authentication for 5 years.",
  },
];

const CHECKPOINTS = [
  { icon: Tag, label: "Box label stitching" },
  { icon: ScanLine, label: "SKU & style code" },
  { icon: Ruler, label: "Stitching density" },
  { icon: Eye, label: "Leather grain" },
  { icon: ShieldCheck, label: "Outsole pattern" },
  { icon: Stamp, label: "Tongue tag QR" },
];

const REJECTION = [
  { stat: "12.4%", label: "Items rejected at intake (2025)" },
  { stat: "0.01%", label: "Fakes that slip through (rolling 12mo)" },
  { stat: "48 hr", label: "Avg. authentication time" },
  { stat: "5 yr", label: "Certificate validity on every lot" },
];

export default function AuthenticationPage() {
  return (
    <div className="min-h-screen bg-sand">
      <SiteHeader />
      <Breadcrumb
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Authentication" },
        ]}
      />

      {/* Hero */}
      <SectionReveal>
        <section className="bg-ink py-20 text-white">
          <div className="wrap">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#a39a8c]">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
              Our process
            </p>
            <h1 className="mt-3 max-w-3xl font-disp text-display font-extrabold leading-[1.05] tracking-tighter md:text-poster-md">
              How HYPE authenticates every lot
            </h1>
            <p className="mt-4 max-w-2xl text-md leading-[1.6] text-[#cfc8bb]">
              Six steps. Fifty checkpoints. One stamp. This is how we keep fakes
              off the platform — and how every HYPE lot earns its HYP-XXX-AUTH
              certificate.
            </p>
          </div>
        </section>
      </SectionReveal>

      {/* Stats row */}
      <SectionReveal delay={0.05}>
        <section className="border-y border-line bg-white">
          <div className="wrap grid grid-cols-2 gap-0 py-10 md:grid-cols-4">
            {REJECTION.map((r, i) => (
              <div
                key={r.label}
                className={`text-center ${i > 0 ? "md:border-l md:border-line" : ""}`}
              >
                <p className="font-disp text-2xl font-extrabold leading-none text-ink md:text-3xl">
                  {r.stat}
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-muted">
                  {r.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </SectionReveal>

      {/* 6-step process timeline */}
      <SectionReveal delay={0.1}>
        <section className="wrap py-20">
          <div className="mb-12 max-w-2xl">
            <h2 className="font-disp text-headline font-extrabold leading-[1.1] tracking-tighter text-ink">
              The 6-step process
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Every lot — sneakers, streetwear, accessories — follows the same
              end-to-end protocol. No shortcuts, no exceptions.
            </p>
          </div>

          <ol className="space-y-4">
            {PROCESS.map((p) => (
              <li
                key={p.step}
                className="group flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink/30 md:flex-row md:items-start md:gap-7 md:p-8"
              >
                <div className="flex flex-none items-center gap-4 md:flex-col md:items-start md:gap-3">
                  <span className="font-disp text-headline font-extrabold leading-none tracking-tighter text-gold-dark md:text-display">
                    {p.step}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-cream-3">
                    <p.icon className="h-5 w-5 text-ink" strokeWidth={1.6} />
                  </div>
                </div>
                <div>
                  <h3 className="font-disp text-xl font-extrabold tracking-tighter text-ink md:text-xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-base leading-[1.7] text-muted">{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </SectionReveal>

      {/* 50+ checkpoints grid */}
      <SectionReveal delay={0.15}>
        <section className="bg-white py-20">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-disp text-headline font-extrabold leading-[1.1] tracking-tighter text-ink">
                50+ data points per lot
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Our specialists check the small things that fakes can&apos;t get
                right. The most-asked-about checkpoints, in plain language:
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {CHECKPOINTS.map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-3 rounded-xl border border-line bg-cream-2 p-4"
                >
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white">
                    <c.icon className="h-4 w-4 text-ink" strokeWidth={1.6} />
                  </div>
                  <span className="text-base font-semibold text-ink">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* Certificate mockup */}
      <SectionReveal delay={0.2}>
        <section className="wrap py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-gold-dark">
                <Award className="h-3.5 w-3.5" />
                Your certificate
              </p>
              <h2 className="mt-3 font-disp text-headline font-extrabold leading-[1.1] tracking-tighter text-ink">
                Every lot ships with a HYP-XXX-AUTH ID
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-muted">
                The certificate card is printed on tamper-evident stock and
                includes the lot number, brand, size, condition, and the unique
                authentication ID. You can verify the ID at any time on the
                lot&apos;s page — it never expires.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-base font-bold text-white transition-colors hover:bg-black"
              >
                Browse verified lots
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border-2 border-ink bg-cream-2 p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-line/60 pb-3">
                  <span className="font-disp text-lg font-extrabold tracking-tighter text-ink">
                    HYPE
                  </span>
                  <Award className="h-5 w-5 text-gold-dark" />
                </div>
                <p className="mt-4 text-2xs font-bold uppercase tracking-[0.18em] text-muted">
                  Certificate of Authenticity
                </p>
                <p className="mt-1 font-disp text-hero font-extrabold leading-tight tracking-tighter text-ink">
                  HYP-7421-AUTH
                </p>
                <div className="mt-5 space-y-2 text-sm">
                  <div className="flex justify-between border-b border-line/40 py-1.5">
                    <span className="text-muted">Lot</span>
                    <span className="font-semibold text-ink">#7421</span>
                  </div>
                  <div className="flex justify-between border-b border-line/40 py-1.5">
                    <span className="text-muted">Brand</span>
                    <span className="font-semibold text-ink">Air Jordan</span>
                  </div>
                  <div className="flex justify-between border-b border-line/40 py-1.5">
                    <span className="text-muted">Model</span>
                    <span className="font-semibold text-ink">AJ1 Retro High OG</span>
                  </div>
                  <div className="flex justify-between border-b border-line/40 py-1.5">
                    <span className="text-muted">Size</span>
                    <span className="font-semibold text-ink">UK 9</span>
                  </div>
                  <div className="flex justify-between border-b border-line/40 py-1.5">
                    <span className="text-muted">Condition</span>
                    <span className="font-semibold text-ink">DS / Brand New</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-muted">Authenticated</span>
                    <span className="font-semibold text-ink">9 Jun 2026</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-lg bg-ink p-3 text-cream-2">
                  <ShieldCheck className="h-4 w-4 text-gold-dark" />
                  <span className="text-xs font-semibold">Verified by HYPE Authentication</span>
                </div>
                <div className="absolute right-4 top-4">
                  <span className="rounded-full border border-gold/40 bg-gold/15 px-2.5 py-1 text-2xs font-bold uppercase tracking-eyebrow text-gold-dark">
                    Authentic
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionReveal>

      {/* FAQ mini-section */}
      <SectionReveal delay={0.25}>
        <section className="bg-white py-16">
          <div className="wrap max-w-3xl">
            <h2 className="text-center font-disp text-hero font-extrabold tracking-tighter text-ink">
              Quick answers
            </h2>
            <div className="mt-10 space-y-4">
              {[
                {
                  q: "What if the lot is misrepresented?",
                  a: "Free returns within 7 days of delivery. We refund in full including shipping, and re-authenticate the lot at our cost.",
                },
                {
                  q: "How long does authentication take?",
                  a: "Average 48 hours. Premium lots and grail pieces may take up to 5 days for deeper analysis.",
                },
                {
                  q: "Can I re-verify a lot I bought years ago?",
                  a: "Yes. Every HYP-XXX-AUTH ID remains valid for 5 years. Visit the lot's page or contact us with the certificate ID.",
                },
              ].map((f) => (
                <div
                  key={f.q}
                  className="rounded-xl border border-line bg-cream-2 p-5"
                >
                  <h3 className="flex items-center gap-2 text-base font-bold text-ink">
                    <CheckCircle2 className="h-4 w-4 text-gold-dark" />
                    {f.q}
                  </h3>
                  <p className="mt-2 pl-6 text-base leading-relaxed text-muted">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SectionReveal>

      <Footer />
    </div>
  );
}
