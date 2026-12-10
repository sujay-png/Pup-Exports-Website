import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notebookRangesData } from "@/data/notebooks";
import { getChildCategoriesByParentSlug } from "@/lib/wordpress/products";

export async function NotebookRangesSection() {
  const wpCategories = await getChildCategoriesByParentSlug("notebook");
  const wpBySlug = new Map(
    wpCategories.map((cat) => [cat.slug.toLowerCase(), cat])
  );

  return (
    <section className="w-full bg-white py-14 sm:py-20 border-b border-[#CCB499]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {notebookRangesData.map((range, idx) => {
          const isImageRight = idx % 2 === 1;
          const wpCategory = wpBySlug.get(range.categorySlug.toLowerCase());
          const href = wpCategory
            ? `/product-category/notebook/${wpCategory.slug}`
            : range.ctaHref;

          return (
            <div
              key={range.id}
              className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-xl border border-[#CCB499] bg-[#FAF6F1] shadow-sm"
            >
              {/* Visual Panel */}
              <div
                className={`lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] bg-white overflow-hidden ${
                  isImageRight ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <img
                  src={range.image}
                  alt={range.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Editorial Content Panel */}
              <div
                className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5 ${
                  isImageRight ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#714236]">
                    {range.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
                    {range.title}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-[#4A413C]/85 leading-relaxed max-w-2xl">
                  {range.description}
                </p>

                {/* Feature Pills */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {range.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#CCB499]/80 bg-white px-3 py-1 text-[11px] font-semibold text-[#4A413C]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
                  >
                    <span>{range.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default NotebookRangesSection;
