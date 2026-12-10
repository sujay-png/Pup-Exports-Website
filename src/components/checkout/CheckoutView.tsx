"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Lock,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { OrderCompleteView, type CompletedOrder } from "./OrderCompleteView";
import {
  buildVariantKey,
  calculateCouponDiscount,
  clearCart,
  getAppliedCoupon,
  getCart,
  setAppliedCoupon,
  type AppliedCoupon,
  type CartItem,
} from "@/lib/cart";
import {
  checkoutCountries,
  checkoutPaymentMethods,
  indianStates,
} from "@/data/checkout";

const inputClassName =
  "w-full h-11 rounded-[2px] border border-[#CCB499]/80 bg-[#FAF6F1]/40 px-3.5 text-xs sm:text-sm text-[#4A413C] placeholder:text-[#4A413C]/45 focus:border-[#714236] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#714236]/15 transition-all";

const labelClassName = "block text-xs font-semibold text-[#4A413C] mb-1.5";

interface RazorpayHandlerResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (res: { error?: { description?: string } }) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const orderDateLabel = () =>
  new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export function CheckoutView() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCouponState] = useState<AppliedCoupon | null>(
    null
  );
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [couponNotice, setCouponNotice] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod">(
    "razorpay"
  );
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(
    null
  );
  const [pendingWcOrderId, setPendingWcOrderId] = useState<number | null>(null);
  const attemptHandledRef = useRef(false);

  const [billing, setBilling] = useState({
    firstName: "",
    lastName: "",
    company: "",
    country: "India",
    address1: "",
    address2: "",
    city: "",
    state: "Maharashtra",
    postcode: "",
    phone: "",
    email: "",
    gst: "",
  });
  const [orderNotes, setOrderNotes] = useState("");

  useEffect(() => {
    setItems(getCart());
    setAppliedCouponState(getAppliedCoupon());
    setMounted(true);

    fetch("/api/account/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.authenticated || !data?.customer) return;
        const c = data.customer;
        const b = c.billing || {};
        setBilling((prev) => ({
          ...prev,
          firstName: prev.firstName || b.first_name || c.first_name || "",
          lastName: prev.lastName || b.last_name || c.last_name || "",
          company: prev.company || b.company || "",
          country:
            b.country === "IN" || !b.country ? prev.country || "India" : b.country,
          address1: prev.address1 || b.address_1 || "",
          address2: prev.address2 || b.address_2 || "",
          city: prev.city || b.city || "",
          state: prev.state || b.state || "Maharashtra",
          postcode: prev.postcode || b.postcode || "",
          phone: prev.phone || b.phone || "",
          email: prev.email || b.email || c.email || "",
        }));
      })
      .catch(() => {});

    const sync = () => {
      setItems(getCart());
      setAppliedCouponState(getAppliedCoupon());
    };
    window.addEventListener("pup-cart-updated", sync);
    return () => window.removeEventListener("pup-cart-updated", sync);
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
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError("Please enter a coupon code.");
      setCouponNotice(null);
      return;
    }
    setIsApplyingCoupon(true);
    setCouponError(null);
    setCouponNotice(null);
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
      setCouponNotice(
        `Coupon "${data.coupon.code}" applied (-${currency}${data.coupon.discountAmount.toFixed(2)}).`
      );
    } catch (err) {
      setCouponError(
        err instanceof Error ? err.message : "Invalid coupon code."
      );
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setAppliedCouponState(null);
    setCouponNotice(null);
    setCouponError(null);
  };

  const handleBillingChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setBilling((prev) => ({ ...prev, [name]: value }));
  };

  const recordCancelledOrFailedOrder = async (
    razorpayOrderId: string,
    reason: "cancelled" | "failed",
    errorDescription?: string
  ) => {
    if (attemptHandledRef.current) return;
    attemptHandledRef.current = true;
    try {
      const cancelRes = await fetch("/api/razorpay/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpayOrderId,
          reason,
          errorDescription,
          existingWcOrderId: pendingWcOrderId,
          billing,
          items,
          orderNotes,
          couponCode: appliedCoupon?.code || undefined,
          sourceUrl: window.location.href,
        }),
      });
      const cancelData = await cancelRes.json().catch(() => null);
      if (cancelRes.ok && cancelData?.orderId) {
        const snapshot: CompletedOrder = {
          orderId: cancelData.orderId,
          orderDate: orderDateLabel(),
          customerName: `${billing.firstName} ${billing.lastName}`.trim(),
          email: billing.email,
          billing: { ...billing },
          orderNotes,
          items: [...items],
          subtotal,
          discountAmount,
          couponCode: appliedCoupon?.code,
          total: finalTotal,
          currency,
          paymentMethod:
            reason === "failed" ? "razorpay_failed" : "razorpay_cancelled",
        };
        setPendingWcOrderId(null);
        clearCart();
        setItems([]);
        setCompletedOrder(snapshot);
        return;
      }
    } catch {
      // Fall back to plain message below if cancel persistence fails
    } finally {
      setIsSubmitting(false);
    }
    setErrorMsg(
      reason === "failed"
        ? errorDescription || "Payment failed. Please try again."
        : "Payment cancelled. You can try again."
    );
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!acceptedTerms) {
      setErrorMsg("Please accept the terms and conditions to place your order.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (paymentMethod === "razorpay" && finalTotal > 0) {
        const scriptLoaded = await loadRazorpayScript();
        if (!scriptLoaded || !window.Razorpay) {
          throw new Error(
            "Unable to load Razorpay Checkout. Please check your internet connection."
          );
        }

        const orderRes = await fetch("/api/razorpay/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items,
            email: billing.email,
            couponCode: appliedCoupon?.code || undefined,
          }),
        });
        const orderData = await orderRes.json();
        if (!orderRes.ok || !orderData?.success) {
          throw new Error(
            orderData?.message || "Failed to initialize Razorpay order."
          );
        }

        attemptHandledRef.current = false;

        const rzp = new window.Razorpay({
          key: orderData.keyId,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "PUP Exports Pvt Ltd",
          description: `Corporate Order (${items.length} ${items.length === 1 ? "item" : "items"})`,
          order_id: orderData.orderId,
          prefill: {
            name: `${billing.firstName} ${billing.lastName}`.trim(),
            email: billing.email,
            contact: billing.phone,
          },
          theme: {
            color: "#191e38",
          },
          modal: {
            ondismiss: () => {
              void recordCancelledOrFailedOrder(
                orderData.orderId,
                "cancelled"
              );
            },
          },
          handler: async (response: RazorpayHandlerResponse) => {
            attemptHandledRef.current = true;
            try {
              const verifyRes = await fetch("/api/razorpay/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...response,
                  existingWcOrderId: pendingWcOrderId,
                  billing,
                  items,
                  orderNotes,
                  couponCode: appliedCoupon?.code || undefined,
                  sourceUrl: window.location.href,
                }),
              });
              const verifyData = await verifyRes.json();
              if (!verifyRes.ok || !verifyData?.success) {
                throw new Error(
                  verifyData?.message || "Payment verification failed."
                );
              }

              const snapshot: CompletedOrder = {
                orderId: verifyData.orderId || Date.now(),
                paymentId: verifyData.paymentId,
                orderDate: orderDateLabel(),
                customerName: `${billing.firstName} ${billing.lastName}`.trim(),
                email: billing.email,
                billing: { ...billing },
                orderNotes,
                items: [...items],
                subtotal,
                discountAmount,
                couponCode: appliedCoupon?.code,
                total: finalTotal,
                currency,
                paymentMethod: "razorpay",
              };
              setPendingWcOrderId(null);
              clearCart();
              setItems([]);
              setCompletedOrder(snapshot);
            } catch (err) {
              setErrorMsg(
                err instanceof Error
                  ? err.message
                  : "Payment verification failed."
              );
            } finally {
              setIsSubmitting(false);
            }
          },
        });

        rzp.on("payment.failed", (resp) => {
          void recordCancelledOrFailedOrder(
            orderData.orderId,
            "failed",
            resp?.error?.description
          );
        });

        rzp.open();
        return;
      }

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billing,
          items,
          paymentMethod,
          orderNotes,
          couponCode: appliedCoupon?.code || undefined,
          sourceUrl: window.location.href,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Failed to place order.");
      }

      const snapshot: CompletedOrder = {
        orderId: data.orderId || Date.now(),
        orderDate: orderDateLabel(),
        customerName: `${billing.firstName} ${billing.lastName}`.trim(),
        email: billing.email,
        billing: { ...billing },
        orderNotes,
        items: [...items],
        subtotal,
        discountAmount,
        couponCode: appliedCoupon?.code,
        total: finalTotal,
        currency,
        paymentMethod: finalTotal <= 0 ? "free" : paymentMethod,
      };
      clearCart();
      setItems([]);
      setCompletedOrder(snapshot);
      setIsSubmitting(false);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to place order."
      );
      setIsSubmitting(false);
    }
  };

  const activeStep = completedOrder ? "complete" : "checkout";

  return (
    <section className="w-full bg-white text-[#4A413C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Progress Stepper: Shopping Cart > Checkout > Order Complete */}
        <nav
          aria-label="Checkout progress"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-sm sm:text-lg font-extrabold tracking-tight"
        >
          <Link
            href="/cart"
            className="text-[#4A413C]/50 hover:text-[#714236] transition-colors"
          >
            Shopping Cart
          </Link>
          <ChevronRight className="h-4 w-4 text-[#CCB499]" />
          <span
            className={
              activeStep === "checkout" ? "text-[#714236]" : "text-[#4A413C]/50"
            }
          >
            Checkout
          </span>
          <ChevronRight className="h-4 w-4 text-[#CCB499]" />
          <span
            className={
              activeStep === "complete" ? "text-[#714236]" : "text-[#4A413C]/45"
            }
          >
            Order Complete
          </span>
        </nav>

        {!mounted ? (
          <div className="h-80 rounded-lg border border-[#CCB499]/50 bg-[#FAF6F1] animate-pulse" />
        ) : completedOrder ? (
          /* Step 3: Order Complete Receipt */
          <OrderCompleteView order={completedOrder} />
        ) : items.length === 0 ? (
          /* Empty Basket Guard */
          <div className="py-12 sm:py-16 px-4 text-center space-y-5">
            <ShoppingBag
              className="w-16 h-16 text-[#4A413C]/20 mx-auto"
              strokeWidth={1.5}
            />
            <p className="text-xs sm:text-sm font-bold text-[#4A413C]/75">
              Your checkout basket is currently empty.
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
          /* Step 2: WooCommerce-Style Checkout Split */
          <div className="space-y-6">
            {/* Returning Customer & Coupon Strips */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="rounded-[2px] border border-[#CCB499]/70 bg-[#FAF6F1] px-4 py-3 flex items-center justify-between gap-2">
                <span>Returning customer?</span>
                <Link
                  href="/account"
                  className="font-bold text-[#714236] hover:text-[#4A413C] underline"
                >
                  Click here to login
                </Link>
              </div>

              <div className="rounded-[2px] border border-[#CCB499]/70 bg-[#FAF6F1] px-4 py-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5 text-[#714236]" />
                  Have a coupon?
                </span>
                <button
                  type="button"
                  onClick={() => setShowCoupon((prev) => !prev)}
                  className="font-bold text-[#714236] hover:text-[#4A413C] underline cursor-pointer"
                >
                  Click here to enter your code
                </button>
              </div>
            </div>

            {showCoupon && (
              <div className="rounded-[2px] border border-[#CCB499] bg-white p-4 flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter coupon code"
                  className="h-10 w-56 rounded-[2px] border border-[#CCB499] px-3 text-xs text-[#4A413C] focus:border-[#714236] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={isApplyingCoupon}
                  onClick={handleApplyCoupon}
                  className="h-10 rounded-[2px] bg-[#191e38] px-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#111528] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isApplyingCoupon ? "Applying..." : "Apply Coupon"}
                </button>
                {couponNotice && (
                  <span className="text-xs text-emerald-700 font-semibold">
                    {couponNotice}
                  </span>
                )}
                {couponError && (
                  <span className="text-xs text-red-700 font-semibold">
                    {couponError}
                  </span>
                )}
              </div>
            )}

            <form
              onSubmit={handlePlaceOrder}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              {/* Left 7 Columns: Billing & Delivery Details */}
              <div className="lg:col-span-7 rounded-[2px] border border-[#CCB499]/80 bg-white p-6 sm:p-8 space-y-5">
                <h1 className="text-lg sm:text-xl font-extrabold uppercase tracking-wider text-[#4A413C] border-b border-[#CCB499]/50 pb-3">
                  Billing Details
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className={labelClassName}>
                      First name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={billing.firstName}
                      onChange={handleBillingChange}
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="lastName" className={labelClassName}>
                      Last name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      value={billing.lastName}
                      onChange={handleBillingChange}
                      className={inputClassName}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className={labelClassName}>
                      Company name (optional)
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={billing.company}
                      onChange={handleBillingChange}
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="gst" className={labelClassName}>
                      GST / Tax Number (optional)
                    </label>
                    <input
                      id="gst"
                      name="gst"
                      type="text"
                      placeholder="e.g. 27AAAAA0000A1Z5"
                      value={billing.gst}
                      onChange={handleBillingChange}
                      className={inputClassName}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="country" className={labelClassName}>
                    Country / Region <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="country"
                    name="country"
                    required
                    value={billing.country}
                    onChange={handleBillingChange}
                    className={inputClassName}
                  >
                    {checkoutCountries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="address1" className={labelClassName}>
                    Street address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="address1"
                    name="address1"
                    type="text"
                    required
                    placeholder="House number and street name"
                    value={billing.address1}
                    onChange={handleBillingChange}
                    className={inputClassName}
                  />
                </div>

                <div>
                  <input
                    id="address2"
                    name="address2"
                    type="text"
                    placeholder="Apartment, suite, unit, etc. (optional)"
                    value={billing.address2}
                    onChange={handleBillingChange}
                    className={inputClassName}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="city" className={labelClassName}>
                      Town / City <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      required
                      value={billing.city}
                      onChange={handleBillingChange}
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="state" className={labelClassName}>
                      State <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="state"
                      name="state"
                      required
                      value={billing.state}
                      onChange={handleBillingChange}
                      className={inputClassName}
                    >
                      {indianStates.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="postcode" className={labelClassName}>
                      PIN Code <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="postcode"
                      name="postcode"
                      type="text"
                      required
                      value={billing.postcode}
                      onChange={handleBillingChange}
                      className={inputClassName}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className={labelClassName}>
                      Phone <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91"
                      value={billing.phone}
                      onChange={handleBillingChange}
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClassName}>
                      Email address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={billing.email}
                      onChange={handleBillingChange}
                      className={inputClassName}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="orderNotes" className={labelClassName}>
                    Order notes / Branding instructions (optional)
                  </label>
                  <textarea
                    id="orderNotes"
                    rows={3}
                    placeholder="Notes about your order, logo placement, foil colour, or delivery schedule..."
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className="w-full rounded-[2px] border border-[#CCB499]/80 bg-[#FAF6F1]/40 p-3.5 text-xs sm:text-sm text-[#4A413C] placeholder:text-[#4A413C]/45 focus:border-[#714236] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#714236]/15 transition-all"
                  />
                </div>
              </div>

              {/* Right 5 Columns: Your Order & Payment Card */}
              <div className="lg:col-span-5 rounded-[2px] border-2 border-[#CCB499] bg-[#FAF6F1] p-6 sm:p-8 space-y-6">
                <h2 className="text-base sm:text-lg font-extrabold uppercase tracking-wider text-[#4A413C] border-b border-[#CCB499]/60 pb-3">
                  Your Order
                </h2>

                {/* Line Items */}
                <div className="divide-y divide-[#CCB499]/50 text-xs sm:text-sm">
                  <div className="flex justify-between pb-2.5 font-extrabold uppercase tracking-wider text-[11px] text-[#4A413C]/75">
                    <span>Product</span>
                    <span>Subtotal</span>
                  </div>

                  {items.map((item) => {
                    const key =
                      item.variantKey ||
                      buildVariantKey(item.id, item.selectedOptions);
                    return (
                      <div
                        key={key}
                        className="flex items-start justify-between gap-4 py-3.5"
                      >
                        <div className="space-y-1">
                          <p className="font-semibold text-[#4A413C]">
                            {item.name}{" "}
                            <span className="font-bold text-[#714236]">
                              &times; {item.quantity}
                            </span>
                          </p>
                          {item.selectedOptions &&
                            Object.keys(item.selectedOptions).length > 0 && (
                              <p className="text-[11px] uppercase tracking-wide text-[#4A413C]/65">
                                {Object.entries(item.selectedOptions)
                                  .map(([k, v]) => `${k}: ${v}`)
                                  .join(" | ")}
                              </p>
                            )}
                        </div>
                        <span className="font-bold text-[#4A413C] whitespace-nowrap">
                          {item.currency}
                          {(item.quantity * item.unitRate).toFixed(2)}
                        </span>
                      </div>
                    );
                  })}

                  <div className="flex justify-between py-3 font-semibold">
                    <span>Subtotal</span>
                    <span>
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

                  <div className="flex justify-between py-4 text-base font-extrabold text-[#191e38]">
                    <span>Total</span>
                    <span>
                      {currency}
                      {finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="space-y-3 border-t border-[#CCB499]/60 pt-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#4A413C]">
                    Payment Method
                  </p>
                  {finalTotal <= 0 ? (
                    <div className="rounded-[2px] border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900 leading-relaxed">
                      Total payable is <strong>{currency}0.00</strong> after your
                      coupon discount. No payment is required (Razorpay requires
                      a minimum of {currency}1.00). Click Place Order to confirm.
                    </div>
                  ) : (
                    checkoutPaymentMethods.map((method) => {
                      const isSelected = paymentMethod === method.id;
                      return (
                        <label
                          key={method.id}
                          className={`block rounded-[2px] border p-3.5 cursor-pointer transition-colors ${
                            isSelected
                              ? "border-[#714236] bg-white"
                              : "border-[#CCB499]/70 bg-white/60 hover:bg-white"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#4A413C]">
                            <input
                              type="radio"
                              name="paymentMethod"
                              value={method.id}
                              checked={isSelected}
                              onChange={() => setPaymentMethod(method.id)}
                              className="accent-[#714236]"
                            />
                            <span>{method.title}</span>
                          </div>
                          {isSelected && (
                            <p className="mt-2 pl-6 text-xs text-[#4A413C]/75 leading-relaxed">
                              {method.description}
                            </p>
                          )}
                        </label>
                      );
                    })
                  )}
                </div>

                {/* Terms Agreement */}
                <label className="flex items-start gap-2.5 text-xs text-[#4A413C]/85 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 accent-[#714236]"
                  />
                  <span>
                    I have read and agree to the website{" "}
                    <Link
                      href="/about"
                      className="font-semibold text-[#714236] underline"
                    >
                      terms and conditions
                    </Link>
                    .
                  </span>
                </label>

                {errorMsg && (
                  <p className="rounded-[2px] border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#191e38] py-3.5 text-xs sm:text-sm font-bold uppercase tracking-widest text-white hover:bg-[#111528] disabled:opacity-60 transition-colors shadow-xs cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>{isSubmitting ? "Placing Order..." : "Place Order"}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

export default CheckoutView;
