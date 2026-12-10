"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import {
  brandingCategories,
  brandingTechniquesData,
  type BrandingCategory,
  type BrandingTechnique,
} from "@/data/product-branding";

export function BrandingTechniquesGallery() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BrandingCategory
  >("All");
  const [activeTechnique, setActiveTechnique] =
    useState<BrandingTechnique | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return brandingTechniquesData;
    return brandingTechniquesData.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <section className="w-full bg-white py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Minimal Section Header + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#CCB499]/60 pb-6">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#714236]">
              Finishing &amp; Personalisation
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
              Our Product Brandings
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === "All"
                  ? "bg-[#191e38] text-white"
                  : "border border-[#CCB499] bg-[#FAF6F1] text-[#4A413C] hover:border-[#714236]"
              }`}
            >
              All ({brandingTechniquesData.length})
            </button>
            {brandingCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#191e38] text-white"
                    : "border border-[#CCB499] bg-[#FAF6F1] text-[#4A413C] hover:border-[#714236]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Minimal 3-Column Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTechnique(item)}
              className="group text-left flex flex-col justify-between overflow-hidden rounded-xl border border-[#CCB499]/80 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#714236] cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF6F1] border-b border-[#CCB499]/40">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex-1 p-5 space-y-2 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#714236]">
                    {item.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#4A413C] group-hover:text-[#714236] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A413C]/75 leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 flex items-center gap-1 text-xs font-semibold text-[#191e38] group-hover:text-[#714236] transition-colors">
                  <span>View Finish</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Minimal Lightbox Modal */}
      {activeTechnique && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeTechnique.title}
          onClick={() => setActiveTechnique(null)}
          className="fixed inset-0 z-50 bg-[#191e38]/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-[#CCB499] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveTechnique(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 border border-[#CCB499] text-[#4A413C] hover:text-[#714236] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#FAF6F1] border-b border-[#CCB499]/50 overflow-hidden">
              <img
                src={activeTechnique.image}
                alt={activeTechnique.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#714236]">
                  {activeTechnique.category}
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#4A413C]">
                  {activeTechnique.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#4A413C]/85 leading-relaxed">
                {activeTechnique.summary}
              </p>

          
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default BrandingTechniquesGallery;
