import dns from "node:dns";
import https from "node:https";
import { NextResponse } from "next/server";
import { saveWooCommerceOrder } from "@/lib/wordpress/orders";
import { validateWooCoupon } from "@/lib/wordpress/coupons";

dns.setDefaultResultOrder("ipv4first");

function resolveWordPressUrl(): string {
  const raw = (
    process.env.WORDPRESS_URL ||
    process.env.NEXT_PUBLIC_WORDPRESS_URL ||
    "https://pupexports.com"
  )
    .trim()
    .replace(/^["']+|["';]+$/g, "")
    .replace(/\/+$/, "");

  try {
    return new URL(raw).toString().replace(/\/+$/, "");
  } catch {
    return "https://pupexports.com";
  }
}

const WORDPRESS_URL = resolveWordPressUrl();

function postJsonIPv4(
  targetUrl: string,
  headers: Record<string, string>,
  payload: string
): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 443,
        path: `${parsed.pathname}${parsed.search}`,
        method: "POST",
        family: 4,
        timeout: 45000,
        headers: {
          ...headers,
          "Content-Length": Buffer.byteLength(payload),
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode || 500,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error("WordPress checkout request timed out."));
    });
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const billing = body?.billing;
    const items = Array.isArray(body?.items) ? body.items : [];

    if (!billing?.firstName || !billing?.lastName || !billing?.email) {
      return NextResponse.json(
        { success: false, message: "Full name and email address are required." },
        { status: 400 }
      );
    }

    if (items.length === 0) {
      return NextResponse.json(
        { success: false, message: "Your basket is empty." },
        { status: 400 }
      );
    }

    const fullName = `${billing.firstName} ${billing.lastName}`.trim();
    const currency = items[0]?.currency || "₹";
    const subtotal = items.reduce(
      (sum: number, item: { quantity?: number; unitRate?: number }) =>
        sum + (item.quantity || 0) * (item.unitRate || 0),
      0
    );

    const couponCode =
      typeof body?.couponCode === "string" ? body.couponCode.trim() : "";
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
      billing.address1,
      billing.address2,
      `${billing.city}, ${billing.state} ${billing.postcode}`,
      billing.country,
    ]
      .filter(Boolean)
      .join(", ");

    const isZeroTotal = finalTotal <= 0;
    const message = [
      `Order Summary (${currency}${finalTotal.toFixed(2)})`,
      couponCode
        ? `Coupon (${couponCode}): -${currency}${discountAmount.toFixed(2)}`
        : "",
      itemLines,
      "",
      `Payment Method: ${
        isZeroTotal
          ? "100% Coupon Discount (No Payment Required)"
          : body.paymentMethod === "cod"
            ? "Cash on Delivery / Trade Invoice"
            : "Online Payment (Razorpay)"
      }`,
      `Billing Address: ${addressBlock}`,
      billing.gst ? `GST / Tax ID: ${billing.gst}` : "",
      body.orderNotes ? `Order Notes: ${body.orderNotes}` : "",
    ]
      .filter((line) => line !== "")
      .join("\n");

    // 1. Ensure customer record exists in WordPress & attach customer_id to order
    const originUrl = request.headers.get("origin") || undefined;
    const wcOrderId = await saveWooCommerceOrder({
      billing,
      items,
      status: "processing",
      paymentMethod: isZeroTotal ? "free" : body.paymentMethod || "cod",
      paymentMethodTitle: isZeroTotal
        ? "100% Coupon Discount"
        : body.paymentMethod === "cod"
          ? "Cash on Delivery / Trade Invoice"
          : "Razorpay / Online Payment",
      setPaid: isZeroTotal,
      ...(couponCode ? { couponCode } : {}),
      customerNote: body.orderNotes || "",
      originUrl,
    });

    // 2. Always record in WordPress Enquiries & trigger email notification
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "PUPExports-NextApp/1.0",
    };
    if (process.env.WP_ENQUIRY_SECRET) {
      headers["X-PUP-Enquiry-Secret"] = process.env.WP_ENQUIRY_SECRET;
    }

    const enquiryPayload = JSON.stringify({
      form_type: "contact",
      name: fullName,
      company: billing.company || "",
      email: billing.email,
      phone: billing.phone || "",
      subject: wcOrderId
        ? `Checkout Order #${wcOrderId} (${currency}${finalTotal.toFixed(2)})`
        : `Checkout Order (${currency}${finalTotal.toFixed(2)})`,
      message,
      source_url: body.sourceUrl || "",
    });

    const wpRes = await postJsonIPv4(
      `${WORDPRESS_URL}/wp-json/pup-enquiries/v1/submit`,
      headers,
      enquiryPayload
    );

    let enquiryData: { id?: number; message?: string } | null = null;
    try {
      enquiryData = JSON.parse(wpRes.body);
    } catch {
      enquiryData = null;
    }

    if (!wcOrderId && (wpRes.status < 200 || wpRes.status >= 300)) {
      return NextResponse.json(
        {
          success: false,
          message:
            enquiryData?.message ||
            "Could not submit checkout order. Please try again.",
        },
        { status: wpRes.status }
      );
    }

    return NextResponse.json({
      success: true,
      orderId: wcOrderId || enquiryData?.id || Date.now(),
      message: "Order placed successfully.",
    });
  } catch (error) {
    console.error("[Checkout API Error]", error);
    const detail = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, message: `Unable to place order (${detail}).` },
      { status: 500 }
    );
  }
}
