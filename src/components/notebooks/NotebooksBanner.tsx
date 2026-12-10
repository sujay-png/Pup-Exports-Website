import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { notebooksBannerData } from "@/data/notebooks";

export function NotebooksBanner() {
  const { breadcrumbs, title, paragraphs, ctaLabel, ctaHref, heroImage } =
    notebooksBannerData;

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

      {/* Full-Width Hero Banner with Smooth Left Gradient Fade (2nd Image Layout) */}
      <div className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] overflow-hidden border-b border-[#CCB499]/60">
        {/* Background Notebook Banner Image */}
        <img
          src={heroImage}
          alt="PUP Exports Bespoke Corporate Notebooks"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Smooth Left-to-Right Gradient Fade (stops before right-side notebooks) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(250,246,241,0.96)_0%,rgba(250,246,241,0.88)_36%,rgba(250,246,241,0)_56%)] pointer-events-none"
        />

        {/* Foreground Editorial Content (Left-Aligned, Clean & Borderless) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex items-center min-h-[380px] sm:min-h-[440px] lg:min-h-[480px]">
          <div className="w-full max-w-xl space-y-4">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#714236]">
              {title}
            </h1>

            <div className="space-y-3">
              {paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-xs sm:text-sm font-medium text-[#160d07] leading-relaxed"
                >
                  {text}
                </p>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={ctaHref}
                className="inline-block rounded-lg bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
              >
                {ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotebooksBanner;
