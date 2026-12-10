import type { Metadata } from "next";
import { TermsAndConditionsSection } from "@/components/terms-and-conditions";

export const metadata: Metadata = {
  title: "Terms and Conditions | PUP Exports Pvt Ltd",
  description:
    "Terms and conditions of trade for PUP Exports Private Limited covering orders, artwork, pricing, delivery, liability, and governing law.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <TermsAndConditionsSection />
    </main>
  );
}
