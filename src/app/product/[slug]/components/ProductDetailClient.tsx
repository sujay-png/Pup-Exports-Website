"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ProductImageZoom from "./ProductImageZoom";
import ProductCard from "@/components/product/ProductCard";
import { ProductDetailItem } from "../../data/productsDetailData";
import {
  Check,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Layers,
  Calendar,
  ShieldCheck,
  RotateCcw,
  Tag,
  PackageCheck,
  Palette,
} from "lucide-react";

interface ProductDetailClientProps {
  product: ProductDetailItem;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedColor, setSelectedColor] = useState<string>(
    product.availableColors[0]?.name || ""
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product.availableSizes[0] || ""
  );
  const [activeTab, setActiveTab] = useState<
    "description" | "additional" | "branding" | "extras"
  >("description");
  const [quantity, setQuantity] = useState("250");

  // When a color is selected, we can find its matching image if available
  const activeColorObj = product.availableColors.find(
    (c) => c.name.toLowerCase() === selectedColor.toLowerCase()
  );

  // Gallery images with currently selected color image placed first if matching
  const displayImages = React.useMemo(() => {
    if (activeColorObj?.image) {
      const match = product.gallery.find(
        (g) => g.src === activeColorObj.image || g.color === activeColorObj.name
      );
      const others = product.gallery.filter(
        (g) => g.src !== activeColorObj.image && g.color !== activeColorObj.name
      );
      return match
        ? [match, ...others]
        : [
            {
              src: activeColorObj.image,
              alt: product.name,
              color: activeColorObj.name,
            },
            ...product.gallery,
          ];
    }
    return product.gallery;
  }, [activeColorObj, product.gallery, product.name]);

  const handleClearSelection = () => {
    setSelectedColor("");
    setSelectedSize("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-navy-950 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/diaries" className="hover:text-navy-950 transition-colors">
          Diaries
        </Link>
        <span>/</span>
        <span className="text-navy-950 font-semibold truncate">{product.name}</span>
      </nav>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start pb-12 border-b border-slate-200">
        {/* Left Column: Interactive Product Zoom (6 cols) */}
        <div className="lg:col-span-6">
          <ProductImageZoom
            images={displayImages}
            selectedColor={selectedColor}
            onColorSelect={(c) => setSelectedColor(c)}
          />
        </div>

        {/* Right Column: Product Details & Variations (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-start">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-navy-950 tracking-tight leading-tight">
            {product.name}
          </h1>

          {/* Trust badge */}
          <div className="flex items-center gap-2 mt-2 mb-4">
            <span className="text-xs font-semibold text-navy-900 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
              Bespoke Manufacturer Direct
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              In Stock &amp; Custom Ready
            </span>
          </div>

          {/* Key Bullet Highlights */}
          <div className="bg-slate-50/80 rounded-2xl p-4 sm:p-5 border border-slate-200/80 mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Executive Specifications
            </h3>
            <ul className="space-y-2">
              {product.shortBullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Variation 1: Available Colour Swatches */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-navy-950">
                Available Colour:{" "}
                <span className="text-navy-700 font-medium ml-1">
                  {selectedColor || "Select a colour"}
                </span>
              </label>
              {selectedColor && (
                <button
                  type="button"
                  onClick={() => setSelectedColor("")}
                  className="text-xs text-slate-400 hover:text-slate-700 underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {product.availableColors.map((color) => {
                const isSelected =
                  selectedColor.toLowerCase() === color.name.toLowerCase();
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                    className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "border-navy-950 bg-navy-950 text-white shadow-sm ring-2 ring-navy-950/20"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0 shadow-xs"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Variation 2: Available Sizes */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-navy-950">
                Available Size:{" "}
                <span className="text-navy-700 font-medium ml-1">
                  {selectedSize || "Select a size"}
                </span>
              </label>
              {selectedSize && (
                <button
                  type="button"
                  onClick={() => setSelectedSize("")}
                  className="text-xs text-slate-400 hover:text-slate-700 underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {product.availableSizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      isSelected
                        ? "border-navy-950 bg-navy-950 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clear Selections Action */}
          {(selectedColor || selectedSize) && (
            <div className="mb-6">
              <button
                type="button"
                onClick={handleClearSelection}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-navy-950 font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear Selection
              </button>
            </div>
          )}

          {/* Quantity & Add to Cart Action */}
          <div className="bg-[#CCB499] border border-slate-200 rounded-2xl p-5 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <label className="block text-xs font-bold text-navy-950 uppercase mb-1">
                  Estimated Quantity
                </label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold text-navy-950 focus:outline-none focus:ring-2 focus:ring-navy-950/20"
                >
                  <option value="100">100 units</option>
                  <option value="250">250 units (Recommended)</option>
                  <option value="500">500 units</option>
                  <option value="1000">1,000+ units (Bulk Rate)</option>
                  <option value="custom">Custom Volume</option>
                </select>
              </div>

              <div className="flex-1">
                <Button
                  asChild
                  className="w-full h-11 rounded-xl bg-navy-950 text-white hover:bg-navy-900 font-bold text-sm shadow-sm cursor-pointer transition-all"
                >
                  <Link href="/about">
                    Enquire About Product
                  </Link>
                </Button>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mt-3">
              Wholesale trade manufacturer pricing includes custom debossing, proofing &amp; UK delivery.
            </p>
          </div>

          {/* Additional Meta Tags */}
          <div className="pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
            {product.sku && product.sku !== "N/A" && (
              <div>
                <span className="font-bold text-navy-950">SKU: </span>
                <span className="text-slate-800 font-medium">{product.sku}</span>
              </div>
            )}
            <div>
              <span className="font-bold text-navy-950">Categories: </span>
              <span className="text-slate-800 font-medium">
                {product.categorySlug === "notebook" ? "Notebook, " : "Diaries, "}
                {product.category || product.name}
              </span>
            </div>
            <div>
              <span className="font-bold text-navy-950">Binding: </span>
              Smyth Sewn Thread-Bound for Flat Lay
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section: Description, Additional Info, Branding Options, Optional Extras */}
      <section className="py-12 border-b border-slate-200">
        <div className="max-w-4xl">
          {/* Tab Navigation Headers */}
          <div className="flex items-center gap-6 sm:gap-8 border-b border-slate-200 mb-8 overflow-x-auto no-visible-scrollbar">
            <button
              onClick={() => setActiveTab("description")}
              className={`pb-3 text-sm sm:text-base font-black tracking-tight whitespace-nowrap transition-colors relative cursor-pointer ${
                activeTab === "description"
                  ? "text-navy-950"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              Description
              {activeTab === "description" && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-navy-950" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("additional")}
              className={`pb-3 text-sm sm:text-base font-black tracking-tight whitespace-nowrap transition-colors relative cursor-pointer ${
                activeTab === "additional"
                  ? "text-navy-950"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              Additional information
              {activeTab === "additional" && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-navy-950" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("branding")}
              className={`pb-3 text-sm sm:text-base font-black tracking-tight whitespace-nowrap transition-colors relative cursor-pointer ${
                activeTab === "branding"
                  ? "text-navy-950"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              Branding Options
              {activeTab === "branding" && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-navy-950" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("extras")}
              className={`pb-3 text-sm sm:text-base font-black tracking-tight whitespace-nowrap transition-colors relative cursor-pointer ${
                activeTab === "extras"
                  ? "text-navy-950"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              Optional Extras and Bespoke Pages
              {activeTab === "extras" && (
                <span className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-navy-950" />
              )}
            </button>
          </div>

          {/* Tab 1 Content: Description */}
          {activeTab === "description" && (
            <div>
              <h2 className="text-xl font-black text-navy-950 mb-4">Description</h2>
              <p className="text-base text-slate-700 leading-relaxed font-normal whitespace-pre-line">
                {product.description}
              </p>
            </div>
          )}

          {/* Tab 2 Content: Additional Information */}
          {activeTab === "additional" && (
            <div>
              <h2 className="text-xl font-black text-navy-950 mb-4">
                Additional information
              </h2>
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
                <table className="w-full text-left text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-100">
                    <tr className="bg-slate-50/70">
                      <th className="py-3.5 px-6 font-bold text-navy-950 w-1/3">
                        Available Colour
                      </th>
                      <td className="py-3.5 px-6 text-slate-700">
                        {product.availableColors.map((c) => c.name).join(" , ")}
                      </td>
                    </tr>
                    <tr>
                      <th className="py-3.5 px-6 font-bold text-navy-950">
                        Available Size
                      </th>
                      <td className="py-3.5 px-6 text-slate-700">
                        {product.availableSizes.join(", ")}
                      </td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <th className="py-3.5 px-6 font-bold text-navy-950">
                        Page Layout
                      </th>
                      <td className="py-3.5 px-6 text-slate-700">{product.layout}</td>
                    </tr>
                    <tr>
                      <th className="py-3.5 px-6 font-bold text-navy-950">
                        Paper Colour
                      </th>
                      <td className="py-3.5 px-6 text-slate-700">
                        {product.paperColor}
                      </td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <th className="py-3.5 px-6 font-bold text-navy-950">
                        Categories
                      </th>
                      <td className="py-3.5 px-6 text-slate-700">
                        Diaries , {product.category || product.name}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 3 Content: Branding Options */}
          {activeTab === "branding" && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Palette className="w-5 h-5 text-navy-950" />
                <h2 className="text-xl font-black text-navy-950">
                  Branding Options
                </h2>
              </div>
              <p className="text-sm text-slate-600 mb-6 font-normal">
                Personalise your corporate diaries with our premium finishing techniques:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {product.brandingOptions.map((opt, i) => {
                  const isRecommended = opt.toLowerCase().includes("recommended");
                  return (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-xl border border-slate-200/90 bg-white hover:border-slate-300 shadow-2xs transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-navy-50 text-navy-950 flex items-center justify-center font-bold text-xs shrink-0">
                          <Check className="w-4 h-4 text-emerald-600" />
                        </div>
                        <span className="text-sm font-semibold text-slate-800">
                          {opt}
                        </span>
                      </div>
                      {isRecommended && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                          Recommended
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 4 Content: Optional Extras and Bespoke Pages */}
          {activeTab === "extras" && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <PackageCheck className="w-5 h-5 text-navy-950" />
                <h2 className="text-xl font-black text-navy-950">
                  Optional Extras and Bespoke Pages
                </h2>
              </div>
              <p className="text-sm text-slate-600 mb-6 font-normal">
                Enhance your corporate diaries with custom finishes, packaging, and personalised details:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                {product.optionalExtras.map((extra, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-xl border border-slate-200/90 bg-white hover:border-slate-300 shadow-2xs transition-all"
                  >
                    <div className="w-8 h-8 rounded-full bg-slate-100 text-navy-950 flex items-center justify-center font-bold text-xs shrink-0">
                      <Sparkles className="w-4 h-4 text-navy-700" />
                    </div>
                    <span className="text-sm font-semibold text-slate-800">
                      {extra}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bespoke Callout Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-navy-950 to-navy-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                <div>
                  <h4 className="font-bold text-sm sm:text-base text-white mb-1">
                    Custom Bespoke Pages Available
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 font-normal">
                    {product.bespokeNote}
                  </p>
                </div>
                <Button
                  asChild
                  className="rounded-full px-5 h-9 bg-white text-navy-950 hover:bg-slate-100 font-bold text-xs shrink-0"
                >
                  <Link href="/about">Contact Team</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Products Section (Using 4-card grid matching uploaded reference) */}
      {product.relatedProducts && product.relatedProducts.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-navy-950 tracking-tight">
              Related products
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Explore products in{" "}
              <strong className="text-navy-950 font-semibold">
                {product.category || product.name}
              </strong>{" "}
              and related {product.categorySlug === "notebook" ? "notebook" : "corporate diary"} collections.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {product.relatedProducts.map((rel, idx) => (
              <ProductCard
                key={`${rel.slug}-${idx}`}
                slug={rel.slug}
                name={rel.name}
                category={rel.category}
                image={rel.image}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
