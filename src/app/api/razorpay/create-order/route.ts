import { NextResponse } from "next/server";
import { createRazorpayOrder } from "@/lib/razorpay/server";
import { validateWooCoupon } from "@/lib/wordpress/coupons";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const items = Array.isArray(body?.items) ? body.items : [];
    const couponCode =
      typeof body?.couponCode === "string" ? body.couponCode.trim() : "";

    if (items.length === 0) {
      return NextResponse.json(
        { success: false, message: "Your basket is empty." },
        { status: 400 }
      );
    }

    const subtotal = items.reduce(
      (sum: number, item: { quantity?: number; unitRate?: number }) =>
        sum + (Number(item.quantity) || 0) * (Number(item.unitRate) || 0),
      0
    );

    let discountAmount = 0;
    if (couponCode) {
      const couponCheck = await validateWooCoupon(couponCode, items);
      if (!couponCheck.ok) {
        return NextResponse.json(
          { success: false, message: couponCheck.error },
          { status: 400 }
        );
      }
      discountAmount = couponCheck.coupon.discountAmount;
    }

    const total = Math.max(0, subtotal - discountAmount);
    const amountPaise = Math.round(total * 100);
    if (amountPaise < 100) {
      return NextResponse.json(
        { success: false, message: "Order total must be at least ₹1.00." },
        { status: 400 }
      );
    }

    const receipt = `pup_${Date.now()}`;
    const order = await createRazorpayOrder({
      amountPaise,
      currency: "INR",
      receipt,
      notes: {
        customer_email: String(body?.email || ""),
        item_count: String(items.length),
        ...(couponCode ? { coupon_code: couponCode } : {}),
      },
    });

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: order.keyId,
    });
  } catch (error) {
    console.error("[Razorpay Create Order Error]", error);
    const detail = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, message: `Razorpay error: ${detail}` },
      { status: 500 }
    );
  }
}
