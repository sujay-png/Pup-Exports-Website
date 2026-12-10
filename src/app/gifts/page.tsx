import type { Metadata } from "next";
import { Suspense } from "react";
import { GiftsBanner, GiftCollectionsSection } from "@/components/gifts";

export const metadata: Metadata = {
  title: "Our Leather and Vegan Leather Gifts | PUP Exports Pvt Ltd",
  description:
    "Explore PUP Exports' bespoke leather and vegan leather gifts for hospitality, travel, and corporate clients.",
};

export default function GiftsPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      {/* 1. Hero Banner & Text Arrangement Matching About Page */}
      <GiftsBanner />

      {/* 2. Gift Collections Showcase (Alternating Layout) */}
      <Suspense
        fallback={
          <section className="w-full bg-white py-14 sm:py-20 border-b border-[#CCB499]/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 h-48 rounded-lg bg-[#FAF6F1] animate-pulse" />
              <div className="lg:col-span-6 h-64 rounded-lg bg-[#FAF6F1] animate-pulse" />
            </div>
          </section>
        }
      >
        <GiftCollectionsSection />
      </Suspense>

      {/* 3. Next Section Placeholder — ready for upcoming Gifts sections */}
      <section className="relative w-full bg-[#FAF6F1] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#714236]">
            Gifts Collection
          </p>
          <p className="text-xs sm:text-sm text-[#4A413C]/75 leading-relaxed">
            Ready for the next section whenever you share it!
          </p>
        </div>
      </section>
    </main>
  );
}
