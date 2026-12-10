import React from "react";
import Link from "next/link";
import { getAllProductsByCategorySlug } from "@/lib/wordpress/products";
import { professionalNotebooksData } from "@/data/home";
import { NotebooksSlider, type NotebookSlideItem } from "./NotebooksSlider";

export async function ProfessionalNotebooksSection() {
  const [notebooksPlural, notebooksSingular] = await Promise.all([
    getAllProductsByCategorySlug("notebooks"),
    getAllProductsByCategorySlug("notebook"),
  ]);

  const uniqueProducts = Array.from(
    new Map(
      [...notebooksPlural, ...notebooksSingular].map((p) => [p.id, p]),
    ).values(),
  );

  const slideItems: NotebookSlideItem[] = uniqueProducts.map((product) => ({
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
        {/* Asymmetric Split: Left Content + Right Sliding Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Minimal Editorial Content + Banner Visual */}
          <div className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden rounded-md border border-[#CCB499] bg-white shadow-xs">
              <img
                src={professionalNotebooksData.bannerImage}
                alt={professionalNotebooksData.title}
                className="w-full h-44 sm:h-48 object-cover"
              />
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
                {professionalNotebooksData.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A413C]/85 leading-relaxed">
                {professionalNotebooksData.description}
              </p>
            </div>
          </div>

          {/* Right Column: Live WordPress Sliding Product Cards with Chevron Arrows */}
          <div className="lg:col-span-7">
            <NotebooksSlider items={slideItems} />
          </div>
        </div>

        {/* Bottom Minimal CTA */}
        <div className="flex justify-center pt-2">
          <Link
            href={professionalNotebooksData.ctaHref}
            className="rounded-lg bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
          >
            {professionalNotebooksData.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProfessionalNotebooksSection;
