"use client";

import { useState, useEffect, useCallback } from "react";

export function useCarousel(slides = [], intervalTime = 6000) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const goToSlide = useCallback(
    (index) => {
      if (index === currentIndex) return;
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex(index);
        setIsFading(false);
      }, 600);
    },
    [currentIndex],
  );

  const handleNext = useCallback(() => {
    if (!slides || slides.length === 0) return;
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
      setIsFading(false);
    }, 300);
  }, [slides]);

  const handlePrev = useCallback(() => {
    if (!slides || slides.length === 0) return;
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
      setIsFading(false);
    }, 300);
  }, [slides]);

  // Auto-rotate effect
  useEffect(() => {
    if (!slides || slides.length === 0) return;

    const interval = setInterval(() => {
      handleNext();
    }, intervalTime);

    return () => clearInterval(interval);
  }, [handleNext, intervalTime, slides]);

  return {
    currentIndex,
    currentSlide: slides[currentIndex] || null,
    isFading,
    handleNext,
    handlePrev,
    goToSlide,
  };
}
