"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, Heart, X } from "lucide-react";
import {
  getWishlist,
  removeFromWishlist,
  type WishlistItem,
} from "@/lib/whishlist";

export function WishlistView() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setItems(getWishlist());
    setMounted(true);

    const sync = () => setItems(getWishlist());
    window.addEventListener("pup-wishlist-updated", sync);
    return () => window.removeEventListener("pup-wishlist-updated", sync);
  }, []);

  const handleRemove = (id: number) => {
    setItems(removeFromWishlist(id));
  };

  return (
    <section className="w-full bg-white text-[#4A413C]">
      {/* Breadcrumb Bar */}
      <div className="w-full bg-[#FAF6F1] border-b border-[#CCB499]/50 py-3 px-4">
        <nav className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#4A413C]/70">
          <Link href="/" className="hover:text-[#714236] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-[#CCB499]" />
          <span className="text-[#4A413C] font-bold">Wishlist</span>
        </nav>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
          My wishlist
        </h1>

        {!mounted ? (
          <div className="h-48 rounded-lg border border-[#CCB499]/50 bg-[#FAF6F1] animate-pulse" />
        ) : items.length === 0 ? (
          <div className="py-12 sm:py-16 px-4 text-center space-y-5">
            <Heart
              className="w-16 h-16 text-[#4A413C]/20 mx-auto"
              strokeWidth={1.5}
            />
            <p className="text-xs sm:text-sm font-bold text-[#4A413C]">
              No products added to the wishlist
            </p>
            <div>
              <Link
                href="/wishlist"
                className="inline-block rounded-[2px] bg-[#191e38] px-8 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#111528] transition-colors"
              >
                Go Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#CCB499] bg-white">
            <table className="w-full text-left border-collapse">
              <thead className="border-b border-[#CCB499]/60 bg-[#FAF6F1] text-xs font-bold uppercase tracking-wider text-[#4A413C]">
                <tr>
                  <th className="py-3.5 px-4 w-12" />
                  <th className="py-3.5 px-4 w-24">Image</th>
                  <th className="py-3.5 px-4">Product</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CCB499]/40 text-xs sm:text-sm">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF6F1]/40">
                    <td className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#4A413C]/60 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </td>
                    <td className="py-4 px-4">
                      <Link href={`/product/${item.slug}`} className="block w-16 h-16 border border-[#CCB499]/60 rounded bg-white p-1">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain"
                        />
                      </Link>
                    </td>
                    <td className="py-4 px-4 font-semibold text-[#4A413C]">
                      <Link href={`/product/${item.slug}`} className="hover:text-[#714236] transition-colors">
                        {item.name}
                      </Link>
                    </td>
                    <td className="py-4 px-4 font-bold text-[#191e38]">
                      {item.price || "Quote on request"}
                    </td>
                    <td className="py-4 px-4 text-[#714236] font-medium">
                      {item.stockStatus === "outofstock" ? "Made to Order" : "In Stock"}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        href={`/product/${item.slug}`}
                        className="inline-block rounded-lg bg-[#191e38] px-4 py-2 text-xs font-semibold text-white hover:bg-[#111528] transition-colors whitespace-nowrap"
                      >
                        Select Options
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}