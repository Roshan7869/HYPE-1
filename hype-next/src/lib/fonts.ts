import localFont from "next/font/local";
import { Hanken_Grotesk } from "next/font/google";

export const fontSerif = localFont({
  src: [
    {
      path: "../../public/fonts/instrument-serif-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const fontDisp = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-disp",
  display: "swap",
});

export const fontBody = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-body",
  display: "swap",
});

export const fontPoster = localFont({
  src: [
    {
      path: "../../public/fonts/anton.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-poster",
  display: "swap",
});
