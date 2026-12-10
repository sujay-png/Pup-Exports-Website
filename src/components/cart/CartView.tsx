"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  buildVariantKey,
  calculateCouponDiscount,
  getAppliedCoupon,
  getCart,
  MIN_CART_QUANTITY,
  removeFromCart,
  setAppliedCoupon,
  updateCartItemQuantity,
  type AppliedCoupon,
  type CartItem,
} from "@/lib/cart";
import { addToWishlist } from "@/lib/whishlist";

export function CartView() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCouponState] = useState<AppliedCoupon | null>(
    null
  );
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setItems(getCart());
    setAppliedCouponState(getAppliedCoupon());
    setMounted(true);

    const sync = () => {
      setItems(getCart());
      setAppliedCouponState(getAppliedCoupon());
    };
    window.addEventListener("pup-cart-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("pup-cart-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const currency = items[0]?.currency || "₹";
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * (item.unitRate || 0),
    0
  );
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
  const discountAmount = calculateCouponDiscount(
    appliedCoupon,
    subtotal,
    totalQty
  );
  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setNotice("Please enter a coupon code.");
      return;
    }
    setIsApplyingCoupon(true);
    setNotice(null);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode.trim(), items }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Invalid coupon code.");
      }
      setAppliedCoupon(data.coupon);
      setAppliedCouponState(data.coupon);
      setCouponCode("");
      setNotice(
        `Coupon "${data.coupon.code}" applied (-${currency}${data.coupon.discountAmount.toFixed(2)}).`
      );
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Invalid coupon code.");
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setAppliedCouponState(null);
    setNotice("Coupon removed.");
  };

  const handleQtyChange = (key: string, nextQty: number) => {
    setItems(updateCartItemQuantity(key, nextQty));
  };

  const handleRemove = (key: string) => {
    setItems(removeFromCart(key));
  };

  const handleSavePurchaseList = () => {
    for (const item of items) {
      addToWishlist({
        id: item.id,
        slug: item.slug,
        name: item.name,
        image: item.image,
        price: `${item.currency}${item.unitRate.toFixed(2)}`,
        stockStatus: "instock",
      });
    }
    setNotice("Basket items saved to your wishlist.");
  };

  const checkoutSummary = items
    .map((item) => {
      const opts = item.selectedOptions
        ? Object.entries(item.selectedOptions)
            .map(([k, v]) => `${k}: ${v}`)
            .join(", ")
        : "";
      return `${item.name}${opts ? ` (${opts})` : ""} x ${item.quantity} @ ${item.currency}${item.unitRate.toFixed(2)}`;
    })
    .join(" | ");

  return (
    <section className="w-full bg-white text-[#4A413C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Step Progress Indicator */}
        <nav
          aria-label="Checkout progress"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm sm:text-lg font-extrabold tracking-tight"
        >
          <span className="text-[#714236]">Shopping Cart</span>
          <ChevronRight className="h-4 w-4 text-[#CCB499]" />
          <span className="text-[#4A413C]/45">Checkout</span>
          <ChevronRight className="h-4 w-4 text-[#CCB499]" />
          <span className="text-[#4A413C]/45">Order Complete</span>
        </nav>

        {!mounted ? (
          <div className="h-64 rounded-lg border border-[#CCB499]/50 bg-[#FAF6F1] animate-pulse" />
        ) : items.length === 0 ? (
          /* Empty Cart State (Screenshot 3) */
          <div className="py-12 sm:py-16 px-4 text-center space-y-5">
            <ShoppingBag
              className="w-16 h-16 text-[#4A413C]/20 mx-auto"
              strokeWidth={1.5}
            />
            <p className="text-xs sm:text-sm font-bold text-[#4A413C]/70">
              No products added to the cart
            </p>
            <div>
              <Link
                href="/diaries"
                className="inline-block rounded-[2px] bg-[#191e38] px-8 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#111528] transition-colors"
              >
                Return to Shop
              </Link>
            </div>
          </div>
        ) : (
          /* Populated Cart Layout */
          <div className="space-y-6">
            {notice && (
              <div className="rounded-md border border-[#CCB499] bg-[#FAF6F1] px-4 py-2.5 text-xs text-[#4A413C]">
                {notice}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 8 Columns: Basket Table & Actions */}
              <div className="lg:col-span-8 space-y-6">
                <div className="overflow-x-auto border-b border-[#CCB499]/60">
                  <table className="w-full text-left border-collapse">
                    <thead className="border-b border-[#CCB499]/60 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#4A413C]">
                      <tr>
                        <th className="py-3 pr-4">Product</th>
                        <th className="py-3 px-3">Price</th>
                        <th className="py-3 px-3">Quantity</th>
                        <th className="py-3 pl-3 text-right">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#CCB499]/40 text-xs sm:text-sm">
                      {items.map((item) => {
                        const key =
                          item.variantKey ||
                          buildVariantKey(item.id, item.selectedOptions);
                        const rowSubtotal =
                          item.quantity * (item.unitRate || 0);

                        return (
                          <tr key={key}>
                            <td className="py-5 pr-4">
                              <div className="flex items-center gap-4">
                                <div className="relative h-16 w-16 shrink-0 border border-[#CCB499]/60 bg-white p-1">
                                  <Link
                                    href={`/product/${item.slug}`}
                                    className="block h-full w-full"
                                  >
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="h-full w-full object-contain"
                                    />
                                  </Link>
                                  <button
                                    type="button"
                                    onClick={() => handleRemove(key)}
                                    aria-label={`Remove ${item.name}`}
                                    className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full border border-[#CCB499] bg-white text-[#4A413C] shadow-xs hover:text-red-600 transition-colors cursor-pointer"
                                  >
                                    <X className="h-3 w-3" />
                                  </button>
                                </div>

                                <div className="space-y-1">
                                  <Link
                                    href={`/product/${item.slug}`}
                                    className="font-semibold text-[#4A413C] hover:text-[#714236] transition-colors"
                                  >
                                    {item.name}
                                  </Link>
                                  {item.selectedOptions &&
                                    Object.entries(item.selectedOptions).map(
                                      ([k, v]) => (
                                        <p
                                          key={k}
                                          className="text-[11px] uppercase tracking-wide text-[#4A413C]/65"
                                        >
                                          {k}: {v}
                                        </p>
                                      )
                                    )}
                                </div>
                              </div>
                            </td>

                            <td className="py-5 px-3 font-medium text-[#4A413C]/85 whitespace-nowrap">
                              {item.currency}
                              {item.unitRate.toFixed(2)}
                            </td>

                            <td className="py-5 px-3">
                              <div className="inline-flex items-center border border-[#CCB499] bg-white">
                                <button
                                  type="button"
                                  aria-label="Decrease quantity"
                                  disabled={item.quantity <= MIN_CART_QUANTITY}
                                  onClick={() =>
                                    handleQtyChange(key, item.quantity - 1)
                                  }
                                  className="flex h-9 w-8 items-center justify-center text-[#4A413C] hover:bg-[#FAF6F1] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <input
                                  type="number"
                                  min={MIN_CART_QUANTITY}
                                  value={item.quantity}
                                  onChange={(e) => {
                                    const val = Number.parseInt(
                                      e.target.value,
                                      10
                                    );
                                    if (!Number.isNaN(val)) {
                                      handleQtyChange(key, val);
                                    }
                                  }}
                                  aria-label="Item quantity"
                                  className="h-9 w-12 border-x border-[#CCB499]/60 text-center text-xs font-bold text-[#4A413C] focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                />
                                <button
                                  type="button"
                                  aria-label="Increase quantity"
                                  onClick={() =>
                                    handleQtyChange(key, item.quantity + 1)
                                  }
                                  className="flex h-9 w-8 items-center justify-center text-[#4A413C] hover:bg-[#FAF6F1] cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            </td>

                            <td className="py-5 pl-3 text-right font-extrabold text-[#191e38] whitespace-nowrap">
                              {item.currency}
                              {rowSubtotal.toFixed(2)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Coupon + Update Basket Row */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon code"
                      className="h-10 w-40 sm:w-48 rounded-[2px] border border-[#CCB499] bg-white px-3 text-xs text-[#4A413C] placeholder:text-[#4A413C]/45 focus:border-[#714236] focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={isApplyingCoupon}
                      onClick={handleApplyCoupon}
                      className="h-10 rounded-[2px] bg-[#FAF6F1] border border-[#CCB499] px-4 text-[11px] font-bold uppercase tracking-wider text-[#4A413C] hover:border-[#714236] hover:text-[#714236] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {isApplyingCoupon ? "Applying..." : "Apply Coupon"}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setItems(getCart());
                      setNotice("Basket updated.");
                    }}
                    className="h-10 rounded-[2px] bg-[#FAF6F1] border border-[#CCB499] px-5 text-[11px] font-bold uppercase tracking-wider text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors cursor-pointer"
                  >
                    Update Basket
                  </button>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={handleSavePurchaseList}
                    className="rounded-[2px] bg-[#239bd8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1b86bd] transition-colors cursor-pointer"
                  >
                    Save as purchase list
                  </button>
                </div>
              </div>

              {/* Right 4 Columns: Basket Totals Card */}
              <div className="lg:col-span-4 rounded-[2px] border border-[#CCB499] bg-white p-6 space-y-5 shadow-xs">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#4A413C]">
                  Basket Totals
                </h2>

                <div className="divide-y divide-[#CCB499]/50 text-xs sm:text-sm">
                  <div className="flex items-center justify-between py-3">
                    <span className="font-semibold text-[#4A413C]/80">
                      Subtotal
                    </span>
                    <span className="font-semibold text-[#4A413C]">
                      {currency}
                      {subtotal.toFixed(2)}
                    </span>
                  </div>
                  {appliedCoupon && discountAmount > 0 && (
                    <div className="flex items-center justify-between py-3 text-emerald-700">
                      <span className="font-semibold">
                        Coupon ({appliedCoupon.code})
                        <button
                          type="button"
                          onClick={handleRemoveCoupon}
                          className="ml-2 text-[11px] text-[#714236] underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </span>
                      <span className="font-bold">
                        -{currency}
                        {discountAmount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-4">
                    <span className="font-bold text-[#4A413C]">Total</span>
                    <span className="text-lg sm:text-xl font-extrabold text-[#191e38]">
                      {currency}
                      {total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#191e38] py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#111528] transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default CartView;
