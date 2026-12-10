import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout";

export const metadata: Metadata = {
  title: "Checkout | PUP Exports Pvt Ltd",
  description:
    "Complete your corporate diary, notebook, and executive gift order with PUP Exports Pvt Ltd.",
};

export default function CheckoutPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C]">
      <CheckoutView />
    </main>
  );
}
