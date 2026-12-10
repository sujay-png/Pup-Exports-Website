"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  Mail,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from "lucide-react";
import type {
  WCProduct,
  WCProductVariation,
  WCCustomTab,
  WCPriceTier,
} from "@/lib/wordpress/types";
import { addToWishlist } from "@/lib/whishlist";
import { addToCart, buildVariantKey } from "@/lib/cart";
import { useRouter } from "next/navigation";

interface ProductDetailsProps {
  product: WCProduct;
  variations?: WCProductVariation[];
  customTabs?: WCCustomTab[];
  priceTiers?: WCPriceTier[];
  relatedProducts?: WCProduct[];
}

const PLACEHOLDER_IMAGE = "/images/about/woocommerce-placeholder.png";

function getCurrencySymbol(priceHtml?: string): string {
  if (!priceHtml) return "₹";
  if (priceHtml.includes("&#8377;") || priceHtml.includes("₹")) return "₹";
  if (priceHtml.includes("&pound;") || priceHtml.includes("£")) return "£";
  if (priceHtml.includes("&euro;") || priceHtml.includes("€")) return "€";
  if (priceHtml.includes("$")) return "$";
  return "₹";
}

const COLOR_SWATCH_MAP: Record<string, string> = {
  black: "#1a1a1a",
  blue: "#284b8c",
  "dark blue": "#1c2d4f",
  navy: "#191e38",
  burgundy: "#54222c",
  green: "#144532",
  purple: "#4e335c",
  red: "#9e2a2f",
  grey: "#6e7175",
  gray: "#6e7175",
  yellow: "#e5c034",
  orange: "#d96b27",
  pink: "#e6a3b5",
  brown: "#5c3a28",
  tan: "#b68b5e",
  cream: "#f3eadb",
  white: "#f8f8f8",
};

const HIDDEN_ATTRIBUTE_NAMES = new Set([
  "page layout",
  "paper colour",
  "paper color",
  "categories",
]);

function getColorHex(name: string): string | null {
  const key = name.trim().toLowerCase();
  if (COLOR_SWATCH_MAP[key]) return COLOR_SWATCH_MAP[key];
  for (const [k, hex] of Object.entries(COLOR_SWATCH_MAP)) {
    if (key.includes(k)) return hex;
  }
  return null;
}

function getCategoryHref(slug?: string): string {
  if (!slug) return "/diaries";
  const lower = slug.toLowerCase();
  if (lower.includes("notebook")) return "/notebooks";
  if (lower.includes("gift")) return "/gifts";
  return "/diaries";
}

