import type { Metadata } from "next";
import { Suspense } from "react";
import { NotebooksBanner, NotebookRangesSection } from "@/components/notebooks";

export const metadata: Metadata = {
  title: "Our Notebooks | PUP Exports Pvt Ltd",
  description:
    "Explore PUP Exports' smart, stylish, and contemporary custom corporate notebooks in genuine leather and soft-touch Vegan Leather.",
};

export default function NotebooksPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      {/* 1. First Section: Breadcrumb + Full-Width Banner with Smooth Left Gradient Fade */}
      <NotebooksBanner />

      {/* 2. Second Section: Notebook Ranges Showcase (Editorial Split-Card Layout) */}
      <Suspense
        fallback={
          <section className="w-full bg-white py-14 sm:py-20 border-b border-[#CCB499]/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="h-72 rounded-xl border border-[#CCB499]/50 bg-[#FAF6F1] animate-pulse" />
              <div className="h-72 rounded-xl border border-[#CCB499]/50 bg-[#FAF6F1] animate-pulse" />
            </div>
          </section>
        }
      >
        <NotebookRangesSection />
      </Suspense>

      {/* 3. Next Section Placeholder — ready for upcoming Notebooks sections */}
      <section className="relative w-full bg-[#FAF6F1] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#714236]">
            Notebooks Collection
          </p>
          <p className="text-xs sm:text-sm text-[#4A413C]/75 leading-relaxed">
            Ready for the next section whenever you share it!
          </p>
        </div>
      </section>
    </main>
  );
}
