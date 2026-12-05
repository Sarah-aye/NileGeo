"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCarousel } from "@/hooks/useCarousel";

export default function HeroCarousel({ lang = "en", slides = [] }) {
  const isArabic = lang === "ar";
  const {
    currentIndex,
    currentSlide,
    isFading,
    handleNext,
    handlePrev,
    goToSlide,
  } = useCarousel(slides, 8000);

  if (!slides || slides.length === 0 || !currentSlide) return null;

  return (
    <div className="relative w-full h-auto py-20 lg:py-28 overflow-hidden">
      {/* Background Image & Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          key={currentSlide.image}
          src={currentSlide.image || "/images/image.png"}
          alt={currentSlide.title}
          fill
          priority
          className={`object-cover blur-[2px] scale-105 opacity-90 transition-opacity duration-700 ease-in-out ${
            isFading ? "opacity-0" : "opacity-90"
          }`}
        />
        {/* Left-to-Right Navy Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/30 sm:via-navy/20 to-transparent z-1" />
      </div>

      {/* Rotating Content Box */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-white w-full">
        <div
          className={`transition-opacity duration-500 ease-in-out ${
            isFading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
          }`}
        >
          {/* Subtitle / Category Badge */}
          <div className="inline-flex items-center gap-2 bg-navy-light/80 border border-slate-700/60 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-emerald-400 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse animate-slide-up-fade"></span>
            {isArabic
              ? "نايل جيو للحلول الهندسية"
              : "NileGeo Engineering Solutions"}
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl text-emerald-400 font-extrabold tracking-tight leading-[1.15] mb-6 font-serif animate-slide-up-fade">
            {currentSlide.title}
          </h1>

          {/* Subtitle Paragraph */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl leading-relaxed mb-10 font-sans animate-slide-up-fade">
            {currentSlide.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-slide-up-fade">
            <Button
              size="lg"
              nativeButton={false}
              className="bg-navy hover:bg-navy-hover hover:border-emerald-400 text-white border border-slate-600 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/40 font-medium px-8 py-6 text-base cursor-pointer"
              render={<a href="#contact" />}
            >
              {isArabic ? "تواصل معنا" : "Request Consultation"}
              <ArrowRight
                className={`ml-2 h-4 w-4 ${isArabic ? "rotate-180" : ""}`}
              />
            </Button>

            <Button
              size="lg"
              // variant="outline"
              nativeButton={false}
              className="bg-navy hover:bg-navy-hover hover:border-emerald-400 text-white border border-slate-600 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/40 font-medium px-8 py-6 text-base cursor-pointer "
              render={<a href="#services" />}
            >
              {isArabic ? "استكشاف الخدمات" : "Explore Services"}
            </Button>
          </div>
        </div>

        {/* Carousel Controls (Dots & Arrows) */}
        <div className="flex items-center justify-between mt-16 pt-6 border-t border-slate-800/60">
          {/* Indicators / Dots */}
          <div className="flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                  currentIndex === idx
                    ? "w-8 bg-emerald-400"
                    : "w-2 bg-slate-600 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          {/* Manual Arrow Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Previous slide"
              className="p-2.5 rounded-full bg-navy-light/60 border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft
                className={`h-4 w-4 ${isArabic ? "rotate-180" : ""}`}
              />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next slide"
              className="p-2.5 rounded-full bg-navy-light/60 border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight
                className={`h-4 w-4 ${isArabic ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
