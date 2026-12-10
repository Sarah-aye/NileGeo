import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function EditorialHeroSection({ hero, isServices }) {
  return (
    <section
      className={
        isServices
          ? "w-full bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950 text-white"
          : "w-full bg-gradient-to-b from-sky-50 to-white text-slate-900 border-b border-slate-200"
      }
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <span
            className={`text-xs font-semibold tracking-[0.2em] uppercase ${
              isServices ? "text-emerald-400" : "text-blue-800"
            }`}
          >
            {hero.eyebrow}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
            {hero.title}
          </h1>
          <p
            className={`text-lg sm:text-xl leading-relaxed max-w-2xl ${
              isServices ? "text-slate-200" : "text-slate-600"
            }`}
          >
            {hero.subtitle}
          </p>
          <div className="pt-2">
            <Link
              href={hero.ctaHref}
              className={`inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors ${
                isServices
                  ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                  : "bg-blue-950 text-white hover:bg-emerald-900"
              }`}
            >
              <span>{hero.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 relative h-80 sm:h-96 lg:h-[460px] w-full overflow-hidden border border-emerald-500/20 shadow-xl">
          <Image
            src={hero.image}
            alt={hero.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
