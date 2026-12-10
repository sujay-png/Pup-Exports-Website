"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  diaryProducts,
  diarySeriesList,
  DiaryProduct,
} from "@/app/diaries/data/diariesData";
import {
  Check,
  Search,
  Sparkles,
  ArrowRight,
  SlidersHorizontal,
  BookOpen,
  Calendar,
  X,
} from "lucide-react";

interface DiaryProductGridProps {
  onSelectProduct?: (productName: string) => void;
}

export default function DiaryProductGrid({ onSelectProduct }: DiaryProductGridProps) {
  const [selectedSeries, setSelectedSeries] = useState<string>("all");
  const [selectedLayout, setSelectedLayout] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedModalProduct, setSelectedModalProduct] = useState<DiaryProduct | null>(null);

  const filteredProducts = useMemo(() => {
    return diaryProducts.filter((product) => {
      // Filter by series
      if (selectedSeries !== "all" && product.series !== selectedSeries) {
        return false;
      }
      // Filter by layout
      if (selectedLayout !== "all") {
        const matchesLayout = product.layouts.some((l) =>
          l.toLowerCase().includes(selectedLayout.toLowerCase())
        );
        if (!matchesLayout) return false;
      }
      // Filter by search query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesSizes = product.sizes.some((s) => s.toLowerCase().includes(q));
        const matchesSeries = product.seriesLabel.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesSizes && !matchesSeries) {
          return false;
        }
      }
      return true;
    });
  }, [selectedSeries, selectedLayout, searchQuery]);

  return (
    <div id="catalog" className="w-full">
      {/* Filters & Search Toolbar */}
      <div className="bg-white rounded-3xl border border-navy-100 p-4 sm:p-6 shadow-sm mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-navy-100">
          {/* Series Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-visible-scrollbar pb-2 lg:pb-0">
            {diarySeriesList.map((cat) => {
              const isActive = selectedSeries === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedSeries(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-navy-900 text-white shadow-sm"
                      : "bg-navy-50/70 text-navy-800 hover:bg-navy-100 border border-navy-100"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-navy-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search diaries, sizes, styles..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-navy-100 rounded-full text-xs sm:text-sm text-navy-900 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-800"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Sub-Filters: Layouts & Count Indicator */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-navy-600 font-semibold">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-navy-600" />
            <span>Layout:</span>
            {[
              { id: "all", label: "All Layouts" },
              { id: "day per page", label: "Day Per Page (DPP)" },
              { id: "week to view", label: "Week to View (WTV)" },
            ].map((layout) => (
              <button
                key={layout.id}
                onClick={() => setSelectedLayout(layout.id)}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  selectedLayout === layout.id
                    ? "bg-navy-900 text-white"
                    : "bg-slate-100 hover:bg-slate-200 text-navy-700"
                }`}
              >
                {layout.label}
              </button>
            ))}
          </div>

          <div className="text-navy-500 font-medium">
            Showing <strong className="text-navy-950">{filteredProducts.length}</strong> bespoke model{filteredProducts.length === 1 ? "" : "s"}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-navy-100 bg-white p-12 text-center max-w-xl mx-auto my-12">
          <BookOpen className="w-12 h-12 text-navy-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-navy-950 mb-2">No matching diaries found</h3>
          <p className="text-sm text-navy-600 mb-6">
            We couldn&apos;t find any diaries matching your search. Try resetting filters or request a fully custom bespoke diary design.
          </p>
          <Button
            onClick={() => {
              setSelectedSeries("all");
              setSelectedLayout("all");
              setSearchQuery("");
            }}
            variant="outline"
            className="rounded-full px-6 font-bold border-navy-900 text-navy-900"
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group rounded-3xl border border-navy-100 bg-white overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Product Image Container */}
                <div className="relative aspect-square w-full bg-slate-50 overflow-hidden border-b border-navy-50">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-navy-100 text-navy-900 text-[11px] font-black shadow-xs">
                      {product.badge}
                    </div>
                  )}

                  {/* Series Pill */}
                  <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md bg-navy-950/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
                    {product.seriesLabel}
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-5">
                  <h3 className="text-base font-extrabold text-navy-950 group-hover:text-navy-700 transition-colors line-clamp-2 leading-snug">
                    {product.title}
                  </h3>

                  <p className="mt-2 text-xs text-navy-600 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Sizes Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.sizes.map((sz, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-navy-50 text-navy-800 text-[10px] font-bold border border-navy-100"
                      >
                        {sz.split(" ")[0]}
                      </span>
                    ))}
                    {product.layouts.map((ly, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 text-[10px] font-bold border border-amber-200"
                      >
                        {ly.includes("Day") ? "DPP" : "WTV"}
                      </span>
                    ))}
                  </div>

                  {/* Color Swatches */}
                  <div className="mt-4 pt-3 border-t border-navy-50 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-navy-500">
                      {product.colors.length} cover colour{product.colors.length === 1 ? "" : "s"}:
                    </span>
                    <div className="flex items-center -space-x-1">
                      {product.colors.slice(0, 5).map((c, i) => (
                        <span
                          key={i}
                          title={c.name}
                          className="w-3.5 h-3.5 rounded-full border-2 border-white shadow-2xs inline-block"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                      {product.colors.length > 5 && (
                        <span className="text-[10px] font-bold text-navy-500 pl-1.5">
                          +{product.colors.length - 5}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-5 pt-0">
                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => setSelectedModalProduct(product)}
                    variant="outline"
                    size="sm"
                    className="flex-1 rounded-full text-xs font-bold border-navy-200 text-navy-900 hover:bg-navy-50 cursor-pointer h-9"
                  >
                    Quick Specs
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 rounded-full text-xs font-bold bg-navy-900 text-white hover:bg-navy-800 shadow-sm cursor-pointer h-9"
                    asChild
                  >
                    <Link
                      href="#enquiry-form"
                      onClick={() => onSelectProduct?.(product.title)}
                    >
                      Enquire Quote
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Specs Modal */}
      {selectedModalProduct && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedModalProduct(null)}
        >
          <div
            className="bg-white rounded-3xl border border-navy-100 max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedModalProduct(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-navy-50 hover:bg-navy-100 flex items-center justify-center text-navy-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="relative w-full sm:w-48 aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-navy-100 shrink-0">
                <Image
                  src={selectedModalProduct.image}
                  alt={selectedModalProduct.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <span className="text-xs uppercase font-extrabold tracking-wider text-navy-600 block mb-1">
                  {selectedModalProduct.seriesLabel}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-navy-950">
                  {selectedModalProduct.title}
                </h3>
                <p className="mt-3 text-sm text-navy-700 leading-relaxed">
                  {selectedModalProduct.description}
                </p>

                <div className="mt-4 space-y-2">
                  <div className="text-xs text-navy-800">
                    <strong>Available Formats:</strong> {selectedModalProduct.sizes.join(", ")}
                  </div>
                  <div className="text-xs text-navy-800">
                    <strong>Page Layouts:</strong> {selectedModalProduct.layouts.join(", ")}
                  </div>
                  <div className="text-xs text-navy-800">
                    <strong>Paper Quality:</strong> {selectedModalProduct.paper}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-navy-100">
              <h4 className="text-xs font-black uppercase tracking-wider text-navy-900 mb-3">
                Key Craftsmanship Highlights:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedModalProduct.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-navy-800">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-end gap-3">
              <Button
                variant="outline"
                className="rounded-full px-6 font-bold text-navy-900 border-navy-200"
                onClick={() => setSelectedModalProduct(null)}
              >
                Close
              </Button>
              <Button
                className="rounded-full px-6 font-bold bg-navy-900 text-white hover:bg-navy-800"
                asChild
              >
                <Link
                  href="#enquiry-form"
                  onClick={() => {
                    onSelectProduct?.(selectedModalProduct.title);
                    setSelectedModalProduct(null);
                  }}
                >
                  Request Trade Pricing
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
