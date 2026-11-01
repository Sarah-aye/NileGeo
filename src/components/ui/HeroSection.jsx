import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function HeroSection({ dict, lang }) {
  const isArabic = lang === "ar";

  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center bg-navy overflow-hidden">
      {/* Background Image & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/image.png"
          alt="NileGeo Hydrogeological Rig Drilling"
          fill
          priority
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 sm:via-navy/80 to-transparent" />
      </div>

      {/* Responsive Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-12">
        <div
          className={`max-w-2xl ${isArabic ? "text-right mr-0 ml-auto" : "text-left"}`}
        >
          {/* Badge */}
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold uppercase tracking-wider text-white bg-armyGreen rounded opacity-0 animate-slide-up-fade">
            {isArabic
              ? "نايل جيو للحلول وحفر الآبار المحدودة"
              : "NileGeo Solutions & Drilling Ltd"}
          </span>

          {/* Responsive Heading with Bottom-to-Top Slide-Up Animation */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold !text-white leading-[1.15] mb-6 opacity-0 animate-slide-up-fade delay-100">
            {dict.heroTitle}
          </h1>

          {/* Responsive Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-200 mb-8 leading-relaxed opacity-0 animate-slide-up-fade delay-200">
            {dict.heroSubtitle}
          </p>

          {/* Responsive Action Buttons using the Base UI 'render' prop and nativeButton={false} */}
          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-slide-up-fade delay-300">
            <Button
              size="lg"
              nativeButton={false}
              className="w-full sm:w-auto bg-navy hover:bg-navy-hover hover:border-green-400 text-white border border-slate-600 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950 font-medium px-8 py-6 text-base cursor-pointer"
              render={<a href="#contact" />}
            >
              {dict.ctaContact}
            </Button>

            <Button
              size="lg"
              // variant="outline"
              nativeButton={false}
              className="w-full sm:w-auto bg-navy hover:bg-navy-hover hover:border-green-400 text-white border-slate-600 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950 font-medium px-8 py-6 text-base cursor-pointer"
              render={<a href="#services" />}
            >
              {dict.ctaServices}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