export function ProductDetails({
  product,
  variations = [],
  customTabs = [],
  priceTiers = [],
  relatedProducts = [],
}: ProductDetailsProps) {
  const router = useRouter();
  const visibleAttributes = useMemo(
    () =>
      (product.attributes || []).filter(
        (attr) =>
          !HIDDEN_ATTRIBUTE_NAMES.has(attr.name.trim().toLowerCase())
      ),
    [product.attributes]
  );

  const initialOptions = useMemo(() => {
    const map: Record<string, string> = {};
    for (const attr of visibleAttributes) {
      if (attr.options?.length > 0) {
        map[attr.name] = attr.options[0];
      }
    }
    return map;
  }, [visibleAttributes]);

  const minOrderQuantity = 1;

  const [selectedOptions, setSelectedOptions] =
    useState<Record<string, string>>(initialOptions);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState<number>(minOrderQuantity);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToBasket, setAddedToBasket] = useState(false);
  const [activeTab, setActiveTab] = useState<string>(
    product.description ? "description" : "additional"
  );

  // Match active variation if the product has variations
  const matchedVariation = useMemo(() => {
    if (variations.length === 0) return null;
    return (
      variations.find((v) =>
        v.attributes.every((va) => {
          const chosen = selectedOptions[va.name];
          return !chosen || chosen.toLowerCase() === va.option.toLowerCase();
        })
      ) || null
    );
  }, [variations, selectedOptions]);

  // Build gallery from product images + variation image if unique
  const galleryImages = useMemo(() => {
    const base =
      product.images && product.images.length > 0
        ? product.images
        : [{ id: 0, src: PLACEHOLDER_IMAGE, name: product.name, alt: product.name }];

    if (
      matchedVariation?.image?.src &&
      !base.some((img) => img.src === matchedVariation.image?.src)
    ) {
      return [matchedVariation.image, ...base];
    }
    return base;
  }, [product.images, product.name, matchedVariation]);

  const activeImage =
    (matchedVariation?.image?.src && selectedImageIndex === 0
      ? matchedVariation.image
      : galleryImages[selectedImageIndex]) || galleryImages[0];

  const displaySku = matchedVariation?.sku || product.sku;
  const stockStatus = matchedVariation?.stock_status || product.stock_status;
  const primaryCategory = product.categories?.[0];
  const categoryHref = getCategoryHref(primaryCategory?.slug);
  const currency = getCurrencySymbol(product.price_html);

  const basePrice = Number.parseFloat(
    matchedVariation?.price || product.price || "0"
  );
  const regularPrice = Number.parseFloat(
    matchedVariation?.regular_price || product.regular_price || "0"
  );

  const activeTier = useMemo(() => {
    if (priceTiers.length === 0) return null;
    return (
      priceTiers.find(
        (t) =>
          quantity >= t.minQty && (t.maxQty === null || quantity <= t.maxQty)
      ) || null
    );
  }, [priceTiers, quantity]);

  const unitRate = activeTier ? activeTier.price : basePrice;
  const estimatedTotal = unitRate > 0 ? unitRate * quantity : 0;
  const productUrl = `https://pupexports.com/product/${product.slug}/`;

  function stripPriceHtml(priceHtml: string): string {
    return (priceHtml || "")
      .replace(/<span[^>]*class=["'][^"']*screen-reader-text[^"']*["'][^>]*>[\s\S]*?<\/span>/gi, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&#8377;/g, "₹")
      .replace(/&pound;/g, "£")
      .replace(/&euro;/g, "€")
      .replace(/&ndash;/g, "–")
      .replace(/\s+/g, " ")
      .trim();
  }

  function extractSalePriceParts(priceHtml: string): {
    delText: string | null;
    insText: string | null;
  } {
    const cleaned = (priceHtml || "").replace(
      /<span[^>]*class=["'][^"']*screen-reader-text[^"']*["'][^>]*>[\s\S]*?<\/span>/gi,
      ""
    );
    const delMatch = cleaned.match(/<del[^>]*>([\s\S]*?)<\/del>/i);
    const insMatch = cleaned.match(/<ins[^>]*>([\s\S]*?)<\/ins>/i);
    return {
      delText: delMatch ? stripPriceHtml(delMatch[1]) : null,
      insText: insMatch ? stripPriceHtml(insMatch[1]) : null,
    };
  }

  const priceHtmlParts = extractSalePriceParts(product.price_html);
  const strikedPriceText =
    regularPrice > unitRate && unitRate > 0
      ? `${currency}${regularPrice.toFixed(2)}`
      : priceHtmlParts.delText;

  const currentPriceText = activeTier
    ? `${currency}${activeTier.price.toFixed(2)}`
    : matchedVariation && unitRate > 0
      ? `${currency}${unitRate.toFixed(2)}`
      : priceHtmlParts.insText
        ? priceHtmlParts.insText
        : product.type === "variable" && product.price_html
          ? stripPriceHtml(product.price_html)
          : unitRate > 0
            ? `${currency}${unitRate.toFixed(2)}`
            : stripPriceHtml(product.price_html);

  return (
    <div className="w-full bg-white text-[#4A413C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#4A413C]/70"
        >
          <Link href="/" className="hover:text-[#714236] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href={categoryHref}
            className="hover:text-[#714236] transition-colors"
          >
            {primaryCategory?.name || "Products"}
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#4A413C] line-clamp-1">
            {product.name}
          </span>
        </nav>

        {/* Main Product Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Product Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative flex h-80 sm:h-[440px] w-full items-center justify-center overflow-hidden rounded-lg border border-[#CCB499] bg-white p-6 shadow-xs">
              <img
                src={activeImage?.src || PLACEHOLDER_IMAGE}
                alt={activeImage?.alt || product.name}
                className="h-full w-full object-contain"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {galleryImages.map((img, idx) => {
                  const isSelected = idx === selectedImageIndex;
                  return (
                    <button
                      key={`${img.id}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`flex h-20 items-center justify-center overflow-hidden rounded-md border bg-white p-2 transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#714236] ring-1 ring-[#714236]"
                          : "border-[#CCB499] hover:border-[#714236]/70"
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt || product.name}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Product Info & Attributes */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
                {product.name}
              </h1>

              {/* Star Rating */}
              <div className="flex items-center gap-1" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((star) => {
                  const rating = Number.parseFloat(
                    product.average_rating || "0"
                  );
                  const filled = rating > 0 ? star <= Math.round(rating) : false;
                  return (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${
                        filled
                          ? "fill-[#f59e0b] text-[#f59e0b]"
                          : "fill-[#4A413C]/20 text-[#4A413C]/20"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Price / Range / Active Tier Rate */}
            {(currentPriceText || strikedPriceText) && (
              <div className="flex flex-wrap items-baseline gap-3 border-t border-[#CCB499]/40 pt-4">
                {strikedPriceText && (
                  <del className="text-base sm:text-lg text-[#4A413C]/50 line-through">
                    {strikedPriceText}
                  </del>
                )}
                {currentPriceText && (
                  <span className="text-xl sm:text-2xl font-extrabold text-[#191e38]">
                    {currentPriceText}
                  </span>
                )}
                {activeTier && (
                  <span className="text-xs text-[#4A413C]/70">per unit</span>
                )}
                {estimatedTotal > 0 && (
                  <span className="ml-auto rounded-md bg-[#FAF6F1] border border-[#CCB499]/70 px-3 py-1 text-xs font-semibold text-[#4A413C]">
                    Est. Total ({quantity}):{" "}
                    <strong className="text-[#714236]">
                      {currency}
                      {estimatedTotal.toFixed(2)}
                    </strong>
                  </span>
                )}
              </div>
            )}

            {/* Short Description */}
            {product.short_description && (
              <div
                className="prose prose-sm max-w-none text-[#4A413C]/85 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1"
                dangerouslySetInnerHTML={{ __html: product.short_description }}
              />
            )}

            {/* SKU & Categories */}
            <div className="space-y-1.5 text-xs sm:text-sm text-[#4A413C]/85">
              {displaySku && (
                <div>
                  <strong className="text-[#4A413C]">SKU:</strong>{" "}
                  <span>{displaySku}</span>
                </div>
              )}
              {product.categories?.length > 0 && (
                <div>
                  <strong className="text-[#4A413C]">Categories:</strong>{" "}
                  <span>
                    {product.categories.map((c) => c.name).join(", ")}
                  </span>
                </div>
              )}
            </div>

            {/* Attribute Selectors (Swatches for Colour, Buttons for Size/Layout) */}
            {visibleAttributes.length > 0 && (
              <div className="space-y-3.5 pt-1">
                {visibleAttributes.map((attr) => {
                  const isColourAttr = attr.name.toLowerCase().includes("colour") ||
                    attr.name.toLowerCase().includes("color");
                  return (
                    <div
                      key={`${attr.id}-${attr.name}`}
                      className="flex flex-wrap items-center gap-3"
                    >
                      <span className="min-w-[140px] text-xs font-extrabold uppercase tracking-wider text-[#4A413C]">
                        {attr.name}:
                      </span>
                      {attr.options?.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2">
                          {attr.options.map((opt) => {
                            const isActive = selectedOptions[attr.name] === opt;
                            const swatchHex = isColourAttr
                              ? getColorHex(opt)
                              : null;

                            if (swatchHex) {
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  title={opt}
                                  aria-label={`${attr.name}: ${opt}`}
                                  onClick={() => {
                                    setSelectedOptions((prev) => ({
                                      ...prev,
                                      [attr.name]: opt,
                                    }));
                                    setSelectedImageIndex(0);
                                  }}
                                  className={`h-7 w-7 rounded-[2px] border transition-all cursor-pointer ${
                                    isActive
                                      ? "ring-2 ring-[#191e38] ring-offset-2 border-[#191e38]"
                                      : "border-[#CCB499] hover:scale-105"
                                  }`}
                                  style={{ backgroundColor: swatchHex }}
                                />
                              );
                            }

                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setSelectedOptions((prev) => ({
                                    ...prev,
                                    [attr.name]: opt,
                                  }));
                                  setSelectedImageIndex(0);
                                }}
                                className={`rounded-[2px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                  isActive
                                    ? "border-[#191e38] bg-[#191e38] text-white"
                                    : "border-[#CCB499] bg-white text-[#4A413C] hover:border-[#714236]"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Quantity Stepper + Add to Basket */}
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-md border border-[#CCB499] bg-white">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= minOrderQuantity}
                    onClick={() =>
                      setQuantity((q) => Math.max(minOrderQuantity, q - 1))
                    }
                    className="flex h-11 w-10 items-center justify-center text-[#4A413C] hover:bg-[#FAF6F1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <input
                    type="number"
                    min={minOrderQuantity}
                    value={quantity}
                    onChange={(e) => {
                      const val = Number.parseInt(e.target.value, 10);
                      setQuantity(Number.isNaN(val) ? minOrderQuantity : val);
                    }}
                    onBlur={() =>
                      setQuantity((q) => Math.max(minOrderQuantity, q))
                    }
                    aria-label="Product quantity"
                    className="h-11 w-14 border-x border-[#CCB499]/60 text-center text-sm font-bold text-[#4A413C] focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      setQuantity((q) => Math.max(minOrderQuantity, q + 1))
                    }
                    className="flex h-11 w-10 items-center justify-center text-[#4A413C] hover:bg-[#FAF6F1] transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const finalQty = Math.max(minOrderQuantity, quantity);
                    setQuantity(finalQty);
                    addToCart({
                      id: product.id,
                      variantKey: buildVariantKey(product.id, selectedOptions),
                      slug: product.slug,
                      name: product.name,
                      image: activeImage?.src || PLACEHOLDER_IMAGE,
                      quantity: finalQty,
                      unitRate,
                      currency,
                      selectedOptions,
                    });
                    setAddedToBasket(true);
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-[#191e38] px-6 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-[#111528] transition-colors shadow-xs cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Basket
                </button>

                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}&qty=${Math.max(minOrderQuantity, quantity)}${unitRate > 0 ? `&rate=${unitRate.toFixed(2)}` : ""}`}
                  className="inline-flex h-11 items-center rounded-md border border-[#CCB499] bg-[#FAF6F1] px-5 text-xs sm:text-sm font-semibold text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors"
                >
                  Request Trade Quote
                </Link>
              </div>
              <p className="text-[11px] font-medium text-[#714236]">
                Minimum order quantity: {minOrderQuantity} unit
              </p>
            </div>

            {addedToBasket && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#714236]/40 bg-[#FAF6F1] px-4 py-2.5 text-xs text-[#4A413C]">
                <span>
                  Added <strong>{quantity}</strong> &times;{" "}
                  <strong>{product.name}</strong> ({currency}
                  {unitRate.toFixed(2)}/unit).
                </span>
                <Link
                  href="/cart"
                  className="font-bold text-[#714236] underline hover:text-[#4A413C]"
                >
                  View Basket &rarr;
                </Link>
              </div>
            )}

            {/* Tiered Quantity Pricing Table (B2BKing) */}
            {priceTiers.length > 0 && (
              <div className="overflow-hidden rounded-lg border border-[#CCB499]/80 bg-white">
                <div className="grid grid-cols-2 border-b border-[#CCB499]/60 bg-[#FAF6F1] px-4 py-3 text-xs sm:text-sm font-bold text-[#4A413C]">
                  <span>Product Quantity</span>
                  <span>Price per Unit</span>
                </div>
                <div className="divide-y divide-[#CCB499]/40">
                  {priceTiers.map((tier) => {
                    const isActive = activeTier?.minQty === tier.minQty;
                    return (
                      <button
                        key={tier.minQty}
                        type="button"
                        onClick={() => setQuantity(tier.minQty)}
                        className={`grid w-full grid-cols-2 px-4 py-3 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#239bd8] font-bold text-white"
                            : "bg-white text-[#4A413C]/85 hover:bg-[#FAF6F1]"
                        }`}
                      >
                        <span>{tier.label}</span>
                        <span>
                          {currency}
                          {tier.price.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Share Icons + Add to Wishlist */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#CCB499]/50 pt-4">
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CCB499] text-xs font-bold text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors"
                >
                  f
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(productUrl)}&text=${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CCB499] text-xs font-bold text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors"
                >
                  X
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(productUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CCB499] text-xs font-bold text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors"
                >
                  in
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(product.name)}&body=${encodeURIComponent(productUrl)}`}
                  aria-label="Share via Email"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CCB499] text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                </a>
              </div>

              <button
                type="button"
             onClick={() => {
  addToWishlist({
    id: product.id,
    slug: product.slug,
    name: product.name,
    image: activeImage?.src || PLACEHOLDER_IMAGE,
    price: unitRate > 0 ? `${currency}${unitRate.toFixed(2)}` : stripPriceHtml(product.price_html),
    stockStatus,
  });
  router.push("/wishlist");
}}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4A413C] hover:text-[#714236] transition-colors cursor-pointer"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isWishlisted ? "fill-[#714236] text-[#714236]" : ""
                  }`}
                />
                {isWishlisted ? "Added to Wishlist" : "Add to Wishlist"}
              </button>
            </div>

            {/* Back to Collection */}
            <div className="pt-1">
              <Link
                href={categoryHref}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#714236] hover:text-[#4A413C] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to {primaryCategory?.name || "Collection"}
              </Link>
            </div>
          </div>
        </div>

        {/* Description, Additional Information & Custom WordPress Tabs */}
        {(product.description ||
          product.attributes?.length > 0 ||
          customTabs.length > 0) && (
          <div className="rounded-lg border border-[#CCB499] bg-white overflow-hidden">
            <div className="flex flex-wrap border-b border-[#CCB499]/60 bg-[#FAF6F1]">
              {product.description && (
                <button
                  type="button"
                  onClick={() => setActiveTab("description")}
                  className={`px-6 py-3.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    activeTab === "description"
                      ? "border-b-2 border-[#714236] bg-white text-[#714236]"
                      : "text-[#4A413C]/75 hover:text-[#4A413C]"
                  }`}
                >
                  Description
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveTab("additional")}
                className={`px-6 py-3.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  activeTab === "additional"
                    ? "border-b-2 border-[#714236] bg-white text-[#714236]"
                    : "text-[#4A413C]/75 hover:text-[#4A413C]"
                }`}
              >
                Additional information
              </button>
              {customTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? "border-b-2 border-[#714236] bg-white text-[#714236]"
                      : "text-[#4A413C]/75 hover:text-[#4A413C]"
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            <div className="p-6 sm:p-8">
              {activeTab === "description" && product.description ? (
                <div
                  className="prose prose-sm sm:prose-base max-w-none text-[#4A413C]/90 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              ) : activeTab === "additional" ? (
                <div className="divide-y divide-[#CCB499]/40">
                  {displaySku && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 py-3 text-xs sm:text-sm">
                      <span className="font-bold text-[#4A413C]">SKU</span>
                      <span className="sm:col-span-2 text-[#4A413C]/85">
                        {displaySku}
                      </span>
                    </div>
                  )}
                  {product.categories?.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 py-3 text-xs sm:text-sm">
                      <span className="font-bold text-[#4A413C]">
                        Categories
                      </span>
                      <span className="sm:col-span-2 text-[#4A413C]/85">
                        {product.categories.map((c) => c.name).join(", ")}
                      </span>
                    </div>
                  )}
                  {product.tags?.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 py-3 text-xs sm:text-sm">
                      <span className="font-bold text-[#4A413C]">Tags</span>
                      <span className="sm:col-span-2 text-[#4A413C]/85">
                        {product.tags.map((t) => t.name).join(", ")}
                      </span>
                    </div>
                  )}
                  {product.attributes?.map((attr) => (
                    <div
                      key={`${attr.id}-${attr.name}`}
                      className="grid grid-cols-1 sm:grid-cols-3 py-3 text-xs sm:text-sm"
                    >
                      <span className="font-bold text-[#4A413C]">
                        {attr.name}
                      </span>
                      <span className="sm:col-span-2 text-[#4A413C]/85">
                        {attr.options?.join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                (() => {
                  const tab = customTabs.find((t) => t.id === activeTab);
                  return tab ? (
                    <div
                      className="prose prose-sm sm:prose-base max-w-none text-[#4A413C]/90 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1"
                      dangerouslySetInnerHTML={{ __html: tab.content }}
                    />
                  ) : null;
                })()
              )}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6 pt-4 border-t border-[#CCB499]/60">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#4A413C]">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/product/${rel.slug}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#CCB499] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#714236]"
                >
                  <div className="relative flex h-48 w-full items-center justify-center bg-white p-4">
                    <img
                      src={rel.images?.[0]?.src || PLACEHOLDER_IMAGE}
                      alt={rel.images?.[0]?.alt || rel.name}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="border-t border-[#CCB499]/60 bg-[#FAF6F1] px-4 py-3 text-center">
                    <span className="text-sm font-semibold text-[#4A413C] group-hover:text-[#714236] transition-colors line-clamp-1">
                      {rel.name}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
