"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Locale = "en" | "hi";

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
}

const STRINGS: Record<Locale, Record<string, string>> = {
  en: {
    "nav.shop": "Shop",
    "nav.liveAuctions": "Live Auctions",
    "nav.sell": "Sell",
    "nav.contact": "Contact",
    "hero.title": "Bid. Win. Repeat.",
    "hero.subtitle": "India's first live auction marketplace for hype culture.",
    "hero.browse": "Browse Auctions",
    "hero.liveAuction": "Live Auction",
    "hero.currentBid": "Current Bid",
    "hero.endsIn": "Ends In",
    "hero.placeBid": "Place Bid",
    "hero.watching": "watching",
    "bid.confirm": "Confirm your bid",
    "bid.placeBid": "Place bid",
    "bid.currentBid": "Current bid",
    "bid.closesIn": "Closes in",
    "bid.yourBid": "Your bid",
    "bid.minNext": "Minimum next bid",
    "bid.walletBalance": "Wallet balance",
    "bid.setMax": "Set Max Bid",
    "account.login": "Login",
    "account.signup": "Sign up",
    "account.forgotPassword": "Forgot password?",
  },
  hi: {
    "nav.shop": "खरीदें",
    "nav.liveAuctions": "लाइव नीलामी",
    "nav.sell": "बेचें",
    "nav.contact": "संपर्क",
    "hero.title": "बोली लगाएँ। जीतें। दोहराएँ।",
    "hero.subtitle": "भारत का पहला लाइव नीलामी मार्केटप्लेस हाईप कल्चर के लिए।",
    "hero.browse": "नीलामी देखें",
    "hero.liveAuction": "लाइव नीलामी",
    "hero.currentBid": "वर्तमान बोली",
    "hero.endsIn": "समाप्त होगी",
    "hero.placeBid": "बोली लगाएँ",
    "hero.watching": "देख रहे हैं",
    "bid.confirm": "अपनी बोली की पुष्टि करें",
    "bid.placeBid": "बोली लगाएँ",
    "bid.currentBid": "वर्तमान बोली",
    "bid.closesIn": "समाप्त होगी",
    "bid.yourBid": "आपकी बोली",
    "bid.minNext": "न्यूनतम अगली बोली",
    "bid.walletBalance": "वॉलेट बैलेंस",
    "bid.setMax": "अधिकतम बोली सेट करें",
    "account.login": "लॉगिन",
    "account.signup": "साइन अप",
    "account.forgotPassword": "पासवर्ड भूल गए?",
  },
};

const I18nContext = createContext<I18nContextValue>({
  locale: "en",
  setLocale: () => {},
  t: (k) => k,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("hype-locale") : null;
    if (saved === "en" || saved === "hi") setLocaleState(saved);
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    if (typeof window !== "undefined") localStorage.setItem("hype-locale", l);
  };

  const t = (key: string): string => {
    return STRINGS[locale]?.[key] ?? STRINGS.en[key] ?? key;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
