import { Suspense } from "react";
import "@/app/globals.css";
import { fontSans, fontSerif, fontArabic, fontMono } from "@/lib/fonts";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { getDictionary } from "@/lib/disctionary";

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  const items = dict.services?.menuItems;
  console.log(items);

  // console.log(dict);
  return {
    title: `${dict.company} | ${dict.tagline}`,
    description: dict.heroSubtitle,
  };
}

export default async function LanguageLayout({ children, params }) {
  const resolvedParams = await params;
  const lang = resolvedParams?.lang || "en";
  const isRtl = lang === "ar";

  const dict = await getDictionary(lang);
  console.log(dict);

  return (
    <html
      lang={lang}
      dir={isRtl ? "rtl" : "ltr"}
      className={`${fontSans.variable} ${fontSerif.variable} ${fontArabic.variable} ${fontMono.variable}`}
    >
      <body
        className={`bg-white text-slate-800 antialiased ${isRtl ? "font-arabic" : "font-sans"}`}
      >
        <Suspense fallback={<div className="h-20 bg-navy" />}>
          <Navbar lang={lang} dict={dict} />
          {children}
          {/* Pass lang and dict as props */}
          <Footer lang={lang} dict={dict} />
        </Suspense>
      </body>
    </html>
  );
}
