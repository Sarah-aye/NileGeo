import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export default function Footer({ lang = "en", dict = {} }) {
  const isArabic = lang === "ar";

  const servicesList = [
    { key: "boreholeDrilling", href: "borehole-drilling" },
    { key: "gisRemoteSensing", href: "gis-remote-sensing" },
    { key: "civilInfrastructure", href: "civil-infrastructure" },
    { key: "geologicalServices", href: "geological-services" },
    { key: "waterQuality", href: "water-quality" },
    { key: "waterSupply", href: "water-supply-systems" },
    { key: "environmentalConsulting", href: "environmental-consulting" },
    { key: "surveying", href: "surveying" },
    { key: "floodAnalysis", href: "flood-analysis" },
  ];

  return (
    <footer className="bg-navy text-slate-300 border-t border-slate-800 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <Link href={`/${lang}`} className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wide flex items-center gap-1.5 flex-wrap">
                {isArabic ? (
                  <>
                    <span className="text-white">نايل</span>
                    <span className="text-emerald-400">جيو</span>
                    <span className="text-slate-500 font-normal text-xs mx-1">
                      |
                    </span>
                    <span className="text-white">Nile</span>
                    <span className="text-emerald-400">Geo</span>
                  </>
                ) : (
                  <>
                    <span className="text-white">Nile</span>
                    <span className="text-emerald-400">Geo</span>
                    <span className="text-slate-500 font-normal text-xs mx-1">
                      |
                    </span>
                    <span className="text-white">نايل</span>
                    <span className="text-emerald-400">جيو</span>
                  </>
                )}
              </span>
              <span className="text-[10px] text-slate-400 tracking-widest uppercase mt-0.5">
                {isArabic
                  ? "المحدودة للحلول وحفر الآبار"
                  : "Solutions & Drilling Ltd"}
              </span>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              {dict.footer?.description || dict.heroSubtitle}
            </p>

            <div className="pt-2">
              <span className="inline-block text-xs uppercase tracking-wider text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-800/40 px-3 py-1 rounded">
                {isArabic
                  ? "معايير هندسية عالمية"
                  : "Global Engineering Standards"}
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase border-b border-slate-800 pb-3">
              {dict.footer?.quickLinks ||
                (isArabic ? "روابط سريعة" : "Quick Links")}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href={`/${lang}`}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <ArrowRight
                    className={`h-3.5 w-3.5 text-emerald-400 ${isArabic ? "rotate-180" : ""}`}
                  />
                  {isArabic ? "الرئيسية" : "Home"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}#about`}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <ArrowRight
                    className={`h-3.5 w-3.5 text-emerald-400 ${isArabic ? "rotate-180" : ""}`}
                  />
                  {isArabic ? "عن الشركة" : "About Us"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}#services`}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <ArrowRight
                    className={`h-3.5 w-3.5 text-emerald-400 ${isArabic ? "rotate-180" : ""}`}
                  />
                  {isArabic ? "الخدمات" : "Services"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}#projects`}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <ArrowRight
                    className={`h-3.5 w-3.5 text-emerald-400 ${isArabic ? "rotate-180" : ""}`}
                  />
                  {isArabic ? "المشاريع" : "Projects"}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}#contact`}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-2"
                >
                  <ArrowRight
                    className={`h-3.5 w-3.5 text-emerald-400 ${isArabic ? "rotate-180" : ""}`}
                  />
                  {isArabic ? "اتصل بنا" : "Contact"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase border-b border-slate-800 pb-3">
              {dict.footer?.servicesTitle ||
                (isArabic ? "الخدمات الرئيسية" : "Key Services")}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {servicesList.slice(0, 5).map((service) => (
                <li key={service.key}>
                  <Link
                    href={`/${lang}/services/${service.href}`}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {dict.services?.items?.[service.key] || service.key}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/${lang}#services`}
                  className="text-emerald-400 font-medium hover:underline inline-flex items-center gap-1 mt-1"
                >
                  {isArabic ? "عرض كل الخدمات ←" : "View All Services →"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Headquarters & Contact */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase border-b border-slate-800 pb-3">
              {dict.footer?.contactTitle ||
                (isArabic ? "المقر الرئيسي" : "Headquarters")}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  {dict.footer?.address ||
                    "Juba, Central Equatoria, South Sudan"}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <div className="flex flex-1 flex-col gap-1">
                  {dict.footer?.contact.map((c, i) => (
                    <span
                      key={i}
                      dir="ltr"
                      className={`${isArabic ? "text-right" : "text-left"}`}
                    >
                      {c}{" "}
                    </span>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{dict.footer?.infoMail}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © 2026 {dict.company}.{" "}
            {dict.footer?.rights || "All rights reserved."}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href={`/${lang}/privacy`}
              className="hover:text-slate-300 transition-colors"
            >
              {dict.footer?.privacy || "Privacy Policy"}
            </Link>
            <span>•</span>
            <Link
              href={`/${lang}/terms`}
              className="hover:text-slate-300 transition-colors"
            >
              {dict.footer?.terms || "Terms of Service"}
            </Link>
            <span>•</span>
            <span className="text-slate-400">HSE Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
