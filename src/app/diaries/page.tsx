import type { Metadata } from "next";
import { Suspense } from "react";
import {
  DiariesBanner,
  DiariesIncludeSection,
  DiaryRangesSection,
} from "@/components/diaries";

export const metadata: Metadata = {
  title: "Our Diaries | PUP Exports Pvt Ltd",
  description:
    "Explore PUP Exports' premium custom corporate diaries, executive planners, and bespoke leather binding solutions.",
};

export default function DiariesPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      {/* 1. First Section: Breadcrumb + Full-Width Collage Banner & Frosted Card */}
      <DiariesBanner />

      {/* 2. Second Section: Our Diaries Include (6 Feature Icons) */}
      <DiariesIncludeSection />

      {/* 3. Diary Categories Showcase (Fetched Live from WordPress) */}
      <Suspense
        fallback={
          <section className="w-full bg-[#FAF6F1] py-16 border-b border-[#CCB499]/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 h-48 rounded-lg bg-[#FAF6F1]/70 animate-pulse" />
              <div className="lg:col-span-6 h-64 rounded-lg bg-[#FAF6F1]/70 animate-pulse" />
            </div>
          </section>
        }
      >
        <DiaryRangesSection />
      </Suspense>

      {/* 4. Next Section Placeholder — ready for upcoming Diaries sections */}
      <section className="relative w-full bg-[#FAF6F1] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#714236]">
            Diaries Collection
          </p>
          <p className="text-xs sm:text-sm text-[#4A413C]/75 leading-relaxed">
            Ready for the next section whenever you share it!
          </p>
        </div>
      </section>
    </main>
  );
}
