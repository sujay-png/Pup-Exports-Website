import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { aboutPageContent } from "@/data/about";
import { ScrollDirectionImage } from "./ScrollDirectionImage";

export function AboutHeroSection() {
  const { hero } = aboutPageContent;

  return (
    <div className="w-full bg-[#e9e2d7]">
      {/* Top Centered Breadcrumb Bar */}
      <div className="w-full bg-white border-b border-[#CCB499]/50 py-3 px-4">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#4A413C]/70"
        >
          <Link href="/" className="hover:text-[#714236] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-[#CCB499] shrink-0" />
          <span className="text-[#4A413C] font-bold">About Us</span>
        </nav>
      </div>

      <section
        aria-labelledby="about-heading"
        className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-[#e9e2d7] sm:min-h-[420px] lg:min-h-[460px]"
      >
        <ScrollDirectionImage
          src="/images/about/about-banner.webp"
          alt=""
          fill
          sizes="100vw"
          style={{ objectPosition: "center 62%" }}
          frameClassName="absolute inset-0 -z-20"
          imageClassName="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(245,240,230,0.9)_0%,rgba(245,240,230,0.78)_35%,rgba(245,240,230,0.42)_65%,rgba(245,240,230,0.08)_90%)]"
        />
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-xl text-left text-navy-900 lg:translate-x-12">
            <h1
              id="about-heading"
              className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"
            >
              {hero.title}
            </h1>
            <p className="mt-4 max-w-lg text-xs font-medium leading-relaxed text-[#4A413C] sm:text-sm">
              {hero.description}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
