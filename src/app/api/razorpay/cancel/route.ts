import { NextResponse } from "next/server";
import { saveWooCommerceOrder } from "@/lib/wordpress/orders";
import { httpsJsonRequest, resolveWordPressUrl } from "@/lib/razorpay/server";
import { validateWooCoupon } from "@/lib/wordpress/coupons";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const billing = body?.billing;
    const items = Array.isArray(body?.items) ? body.items : [];
    const razorpayOrderId = String(body?.razorpayOrderId || "");
    const reason = body?.reason === "failed" ? "failed" : "cancelled";
    const errorDescription = String(body?.errorDescription || "").trim();
    const existingWcOrderId = body?.existingWcOrderId
      ? Number(body.existingWcOrderId)
      : null;

    if (items.length === 0) {
      return NextResponse.json(
        { success: false, message: "Your basket is empty." },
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

    const rawCouponCode = String(body?.couponCode || "").trim();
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

    const paymentMethodTitle =
      reason === "failed"
        ? "Razorpay (Payment Failed)"
        : "Razorpay (Payment Cancelled)";

    const noteParts = [
      body?.orderNotes ? String(body.orderNotes).trim() : "",
      `Razorpay Payment ${reason === "failed" ? "Failed" : "Cancelled"}`,
      razorpayOrderId ? `Razorpay Order ID: ${razorpayOrderId}` : "",
      errorDescription ? `Reason: ${errorDescription}` : "",
    ].filter(Boolean);

    const originUrl = request.headers.get("origin") || undefined;
    const wcOrderId = await saveWooCommerceOrder({
      existingOrderId: existingWcOrderId,
      billing,
      items,
      status: "processing",
      paymentMethod: "razorpay",
      paymentMethodTitle,
      setPaid: false,
      ...(razorpayOrderId ? { transactionId: razorpayOrderId } : {}),
      ...(couponCode ? { couponCode } : {}),
      customerNote: noteParts.join(" | "),
      originUrl,
    });

    // Log unpaid attempt in Enquiries if email is provided
    if (billing?.email) {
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

      const message = [
        `${paymentMethodTitle} (${currency}${finalTotal.toFixed(2)})`,
        razorpayOrderId ? `Razorpay Order ID: ${razorpayOrderId}` : "",
        errorDescription ? `Reason: ${errorDescription}` : "",
        couponCode
          ? `Coupon (${couponCode}): -${currency}${discountAmount.toFixed(2)}`
          : "",
        "",
        itemLines,
      ]
        .filter((line) => line !== "")
        .join("\n");

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (process.env.WP_ENQUIRY_SECRET) {
        headers["X-PUP-Enquiry-Secret"] = process.env.WP_ENQUIRY_SECRET;
      }

      await httpsJsonRequest(`${wpUrl}/wp-json/pup-enquiries/v1/submit`, {
        method: "POST",
        timeoutMs: 25000,
        headers,
        body: JSON.stringify({
          form_type: "contact",
          name: fullName || billing.email,
          company: billing?.company || "",
          email: billing.email,
          phone: billing?.phone || "",
          subject: wcOrderId
            ? `${paymentMethodTitle} Order #${wcOrderId} (${currency}${finalTotal.toFixed(2)})`
            : `${paymentMethodTitle} (${currency}${finalTotal.toFixed(2)})`,
          message,
          source_url: body?.sourceUrl || "",
        }),
      }).catch(() => {});
    }

    return NextResponse.json({
      success: true,
      orderId: wcOrderId,
      status: "processing",
    });
  } catch (error) {
    console.error("[Razorpay Cancel Order Error]", error);
    return NextResponse.json(
      { success: false, message: "Unable to record cancelled order." },
      { status: 500 }
    );
  }
}
