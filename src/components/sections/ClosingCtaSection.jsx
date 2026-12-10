import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ClosingCtaSection({ banner }) {
  if (!banner.title) return null;

  return (
    <section className="w-full bg-gradient-to-r from-blue-950 to-emerald-900 text-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-2xl flex flex-col gap-3">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            {banner.title}
          </h2>
          <p className="text-base sm:text-lg text-sky-100 leading-relaxed">
            {banner.body}
          </p>
        </div>

        <Link
          href={banner.buttonHref}
          className="inline-flex items-center gap-2 bg-white text-blue-950 hover:bg-emerald-50 px-7 py-4 text-sm font-semibold tracking-wide transition-colors shrink-0"
        >
          <span>{banner.buttonText}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </Link>
      </div>
    </section>
  );
}
