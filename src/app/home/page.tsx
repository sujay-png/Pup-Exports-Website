import type { Metadata } from "next";
import { Suspense } from "react";
import {
  HeroBannerSection,
  WelcomeBentoSection,
  FeaturedDiariesSection,
  ProfessionalNotebooksSection,
  Giftcollection,
  BrochureHome,
} from "@/components/home";

export const metadata: Metadata = {
  title: "PUP Exports | Corporate Diaries, Notebooks & Luxury Gifts",
  description:
    "Specialist manufacturing of retail-quality custom corporate diaries, bespoke notebooks, and executive gifts.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col flex-1 w-full bg-white text-[#4A413C]">
      {/* 1. Interactive 3D Parallax Hero Slider Banner */}
      <HeroBannerSection />

      {/* 2. Welcome To PUP Exports — Editorial Split + Card Grid */}
      <WelcomeBentoSection />

      {/* 3. Featured Premium Diaries (Fetched Live from WordPress) */}
      <Suspense
        fallback={
          <section className="w-full bg-[#FAF6F1] py-16 border-t border-[#CCB499]/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-64 rounded-lg border border-[#CCB499]/50 bg-white animate-pulse"
                />
              ))}
            </div>
          </section>
        }
      >
        <FeaturedDiariesSection />
        
      </Suspense>

      {/* 4. Professional Notebooks — Left Content & Right WordPress Sliding Cards */}
      <Suspense
        fallback={
          <section className="w-full bg-[#FAF6F1] py-16 border-t border-[#CCB499]/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 h-64 rounded-xl bg-[#FAF6F1]/70 animate-pulse" />
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="h-64 rounded-lg bg-[#FAF6F1]/70 animate-pulse" />
                <div className="h-64 rounded-lg bg-[#FAF6F1]/70 animate-pulse" />
              </div>
            </div>
          </section>
        }
      >
        <ProfessionalNotebooksSection />
      </Suspense>

      {/* 5. Gift Collections (Fetched Live from WordPress + Minimal Bare Chevron Slider) */}
      <Suspense
        fallback={
          <section className="w-full bg-[#FAF6F1] py-16 border-t border-[#CCB499]/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-64 rounded-lg border border-[#CCB499]/50 bg-white animate-pulse"
                />
              ))}
            </div>
          </section>
        }
      >
        <Giftcollection />
      </Suspense>

      {/* 6. Trade Brochure Download / Preview Section */}
      <BrochureHome />
    </div>
  );
}
