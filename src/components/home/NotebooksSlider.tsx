"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface NotebookSlideItem {
  id: number;
  slug: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
}

export function NotebooksSlider({ items }: { items: NotebookSlideItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (items.length === 0) return null;

  // Desktop shows 2 cards per view; slide step moves cleanly through all items
  const maxIndex = Math.max(0, items.length - 2);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full space-y-5">
      {/* Slider Viewport + Chevron Controls */}
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous notebooks"
          className="absolute -left-3 sm:-left-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#CCB499] bg-white text-[#4A413C] shadow-sm transition-colors hover:border-[#714236] hover:bg-[#714236] hover:text-white cursor-pointer"
        >
          <ChevronLeft className="h-4.5 w-4.5" />
        </button>

        <div className="w-full overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 50}%)`,
            }}
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="w-full sm:w-1/2 shrink-0 px-2.5"
              >
                <Link
                  href={`/product/${item.slug}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#CCB499] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#714236]"
                >
                  <div className="relative flex h-56 w-full items-center justify-center bg-white p-5">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="border-t border-[#CCB499]/60 bg-white px-4 py-3 text-center">
                    <span className="text-sm font-semibold text-[#4A413C] group-hover:text-[#714236] transition-colors line-clamp-1">
                      {item.title}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next notebooks"
          className="absolute -right-3 sm:-right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#CCB499] bg-white text-[#4A413C] shadow-sm transition-colors hover:border-[#714236] hover:bg-[#714236] hover:text-white cursor-pointer"
        >
          <ChevronRight className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Minimal Indicator Dots */}
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
          const isActive = currentIndex === idx;
          return (
            <button
              key={`nb-dot-${idx}`}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                isActive
                  ? "w-5 bg-[#714236]"
                  : "w-2 bg-[#CCB499] hover:bg-[#714236]/60"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

export default NotebooksSlider;
