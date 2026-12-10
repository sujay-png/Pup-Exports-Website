import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { productBrandingHeroData } from "@/data/product-branding";

export function ProductBrandingHero() {
  const {
    title,
    description,
    primaryCtaLabel,
    primaryCtaHref,
    heroImage,
    heroImageAlt,
  } = productBrandingHeroData;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Product Branding" },
  ];

  return (
    <section className="w-full bg-[#FAF6F1]">
      {/* Top Centered Breadcrumb Bar */}
      <div className="w-full bg-white border-b border-[#CCB499]/50 py-3 px-4">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#4A413C]/70"
        >
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={crumb.label}>
                {idx > 0 && (
                  <ChevronRight className="w-3 h-3 text-[#CCB499] shrink-0" />
                )}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#714236] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#4A413C] font-bold">{crumb.label}</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Full-Width Hero Banner with Light Transparent Frosted Card */}
      <div className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] overflow-hidden border-b border-[#CCB499]/60">
        {/* Background Hero Image */}
        <img
          src={heroImage}
          alt={heroImageAlt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle Overlay for Balanced Contrast */}
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />

        {/* Foreground Light Transparent Frosted Content Card */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16 flex items-center min-h-[380px] sm:min-h-[440px] lg:min-h-[480px]">
          <div className="w-full max-w-xl rounded-[2px] bg-white/75 backdrop-blur-md border border-white/70 p-7 sm:p-10 shadow-lg space-y-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#714236]">
              {title}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-[#4A413C] leading-relaxed">
              {description}
            </p>
            <div className="pt-1">
              <Link
                href={primaryCtaHref}
                className="inline-block rounded-lg bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
              >
                {primaryCtaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductBrandingHero;
