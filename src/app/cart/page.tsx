import type { Metadata } from "next";
import { CartView } from "@/components/cart";

export const metadata: Metadata = {
  title: "Shopping Cart | PUP Exports Pvt Ltd",
  description:
    "Review your selected corporate diaries, notebooks, and gifts before proceeding to trade checkout.",
};

export default function CartPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C]">
      <CartView />
    </main>
  );
}
