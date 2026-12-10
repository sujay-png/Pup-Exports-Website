import React from "react";
import Link from "next/link";
import { giftsBannerData } from "@/data/gifts";

export function GiftsBanner() {
  const { breadcrumbs, title, description, heroImage, heroImageAlt } =
    giftsBannerData;

  return (
    <section
      aria-labelledby="gifts-heading"
      className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-[#FAF6F1] border-b border-[#CCB499]/60 sm:min-h-[420px] lg:min-h-[460px]"
    >
      {/* Background Banner Image */}
      <img
        src={heroImage}
        alt={heroImageAlt}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Soft Gradient Overlay (stops before middle/right gifts) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(250,246,241,0.96)_0%,rgba(250,246,241,0.88)_36%,rgba(250,246,241,0)_54%)] pointer-events-none"
      />

      {/* Text Arrangement Matching AboutHeroSection */}
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-xl text-left text-navy-900 lg:translate-x-12">
          <nav aria-label="Breadcrumb" className="mb-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#714236]">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <React.Fragment key={crumb.label}>
                    {idx > 0 && (
                      <span className="px-2" aria-hidden="true">
                        ›
                      </span>
                    )}
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-navy-900 transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span>{crumb.label}</span>
                    )}
                  </React.Fragment>
                );
              })}
            </p>
          </nav>

          <h1
            id="gifts-heading"
            className="text-3xl font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-4xl lg:text-5xl"
          >
            {title}
          </h1>

          <p className="mt-4 max-w-lg text-xs font-medium leading-relaxed text-[#4A413C] sm:text-sm">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}

export default GiftsBanner;
