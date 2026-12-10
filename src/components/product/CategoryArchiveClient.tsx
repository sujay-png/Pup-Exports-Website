"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Heart, LayoutGrid, List } from "lucide-react";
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
    const list = [...products];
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
  }, [products, sortBy]);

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
          <aside className="lg:col-span-3 rounded-lg border border-[#CCB499]/70 bg-[#FAF6F1] p-5">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#4A413C] pb-3 mb-3 border-b border-[#CCB499]/60">
              Categories
            </h2>
            <ul className="space-y-1">
              {topCategories.map((cat) => renderCategoryBranch(cat, 0))}
            </ul>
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
                  className="rounded-md border border-[#CCB499] bg-white px-3 py-1.5 text-xs sm:text-sm text-[#4A413C] focus:border-[#714236] focus:outline-none"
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
                      ? "border-[#714236] bg-[#FAF6F1] text-[#714236]"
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
                      ? "border-[#714236] bg-[#FAF6F1] text-[#714236]"
                      : "border-[#CCB499]/70 bg-white text-[#4A413C]/70 hover:text-[#4A413C]"
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Products */}
            {sortedProducts.length === 0 ? (
              <div className="rounded-lg border border-[#CCB499]/70 bg-[#FAF6F1] p-10 text-center text-sm text-[#4A413C]/75">
                No products found in {currentCategory.name}.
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
                            : "border-t border-[#CCB499]/50 bg-[#FAF6F1] p-4"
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
                          <div className="flex flex-wrap items-baseline gap-2 text-sm font-extrabold text-[#191e38]">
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
