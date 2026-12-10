"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Heart,
  LayoutGrid,
  List,
  Minus,
  Plus,
} from "lucide-react";
import type { WCCategoryNode, WCProduct } from "@/lib/wordpress/types";

interface CategoryArchiveClientProps {
  currentCategory: WCCategoryNode;
  breadcrumbTrail: WCCategoryNode[];
  categories: WCCategoryNode[];
  products: WCProduct[];
}

type SortOption =
  | "default"
  | "latest"
  | "rating"
  | "price-asc"
  | "price-desc";

const PLACEHOLDER_IMAGE = "/images/about/woocommerce-placeholder.png";

function stripHtml(html: string): string {
  return html
    .replace(/<span[^>]*class=["'][^"']*screen-reader-text[^"']*["'][^>]*>[\s\S]*?<\/span>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&#8377;/g, "₹")
    .replace(/&ndash;/g, "–")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function parsePriceDisplay(priceHtml: string): {
  delText: string | null;
  mainText: string;
} {
  const withoutSr = (priceHtml || "").replace(
    /<span[^>]*class=["'][^"']*screen-reader-text[^"']*["'][^>]*>[\s\S]*?<\/span>/gi,
    ""
  );
  const delMatch = withoutSr.match(/<del[^>]*>([\s\S]*?)<\/del>/i);
  const insMatch = withoutSr.match(/<ins[^>]*>([\s\S]*?)<\/ins>/i);
  if (delMatch && insMatch) {
    return {
      delText: stripHtml(delMatch[1]),
      mainText: stripHtml(insMatch[1]),
    };
  }
  return { delText: null, mainText: stripHtml(withoutSr) };
}

function getCurrencySymbol(products: WCProduct[]): string {
  for (const p of products) {
    const html = p.price_html || "";
    if (html.includes("&#8377;") || html.includes("₹")) return "₹";
    if (html.includes("&pound;") || html.includes("£")) return "£";
    if (html.includes("&euro;") || html.includes("€")) return "€";
    if (html.includes("$")) return "$";
  }
  return "₹";
}

function getProductPriceBounds(
  product: WCProduct
): { min: number; max: number } | null {
  const { mainText } = parsePriceDisplay(product.price_html || "");
  const matches = mainText.match(/[\d,]+(?:\.\d+)?/g) || [];
  const nums = matches
    .map((m) => Number.parseFloat(m.replace(/,/g, "")))
    .filter((n) => Number.isFinite(n) && n >= 0);

  const fallback = Number.parseFloat(product.price || "");
  if (Number.isFinite(fallback) && fallback >= 0) {
    nums.push(fallback);
  }

  if (nums.length === 0) return null;
  return { min: Math.min(...nums), max: Math.max(...nums) };
}

function buildCategoryHref(
  cat: WCCategoryNode,
  byId: Map<number, WCCategoryNode>
): string {
  const segments: string[] = [];
  let cursor: WCCategoryNode | undefined = cat;
  const seen = new Set<number>();
  while (cursor && !seen.has(cursor.id)) {
    seen.add(cursor.id);
    segments.unshift(cursor.slug);
    cursor = cursor.parent ? byId.get(cursor.parent) : undefined;
  }
  return `/product-category/${segments.join("/")}`;
}

export function CategoryArchiveClient({
  currentCategory,
  breadcrumbTrail,
  categories,
  products,
}: CategoryArchiveClientProps) {
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [wishlistIds, setWishlistIds] = useState<Set<number>>(new Set());

  const byId = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories]
  );

  // Build parent -> children map
  const childrenMap = useMemo(() => {
    const map = new Map<number, WCCategoryNode[]>();
    for (const cat of categories) {
      const list = map.get(cat.parent) || [];
      list.push(cat);
      map.set(cat.parent, list);
    }
    return map;
  }, [categories]);

  // Expand ancestors of currentCategory by default
  const defaultExpanded = useMemo(() => {
    const set = new Set<number>();
    for (const crumb of breadcrumbTrail) {
      set.add(crumb.id);
    }
    set.add(currentCategory.id);
    return set;
  }, [breadcrumbTrail, currentCategory.id]);

  const [expandedIds, setExpandedIds] = useState<Set<number>>(defaultExpanded);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [draftRange, setDraftRange] = useState<[number, number] | null>(null);
  const [appliedRange, setAppliedRange] = useState<[number, number] | null>(
    null
  );

  const currency = useMemo(() => getCurrencySymbol(products), [products]);

  const { minBound, maxBound, productPriceMap } = useMemo(() => {
    const map = new Map<number, { min: number; max: number } | null>();
    let highest = 0;
    for (const p of products) {
      const bounds = getProductPriceBounds(p);
      map.set(p.id, bounds);
      if (bounds && bounds.max > highest) {
        highest = bounds.max;
      }
    }
    return {
      minBound: 0,
      maxBound: Math.max(2160, Math.ceil(highest)),
      productPriceMap: map,
    };
  }, [products]);

  const draftMin = draftRange
    ? Math.max(minBound, Math.min(draftRange[0], maxBound))
    : minBound;
  const draftMax = draftRange
    ? Math.min(maxBound, Math.max(draftRange[1], minBound))
    : maxBound;

  const isFilterActive =
    appliedRange !== null &&
    (appliedRange[0] > minBound || appliedRange[1] < maxBound);

  const minPercent =
    maxBound > minBound
      ? ((draftMin - minBound) / (maxBound - minBound)) * 100
      : 0;
  const maxPercent =
    maxBound > minBound
      ? ((draftMax - minBound) / (maxBound - minBound)) * 100
      : 100;

  const handleResetPriceFilter = () => {
    setDraftRange(null);
    setAppliedRange(null);
  };

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleWishlist = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const sortedProducts = useMemo(() => {
    const filtered = appliedRange
      ? products.filter((p) => {
          const bounds = productPriceMap.get(p.id);
          if (!bounds) return appliedRange[0] <= minBound;
          return bounds.max >= appliedRange[0] && bounds.min <= appliedRange[1];
        })
      : products;

    const list = [...filtered];
    if (sortBy === "price-asc") {
      return list.sort(
        (a, b) =>
          (Number.parseFloat(a.price) || 0) - (Number.parseFloat(b.price) || 0)
      );
    }
    if (sortBy === "price-desc") {
      return list.sort(
        (a, b) =>
          (Number.parseFloat(b.price) || 0) - (Number.parseFloat(a.price) || 0)
      );
    }
    if (sortBy === "rating") {
      return list.sort(
        (a, b) =>
          (Number.parseFloat(b.average_rating) || 0) -
          (Number.parseFloat(a.average_rating) || 0)
      );
    }
    if (sortBy === "latest") {
      return list.sort((a, b) => b.id - a.id);
    }
    return list;
  }, [products, sortBy, appliedRange, productPriceMap, minBound]);

  const topCategories = childrenMap.get(0) || [];

  const renderCategoryBranch = (cat: WCCategoryNode, depth = 0) => {
    const children = childrenMap.get(cat.id) || [];
    const hasChildren = children.length > 0;
    const isExpanded = expandedIds.has(cat.id);
    const isActive = cat.id === currentCategory.id;
    const href = buildCategoryHref(cat, byId);

    return (
      <li key={cat.id} className="space-y-1">
        <div
          className="flex items-center justify-between gap-2 py-1"
          style={{ paddingLeft: `${depth * 14}px` }}
        >
          <Link
            href={href}
            className={`text-xs sm:text-sm transition-colors ${
              isActive
                ? "font-bold text-[#4A413C]"
                : "text-[#4A413C]/75 hover:text-[#714236]"
            }`}
          >
            {cat.name}
          </Link>
          {hasChildren && (
            <button
              type="button"
              onClick={() => toggleExpand(cat.id)}
              aria-label={`Toggle ${cat.name} subcategories`}
              className="p-0.5 text-[#4A413C]/60 hover:text-[#714236] cursor-pointer"
            >
              {isExpanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          )}
        </div>
        {hasChildren && isExpanded && (
          <ul className="space-y-0.5">
            {children.map((child) => renderCategoryBranch(child, depth + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <div className="w-full bg-white text-[#4A413C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Top Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#4A413C]/65"
        >
          <Link href="/" className="hover:text-[#714236] transition-colors">
            Home
          </Link>
          <span>&gt;</span>
          <Link
            href="/diaries"
            className="hover:text-[#714236] transition-colors"
          >
            Shop
          </Link>
          {breadcrumbTrail.map((crumb) => (
            <React.Fragment key={crumb.id}>
              <span>&gt;</span>
              <Link
                href={buildCategoryHref(crumb, byId)}
                className={`hover:text-[#714236] transition-colors ${
                  crumb.id === currentCategory.id
                    ? "font-bold text-[#4A413C]"
                    : ""
                }`}
              >
                {crumb.name}
              </Link>
            </React.Fragment>
          ))}
        </nav>

        {/* Sidebar + Products Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sidebar: Categories */}
          <aside className="lg:col-span-3 rounded-lg border border-[#CCB499]/70 bg-white p-5">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#4A413C] pb-3 mb-3 border-b border-[#CCB499]/60">
              Categories
            </h2>
            <ul className="space-y-1">
              {topCategories.map((cat) => renderCategoryBranch(cat, 0))}
            </ul>

            <div className="mt-6 border-t border-[#e5e5e5] pt-5">
              <button
                type="button"
                onClick={() => setIsPriceOpen((prev) => !prev)}
                aria-expanded={isPriceOpen}
                className="flex w-full items-center justify-between text-left cursor-pointer"
              >
                <span className="text-[15px] font-bold text-[#222222]">
                  Price
                </span>
                {isPriceOpen ? (
                  <Minus className="h-4 w-4 text-[#222222]" />
                ) : (
                  <Plus className="h-4 w-4 text-[#222222]" />
                )}
              </button>

              {isPriceOpen && (
                <div className="mt-5 space-y-5">
                  {/* Dual-thumb Price Slider */}
                  <div className="relative flex h-5 items-center">
                    <div className="h-[3px] w-full rounded-full bg-[#e2e5ea]" />
                    <div
                      className="absolute h-[3px] rounded-full bg-[#239bd8]"
                      style={{
                        left: `${minPercent}%`,
                        width: `${Math.max(0, maxPercent - minPercent)}%`,
                      }}
                    />
                    <input
                      type="range"
                      min={minBound}
                      max={maxBound}
                      step={1}
                      value={draftMin}
                      aria-label="Minimum price"
                      onChange={(e) => {
                        const nextMin = Math.min(
                          Number(e.target.value),
                          draftMax
                        );
                        setDraftRange([nextMin, draftMax]);
                      }}
                      className={`pup-range-input absolute inset-0 h-5 w-full ${
                        draftMin > maxBound - (maxBound - minBound) * 0.1
                          ? "z-20"
                          : "z-10"
                      }`}
                    />
                    <input
                      type="range"
                      min={minBound}
                      max={maxBound}
                      step={1}
                      value={draftMax}
                      aria-label="Maximum price"
                      onChange={(e) => {
                        const nextMax = Math.max(
                          Number(e.target.value),
                          draftMin
                        );
                        setDraftRange([draftMin, nextMax]);
                      }}
                      className="pup-range-input absolute inset-0 z-10 h-5 w-full"
                    />
                  </div>

                  {/* Price readout + Filter button */}
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs sm:text-sm text-[#666666]">
                      Price:{" "}
                      <span className="font-medium text-[#222222]">
                        {currency}
                        {draftMin.toLocaleString("en-IN")} &mdash; {currency}
                        {draftMax.toLocaleString("en-IN")}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => setAppliedRange([draftMin, draftMax])}
                      className="shrink-0 bg-[#f2f2f2] px-6 py-2.5 text-xs font-bold text-[#222222] hover:bg-[#e5e5e5] transition-colors cursor-pointer"
                    >
                      Filter
                    </button>
                  </div>

                  {isFilterActive && (
                    <button
                      type="button"
                      onClick={handleResetPriceFilter}
                      className="text-[11px] font-semibold text-[#714236] underline hover:text-[#4A413C] cursor-pointer"
                    >
                      Reset price filter
                    </button>
                  )}
                </div>
              )}
            </div>
          </aside>

          {/* Right: Toolbar + Product Grid/List */}
          <div className="lg:col-span-9 space-y-6">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CCB499]/50 pb-4">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                <label
                  htmlFor="category-sort"
                  className="text-[#4A413C]/75 font-medium"
                >
                  Sort by:
                </label>
                <select
                  id="category-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-md border border-[#CCB499] bg-white px-3 py-1.5 text-xs sm:text-sm text-[#4A413C] focus:border-[#191e38] focus:outline-none"
                >
                  <option value="default">Default sorting</option>
                  <option value="latest">Sort by latest</option>
                  <option value="rating">Sort by average rating</option>
                  <option value="price-asc">Sort by price: low to high</option>
                  <option value="price-desc">Sort by price: high to low</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  className={`p-2 rounded border transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "border-[#714236] bg-white text-[#714236]"
                      : "border-[#CCB499]/70 bg-white text-[#4A413C]/70 hover:text-[#4A413C]"
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                  className={`p-2 rounded border transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "border-[#714236] bg-white text-[#714236]"
                      : "border-[#CCB499]/70 bg-white text-[#4A413C]/70 hover:text-[#4A413C]"
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Products */}
            {sortedProducts.length === 0 ? (
              <div className="rounded-lg border border-[#CCB499]/70 bg-white p-10 text-center text-sm text-[#4A413C]/75 space-y-3">
                <p>
                  {isFilterActive
                    ? "No products match the selected price range."
                    : `No products found in ${currentCategory.name}.`}
                </p>
                {isFilterActive && (
                  <button
                    type="button"
                    onClick={handleResetPriceFilter}
                    className="inline-block rounded-[2px] bg-[#f2f2f2] px-4 py-2 text-xs font-bold text-[#4A413C] hover:bg-[#e5e5e5] transition-colors cursor-pointer"
                  >
                    Reset price filter
                  </button>
                )}
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    : "flex flex-col gap-4"
                }
              >
                {sortedProducts.map((product) => {
                  const imageSrc =
                    product.images?.[0]?.src || PLACEHOLDER_IMAGE;
                  const imageAlt = product.images?.[0]?.alt || product.name;
                  const categoryLabel = product.categories
                    ?.map((c) => c.name.toUpperCase())
                    .join(", ");
                  const priceInfo = parsePriceDisplay(product.price_html || "");
                  const isWishlisted = wishlistIds.has(product.id);

                  return (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      className={`group overflow-hidden rounded-lg border border-[#CCB499] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#714236] ${
                        viewMode === "list"
                          ? "flex flex-col sm:flex-row items-center gap-6 p-4"
                          : "flex flex-col justify-between"
                      }`}
                    >
                      <div
                        className={`relative flex items-center justify-center bg-white ${
                          viewMode === "list"
                            ? "h-44 w-full sm:w-48 shrink-0 p-3"
                            : "h-60 w-full p-5"
                        }`}
                      >
                        <img
                          src={imageSrc}
                          alt={imageAlt}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div
                        className={`flex flex-1 flex-col justify-between gap-2 ${
                          viewMode === "list"
                            ? "w-full"
                            : "border-t border-[#CCB499]/50 bg-white p-4"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#4A413C]/60 line-clamp-1">
                            {categoryLabel}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => toggleWishlist(e, product.id)}
                            aria-label="Add to wishlist"
                            className="shrink-0 text-[#4A413C]/60 hover:text-[#714236] cursor-pointer"
                          >
                            <Heart
                              className={`h-4 w-4 ${
                                isWishlisted
                                  ? "fill-[#714236] text-[#714236]"
                                  : ""
                              }`}
                            />
                          </button>
                        </div>

                        <h3 className="text-sm sm:text-base font-bold text-[#4A413C] group-hover:text-[#714236] transition-colors line-clamp-2">
                          {product.name}
                        </h3>

                        {(priceInfo.mainText || priceInfo.delText) && (
                          <div className="flex flex-wrap items-baseline gap-2 text-sm font-extrabold text-[#714236]">
                            {priceInfo.delText && (
                              <del className="text-xs font-normal text-[#4A413C]/50 line-through">
                                {priceInfo.delText}
                              </del>
                            )}
                            {priceInfo.mainText && (
                              <span>{priceInfo.mainText}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategoryArchiveClient;
