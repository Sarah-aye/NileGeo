import {
  Playfair_Display,
  Inter,
  Noto_Naskh_Arabic,
  JetBrains_Mono,
} from "next/font/google";

// 1. Equivalent to ITC Fenice (High-contrast, prestigious editorial serif)
export const fontSerif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["600", "700", "800"],
});

// 2. Equivalent to Goldman Sans (Clean, high-legibility UI sans-serif)
export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// 3. Arabic Typography (Matches the formal, classic editorial feel)
export const fontArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["400", "500", "700"],
});

// 4. Tabular & Technical Data Font (For well coordinates, flow rates, and numbers)
export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});
