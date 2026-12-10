import type { Metadata } from "next";
import { BespokeEnquirySection } from "@/components/request-a-bespoke";

export const metadata: Metadata = {
  title: "Request a Bespoke | PUP Exports Pvt Ltd",
  description:
    "Request bespoke corporate diaries, custom notebooks, and executive gift solutions tailored for your brand.",
};

export default function RequestABespokePage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <BespokeEnquirySection />
    </main>
  );
}
