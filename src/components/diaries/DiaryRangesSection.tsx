import React from "react";
import Link from "next/link";
import { diaryRangesData } from "@/data/diaries";
import { getChildCategoriesByParentSlug } from "@/lib/wordpress/products";

export async function DiaryRangesSection() {
  const wpCategories = await getChildCategoriesByParentSlug("diaries");
  const wpBySlug = new Map(
    wpCategories.map((cat) => [cat.slug.toLowerCase(), cat])
  );

  return (
    <>
      {diaryRangesData.map((range, idx) => {
        const isImageLeft = idx % 2 === 1;
        const sectionBg = isImageLeft ? "bg-white" : "bg-[#FAF6F1]";
        const wpCategory = wpBySlug.get(range.categorySlug.toLowerCase());
        const href = wpCategory
          ? `/product-category/diaries/${wpCategory.slug}`
          : range.ctaHref;

        return (
          <section
            key={range.id}
            className={`w-full ${sectionBg} py-14 sm:py-20 border-b border-[#CCB499]/60`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Text Column */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isImageLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
                    {range.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#4A413C]/85 leading-relaxed max-w-xl">
                    {range.description}
                  </p>

                  <div className="pt-1">
                    <Link
                      href={href}
                      className="inline-block rounded-lg bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
                    >
                      {range.ctaLabel}
                    </Link>
                  </div>
                </div>

                {/* Image Column */}
                <div
                  className={`lg:col-span-6 ${
                    isImageLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="overflow-hidden rounded-md border border-[#CCB499] bg-white shadow-xs">
                    <img
                      src={range.image}
                      alt={range.imageAlt}
                      className={`w-full h-64 sm:h-72 lg:h-80 ${
                        range.imageFit === "contain"
                          ? "object-contain p-4"
                          : "object-cover"
                      } ${range.imageClassName ?? ""}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}

export default DiaryRangesSection;
