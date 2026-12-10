import React from "react";
import Link from "next/link";
import { getAllProductsByCategorySlug } from "@/lib/wordpress/products";
import { giftCollectionsData } from "@/data/home";
import { GiftSlider, type GiftSlideItem } from "./GiftSlider";

export async function Giftcollection() {
  const products = await getAllProductsByCategorySlug("gifts");

  const slideItems: GiftSlideItem[] = products.map((product) => ({
    id: product.id,
    slug: product.slug,
    title: product.name,
    imageSrc:
      product.images?.[0]?.src || "/images/about/woocommerce-placeholder.png",
    imageAlt: product.images?.[0]?.alt || product.name,
  }));

  return (
    <section className="relative w-full bg-[#FAF6F1] py-14 sm:py-20 border-t border-[#CCB499]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Row: Minimal Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
              {giftCollectionsData.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A413C]/85 leading-relaxed">
              {giftCollectionsData.description}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-md border border-[#CCB499] bg-white shadow-xs">
              <img
                src={giftCollectionsData.bannerImage}
                alt={giftCollectionsData.title}
                className="w-full h-56 sm:h-64 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Live WordPress Gift Products Sliding Carousel (Bare Chevron Arrows) */}
        <GiftSlider items={slideItems} />

        {/* Bottom Minimal CTA */}
        <div className="flex justify-center pt-2">
          <Link
            href={giftCollectionsData.ctaHref}
            className="rounded-lg bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
          >
            {giftCollectionsData.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Giftcollection;
