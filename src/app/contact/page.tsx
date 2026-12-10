import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactBanner, ContactSection } from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact Us | PUP Exports Pvt Ltd",
  description:
    "Connect with PUP Exports Pvt Ltd for custom corporate diaries, bespoke notebooks, and executive gifts.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <ContactBanner />
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16">
            <div className="h-96 rounded-xl border border-[#CCB499]/60 bg-white animate-pulse" />
          </div>
        }
      >
        <ContactSection />
      </Suspense>
    </main>
  );
}
