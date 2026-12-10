import { NextResponse } from "next/server";
import { saveWooCommerceOrder } from "@/lib/wordpress/orders";
import {
  getRazorpayCredentials,
  httpsJsonRequest,
  resolveWordPressUrl,
  verifyRazorpaySignature,
} from "@/lib/razorpay/server";
import { validateWooCoupon } from "@/lib/wordpress/coupons";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const orderId = String(body?.razorpay_order_id || "");
    const paymentId = String(body?.razorpay_payment_id || "");
    const signature = String(body?.razorpay_signature || "");
    const billing = body?.billing;
    const items = Array.isArray(body?.items) ? body.items : [];

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { success: false, message: "Missing Razorpay payment verification fields." },
        { status: 400 }
      );
    }

    const { keySecret } = await getRazorpayCredentials();
    const isValid = verifyRazorpaySignature({
      orderId,
      paymentId,
      signature,
      keySecret,
    });

    if (!isValid) {
      return NextResponse.json(
        { success: false, message: "Invalid Razorpay payment signature." },
        { status: 400 }
      );
    }

    const wpUrl = resolveWordPressUrl();
    const fullName = `${billing?.firstName || ""} ${billing?.lastName || ""}`.trim();
    const currency = items[0]?.currency || "₹";
    const subtotal = items.reduce(
      (sum: number, item: { quantity?: number; unitRate?: number }) =>
        sum + (item.quantity || 0) * (item.unitRate || 0),
      0
    );
    const rawCouponCode = String(body?.couponCode || billing?.couponCode || "").trim();
    let couponCode = "";
    let discountAmount = 0;
    if (rawCouponCode) {
      const couponResult = await validateWooCoupon(rawCouponCode, items);
      if (couponResult.ok) {
        couponCode = couponResult.coupon.code;
        discountAmount = couponResult.coupon.discountAmount;
      }
    }
    const finalTotal = Math.max(0, subtotal - discountAmount);

    const itemLines = items
      .map(
        (item: {
          name: string;
          quantity: number;
          unitRate: number;
          currency?: string;
          selectedOptions?: Record<string, string>;
        }) => {
          const opts = item.selectedOptions
            ? Object.entries(item.selectedOptions)
                .map(([k, v]) => `${k}: ${v}`)
                .join(", ")
            : "";
          return `- ${item.name}${opts ? ` (${opts})` : ""} × ${item.quantity} @ ${item.currency || currency}${(item.unitRate || 0).toFixed(2)}`;
        }
      )
      .join("\n");

    const addressBlock = [
      billing?.address1,
      billing?.address2,
      `${billing?.city || ""}, ${billing?.state || ""} ${billing?.postcode || ""}`.trim(),
      billing?.country,
    ]
      .filter(Boolean)
      .join(", ");

    const message = [
      `Razorpay Paid Order (${currency}${finalTotal.toFixed(2)})`,
      `Razorpay Payment ID: ${paymentId}`,
      `Razorpay Order ID: ${orderId}`,
      couponCode
        ? `Coupon (${couponCode}): -${currency}${discountAmount.toFixed(2)}`
        : "",
      "",
      itemLines,
      "",
      `Billing Address: ${addressBlock}`,
      billing?.gst ? `GST / Tax ID: ${billing.gst}` : "",
      body?.orderNotes ? `Order Notes: ${body.orderNotes}` : "",
    ]
      .filter((line) => line !== "")
      .join("\n");

    // 1. Ensure WordPress customer exists & create/update paid WooCommerce Order
    const originUrl = request.headers.get("origin") || undefined;
    const existingWcOrderId = body?.existingWcOrderId
      ? Number(body.existingWcOrderId)
      : null;
    const wcOrderId = await saveWooCommerceOrder({
      existingOrderId: existingWcOrderId,
      billing,
      items,
      status: "processing",
      paymentMethod: "razorpay",
      paymentMethodTitle: "Razorpay",
      setPaid: true,
      transactionId: paymentId,
      ...(couponCode ? { couponCode } : {}),
      customerNote: `${body?.orderNotes ? `${body.orderNotes} | ` : ""}Razorpay Payment: ${paymentId}`,
      originUrl,
    });

    // 2. Always log paid order in WordPress Enquiries & notify admin email
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (process.env.WP_ENQUIRY_SECRET) {
      headers["X-PUP-Enquiry-Secret"] = process.env.WP_ENQUIRY_SECRET;
    }

    const wpRes = await httpsJsonRequest(
      `${wpUrl}/wp-json/pup-enquiries/v1/submit`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          form_type: "contact",
          name: fullName || billing?.email || "Customer",
          company: billing?.company || "",
          email: billing?.email || "",
          phone: billing?.phone || "",
          subject: wcOrderId
            ? `Razorpay Order #${wcOrderId} (${currency}${finalTotal.toFixed(2)})`
            : `Razorpay Order ${paymentId} (${currency}${finalTotal.toFixed(2)})`,
          message,
          source_url: body?.sourceUrl || "",
        }),
      }
    );

    let enquiryData: { id?: number } | null = null;
    try {
      enquiryData = JSON.parse(wpRes.body);
    } catch {
      enquiryData = null;
    }

    return NextResponse.json({
      success: true,
      orderId: wcOrderId || enquiryData?.id || Date.now(),
      paymentId,
      razorpayOrderId: orderId,
    });
  } catch (error) {
    console.error("[Razorpay Verify Error]", error);
    const detail = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, message: `Payment verification failed: ${detail}` },
      { status: 500 }
    );
  }
}
