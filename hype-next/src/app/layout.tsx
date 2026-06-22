import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { fontDisp, fontBody, fontPoster, fontSerif } from "@/lib/fonts";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ToastProvider } from "@/components/motion";
import { PageTransition } from "@/components/motion";
import { AgentationWrapper } from "@/components/shared/agentation-wrapper";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { PwaRegister } from "@/components/pwa-register";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "HYPE — Bid. Win. Repeat.",
  description:
    "India's first live auction marketplace for hype culture. Authentic sneakers, streetwear, and collectibles.",
  keywords: [
    "auction",
    "sneakers",
    "streetwear",
    "hype",
    "India",
    "live bidding",
    "collectibles",
  ],
  // Additive: PWA manifest (Task 3.5.1)
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon-192.svg", type: "image/svg+xml", sizes: "192x192" },
      { url: "/icon-512.svg", type: "image/svg+xml", sizes: "512x512" },
    ],
    apple: [{ url: "/icon-192.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "HYPE — Bid. Win. Repeat.",
    description: "India's first live auction marketplace for hype culture.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "HYPE — Bid. Win. Repeat.",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0908",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisp.variable} ${fontBody.variable} ${fontPoster.variable} ${fontSerif.variable}`}
    >
      <body className="bg-sand font-body text-ink antialiased">
        <SmoothScrollProvider>
          <I18nProvider>
            <ToastProvider>
            {/*
             * Suspense around {children} makes a failed RSC module resolve
             * non-fatal: a stale .next/ manifest or transient bundler error
             * renders the fallback (null) instead of killing the whole root
             * and forcing a full client-side re-render. The actual content
             * streams in once the manifest is consistent.
             */}
            <Suspense fallback={null}>
              <PageTransition>{children}</PageTransition>
            </Suspense>
            </ToastProvider>
          </I18nProvider>
        </SmoothScrollProvider>
        <AgentationWrapper />
        {/* Additive: mobile bottom tab bar (Task 3.3.1) — hidden md+ */}
        <MobileTabBar />
        {/* Cart + Wishlist moved into SiteHeader nav (desktop) / MobileTabBar (mobile). */}
        {/* Additive: PWA service worker registration (Task 3.5.1) */}
        <PwaRegister />
      </body>
    </html>
  );
}
