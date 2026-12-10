import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { contactContentData } from "@/data/contact";

export function ContactBanner() {
  const { breadcrumbs, banner } = contactContentData;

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

      {/* Full-Width Banner Matching Inner Pages */}
      <div className="relative w-full min-h-[340px] sm:min-h-[380px] lg:min-h-[420px] overflow-hidden border-b border-[#CCB499]/60 flex items-center">
        <img
          src={banner.heroImage}
          alt={banner.heroImageAlt}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#160d07]/20 pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="mx-auto max-w-3xl rounded-[2px] bg-[#FAF6F1]/88 backdrop-blur-md border border-white/70 px-6 py-8 sm:px-12 sm:py-10 text-center shadow-lg space-y-3.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
              {banner.title}
            </h1>

            <div className="space-y-2.5 pt-1">
              {banner.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-xs sm:text-sm font-medium text-[#4A413C] leading-relaxed"
                >
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactBanner;
