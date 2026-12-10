import type { Metadata } from "next";
import { AccountShell } from "@/components/account";
import { BrochureHome } from "@/components/home";

export const metadata: Metadata = {
  title: "Orders | My Account | PUP Exports Pvt Ltd",
  description:
    "Track corporate orders, view applied coupon discounts, and inspect payment receipts for PUP Exports Pvt Ltd.",
};

export default function MyAccountOrdersPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <AccountShell section="orders" basePath="/my-account" />
      <BrochureHome />
    </main>
  );
}
