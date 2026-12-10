import type { Metadata } from "next";
import { WishlistView } from "@/components/wishlist";

export const metadata: Metadata = {
  title: "My Wishlist | PUP Exports Pvt Ltd",
  description: "View and manage your saved diaries, notebooks, and corporate gifts.",
};

export default function WishlistPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C]">
      <WishlistView />
    </main>
  );
}