"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { buildVariantKey, type CartItem } from "@/lib/cart";

export interface OrderBillingSummary {
  firstName: string;
  lastName: string;
  company: string;
  country: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postcode: string;
  phone: string;
  email: string;
  gst: string;
}

export interface CompletedOrder {
  orderId: number;
  paymentId?: string;
  orderDate: string;
  customerName: string;
  email: string;
  billing: OrderBillingSummary;
  orderNotes?: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  total: number;
  currency: string;
  paymentMethod:
    | "razorpay"
    | "cod"
    | "free"
    | "razorpay_cancelled"
    | "razorpay_failed";
}

interface OrderCompleteViewProps {
  order: CompletedOrder;
}

export function OrderCompleteView({ order }: OrderCompleteViewProps) {
  const isPaidOnline = order.paymentMethod === "razorpay";
  const isUnpaidAttempt =
    order.paymentMethod === "razorpay_cancelled" ||
    order.paymentMethod === "razorpay_failed";
  const isFreeCoupon =
    !isUnpaidAttempt && (order.paymentMethod === "free" || order.total <= 0);

  const paymentLabel =
    order.paymentMethod === "razorpay_failed"
      ? "Razorpay (Payment Failed)"
      : order.paymentMethod === "razorpay_cancelled"
        ? "Razorpay (Payment Cancelled)"
        : isFreeCoupon
          ? "100% Coupon Discount"
          : isPaidOnline
            ? "Credit Card / UPI / NetBanking (Razorpay)"
            : "Cash on Delivery / Trade Invoice";

  const statusLabel =
    isPaidOnline || isFreeCoupon || isUnpaidAttempt ? "PROCESSING" : "CONFIRMED";

  const headlineMessage = isPaidOnline
    ? "Thank you for shopping with us. Your payment has been verified and your transaction is successful. We will be processing your order soon."
    : isUnpaidAttempt
      ? "Your order has been saved under Processing status. Online payment was not completed — our trade team or your My Account orders page can follow up on this order."
      : isFreeCoupon
        ? "Thank you for shopping with us. Your 100% coupon discount has been applied and we will be processing your order soon."
        : "Thank you for shopping with us. Your order has been received and we will be processing your order soon.";

  const paymentNote = isPaidOnline
    ? `Paid securely via Razorpay${order.paymentId ? ` (Payment ID: ${order.paymentId})` : ""}.`
    : order.paymentMethod === "razorpay_failed"
      ? "Online payment failed. Order saved under Processing for payment follow-up."
      : order.paymentMethod === "razorpay_cancelled"
        ? "Razorpay checkout was cancelled before completion. Order saved under Processing."
        : isFreeCoupon
          ? "No payment due — covered 100% by your applied coupon."
          : "Pay with cash upon delivery, or settle via trade invoice with our dispatch desk.";

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Top Confirmation Banner */}
      <div
        className={`rounded-[4px] border-2 px-6 py-6 sm:px-8 shadow-xs ${
          isUnpaidAttempt
            ? "border-[#CCB499] bg-gradient-to-r from-[#FAF6F1] via-amber-50/60 to-[#FAF6F1]"
            : "border-emerald-600/75 bg-gradient-to-r from-emerald-50 via-[#FAF6F1] to-emerald-50/70"
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-xs ${
              isUnpaidAttempt ? "bg-[#714236]" : "bg-emerald-600"
            }`}
          >
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <div className="space-y-1.5 flex-1">
            <p
              className={`text-[11px] font-extrabold uppercase tracking-[0.18em] ${
                isUnpaidAttempt ? "text-[#714236]" : "text-emerald-800"
              }`}
            >
              {isUnpaidAttempt ? "Order Saved (Processing)" : "Order Confirmed"}{" "}
              &bull; #{order.orderId}
            </p>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#191e38] leading-snug">
              {headlineMessage}
            </h1>
            <p className="text-xs sm:text-sm text-[#4A413C]/75">
              A confirmation summary has been recorded for{" "}
              <strong className="text-[#4A413C]">{order.email}</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* 5-Column WooCommerce Order Overview Strip */}
      <div className="rounded-[4px] border border-[#CCB499] bg-[#FAF6F1] overflow-hidden shadow-xs">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#CCB499]/60">
          <div className="p-4 sm:p-5 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
              Order Number
            </p>
            <p className="text-sm sm:text-base font-extrabold text-[#191e38]">
              #{order.orderId}
            </p>
          </div>

          <div className="p-4 sm:p-5 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
              Status
            </p>
            <span className="inline-flex items-center rounded-[2px] bg-[#191e38]/10 px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-[#191e38]">
              {statusLabel}
            </span>
          </div>

          <div className="p-4 sm:p-5 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
              Date
            </p>
            <p className="text-sm font-extrabold text-[#4A413C]">
              {order.orderDate}
            </p>
          </div>

          <div className="p-4 sm:p-5 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
              Total
            </p>
            <p className="text-sm sm:text-base font-extrabold text-[#714236]">
              {order.currency}
              {order.total.toFixed(2)}
            </p>
          </div>

          <div className="col-span-2 sm:col-span-3 lg:col-span-1 p-4 sm:p-5 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
              Payment Method
            </p>
            <p className="text-xs sm:text-sm font-extrabold text-[#4A413C] leading-snug">
              {paymentLabel}
            </p>
          </div>
        </div>

        {/* Payment Method Callout Strip */}
        <div className="border-t border-[#CCB499]/60 bg-white/80 px-5 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-[#4A413C]/85">
          {isPaidOnline ? (
            <CreditCard className="h-4 w-4 text-emerald-700 shrink-0" />
          ) : isFreeCoupon ? (
            <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
          ) : (
            <Banknote className="h-4 w-4 text-[#714236] shrink-0" />
          )}
          <span>{paymentNote}</span>
        </div>
      </div>

      {/* Main Split: Order Breakdown + Billing Address */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Columns: Your Order Table */}
        <div className="lg:col-span-7 rounded-[4px] border border-[#CCB499] bg-white overflow-hidden shadow-xs">
          <div className="border-b border-[#CCB499]/70 bg-[#FAF6F1] px-6 py-4 flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#4A413C]">
              Your Order
            </h2>
            <span className="text-xs font-semibold text-[#4A413C]/65">
              {order.items.length} {order.items.length === 1 ? "item" : "items"}
            </span>
          </div>

          <div className="px-6 py-4">
            <div className="flex justify-between pb-3 border-b border-[#CCB499]/50 text-[11px] font-extrabold uppercase tracking-wider text-[#4A413C]/65">
              <span>Product</span>
              <span>Subtotal</span>
            </div>

            <div className="divide-y divide-[#CCB499]/40 text-xs sm:text-sm">
              {order.items.map((item) => {
                const key =
                  item.variantKey ||
                  buildVariantKey(item.id, item.selectedOptions);
                return (
                  <div
                    key={key}
                    className="flex items-start justify-between gap-4 py-4"
                  >
                    <div className="space-y-1">
                      <p className="font-bold text-[#4A413C]">
                        {item.name}{" "}
                        <span className="text-[#714236] font-extrabold">
                          &times; {item.quantity}
                        </span>
                      </p>
                      {item.selectedOptions &&
                        Object.entries(item.selectedOptions).map(([k, v]) => (
                          <p
                            key={k}
                            className="text-xs text-[#4A413C]/65 leading-snug"
                          >
                            <span className="font-semibold text-[#4A413C]/80">
                              {k}:
                            </span>{" "}
                            {v}
                          </p>
                        ))}
                    </div>
                    <span className="font-bold text-[#191e38] whitespace-nowrap">
                      {item.currency}
                      {(item.quantity * item.unitRate).toFixed(2)}
                    </span>
                  </div>
                );
              })}

              <div className="flex items-center justify-between py-3.5 text-[#4A413C]">
                <span className="font-bold">Subtotal:</span>
                <span className="font-semibold">
                  {order.currency}
                  {order.subtotal.toFixed(2)}
                </span>
              </div>

              {order.discountAmount > 0 && (
                <div className="flex items-center justify-between py-3.5 text-emerald-700">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <Tag className="h-3.5 w-3.5" />
                    Discount
                    {order.couponCode ? ` (${order.couponCode})` : ""}:
                  </span>
                  <span className="font-bold">
                    -{order.currency}
                    {order.discountAmount.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between py-3.5">
                <span className="font-bold text-[#4A413C]">Payment method:</span>
                <span className="font-semibold text-[#4A413C]/85 text-right">
                  {paymentLabel}
                </span>
              </div>

              <div className="flex items-center justify-between py-4 bg-[#FAF6F1]/70 -mx-6 px-6 border-t border-[#CCB499]/70 text-base font-extrabold text-[#191e38]">
                <span>Total:</span>
                <span className="text-lg text-[#714236]">
                  {order.currency}
                  {order.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Billing Address & Notes Card */}
        <div className="lg:col-span-5 rounded-[4px] border border-[#CCB499] bg-[#FAF6F1] overflow-hidden shadow-xs">
          <div className="border-b border-[#CCB499]/70 bg-white px-6 py-4 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#714236]" />
            <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#4A413C]">
              Billing Address
            </h2>
          </div>

          <div className="p-6 space-y-4 text-xs sm:text-sm text-[#4A413C]">
            <div className="space-y-1 leading-relaxed">
              {order.billing.company && (
                <p className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wide text-[#714236]">
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  <span>{order.billing.company}</span>
                </p>
              )}
              <p className="font-bold text-[#191e38] text-sm">
                {order.customerName}
              </p>
              {order.billing.address1 && <p>{order.billing.address1}</p>}
              {order.billing.address2 && <p>{order.billing.address2}</p>}
              <p>
                {[order.billing.city, order.billing.postcode]
                  .filter(Boolean)
                  .join(" ")}
              </p>
              <p>
                {[order.billing.state, order.billing.country]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </div>

            <div className="border-t border-[#CCB499]/60 pt-4 space-y-2">
              {order.billing.phone && (
                <p className="flex items-center gap-2 text-[#4A413C]/85">
                  <Phone className="h-3.5 w-3.5 text-[#714236] shrink-0" />
                  <span>{order.billing.phone}</span>
                </p>
              )}
              <p className="flex items-center gap-2 text-[#4A413C]/85 break-all">
                <Mail className="h-3.5 w-3.5 text-[#714236] shrink-0" />
                <span>{order.billing.email}</span>
              </p>
              {order.billing.gst && (
                <p className="pt-1 text-xs text-[#4A413C]/75">
                  <span className="font-bold text-[#4A413C]">GST / Tax ID:</span>{" "}
                  {order.billing.gst}
                </p>
              )}
            </div>

            {order.orderNotes && (
              <div className="border-t border-[#CCB499]/60 pt-4 space-y-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#4A413C]/65">
                  Order Notes
                </p>
                <p className="text-xs text-[#4A413C]/85 leading-relaxed">
                  {order.orderNotes}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#CCB499]/60 pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/diaries"
            className="inline-flex items-center gap-2 rounded-[2px] bg-[#191e38] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#111528] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Shop
          </Link>
          <Link
            href="/"
            className="rounded-[2px] border border-[#CCB499] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors"
          >
            Back to Home
          </Link>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-[2px] border border-[#CCB499] bg-[#FAF6F1] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors cursor-pointer print:hidden"
        >
          <Printer className="h-3.5 w-3.5" />
          Print Receipt
        </button>
      </div>
    </div>
  );
}

export default OrderCompleteView;
