"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlidesData } from "@/data/home";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0.4,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-35%" : "35%",
    opacity: 0,
  }),
};

export function HeroBannerSection() {
  const [[currentIdx, direction], setSlideState] = useState<[number, number]>([
    0, 1,
  ]);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = heroSlidesData.length;

  const paginate = useCallback(
    (newDirection: number) => {
      setSlideState(([prev]) => [
        (prev + newDirection + totalSlides) % totalSlides,
        newDirection,
      ]);
    },
    [totalSlides],
  );

  const goToSlide = (targetIdx: number) => {
    setSlideState(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => paginate(1), 5500);
    return () => clearInterval(timer);
  }, [isPaused, paginate]);

  const activeSlide = heroSlidesData[currentIdx];

  return (
    <section
      aria-label="Featured Collections"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[430px] sm:h-[490px] lg:h-[540px] overflow-hidden bg-[#FAF6F1] border-b border-[#CCB499]/60 select-none"
    >
      {/* Smooth Sliding Full-Bleed Background Images */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={activeSlide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.imageAlt}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Clean Left-to-Right Cream Fade (lighter opacity so left photo softly shows through) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-[linear-gradient(to_right,rgba(250,246,241,0.82)_0%,rgba(250,246,241,0.68)_36%,rgba(250,246,241,0)_56%)] pointer-events-none"
      />

      {/* Left Editorial Typography & Dual CTA */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="w-full max-w-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={`copy-${activeSlide.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="space-y-4 sm:space-y-5"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#714236]">
                {activeSlide.eyebrow}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy-900 leading-[1.12]">
                {activeSlide.title}
              </h1>

              <p className="text-xs sm:text-sm lg:text-base font-normal text-[#4A413C] leading-relaxed max-w-md">
                {activeSlide.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={activeSlide.href}
                  className="inline-flex items-center justify-center rounded-md bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
                >
                  {activeSlide.buttonText}
                </Link>
                <Link
                  href={activeSlide.secondaryHref}
                  className="inline-flex items-center justify-center rounded-md border border-[#191e38]/40 bg-white/75 px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#191e38] hover:border-[#191e38] hover:bg-white transition-colors"
                >
                  {activeSlide.secondaryLabel}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Minimal Bottom-Right Dots & Bare Chevron Controls (No Background) */}
      <div className="absolute bottom-5 right-5 sm:bottom-7 sm:right-10 z-30 flex items-center gap-4">
        <div className="flex items-center gap-2">
          {heroSlidesData.map((slide, idx) => {
            const isActive = currentIdx === idx;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.eyebrow}`}
                className={`h-2 w-2 rounded-full transition-all duration-300 cursor-pointer shadow-[0_1px_4px_rgba(0,0,0,0.75)] ${
                  isActive
                    ? "bg-white scale-125"
                    : "bg-white/55 hover:bg-white/85"
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous slide"
            className="p-1 text-white hover:text-[#F6C992] transition-colors cursor-pointer drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.25} />
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next slide"
            className="p-1 text-white hover:text-[#F6C992] transition-colors cursor-pointer drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.25} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroBannerSection;
