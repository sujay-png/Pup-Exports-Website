import { httpsJsonRequest, resolveWordPressUrl } from "@/lib/razorpay/server";

export interface WCCouponRecord {
  id: number;
  code: string;
  amount: string;
  status: string;
  discount_type: "percent" | "fixed_cart" | "fixed_product" | string;
  date_expires_gmt: string | null;
  usage_count: number;
  usage_limit: number | null;
  product_ids: number[];
  excluded_product_ids: number[];
  minimum_amount: string;
  maximum_amount: string;
}

export interface AppliedCouponResult {
  id: number;
  code: string;
  discountType: string;
  rawAmount: number;
  discountAmount: number;
}

export async function validateWooCoupon(
  rawCode: string,
  items: { id: number; quantity: number; unitRate: number }[]
): Promise<{ ok: true; coupon: AppliedCouponResult } | { ok: false; error: string }> {
  const code = rawCode.trim();
  if (!code) {
    return { ok: false, error: "Please enter a coupon code." };
  }

  const wcKey = process.env.WC_CONSUMER_KEY?.trim();
  const wcSecret = process.env.WC_CONSUMER_SECRET?.trim();
  if (!wcKey || !wcSecret) {
    return {
      ok: false,
      error: "WooCommerce API keys are required to validate coupons.",
    };
  }

  const wpUrl = resolveWordPressUrl();
  const auth = Buffer.from(`${wcKey}:${wcSecret}`).toString("base64");
  const res = await httpsJsonRequest(
    `${wpUrl}/wp-json/wc/v3/coupons?code=${encodeURIComponent(code)}`,
    {
      method: "GET",
      headers: { Authorization: `Basic ${auth}` },
    }
  );

  if (res.status < 200 || res.status >= 300) {
    return { ok: false, error: "Unable to validate coupon right now." };
  }

  const list = JSON.parse(res.body) as WCCouponRecord[];
  const coupon = list?.[0];

  if (!coupon || coupon.status !== "publish") {
    return { ok: false, error: `Coupon "${code}" does not exist.` };
  }

  if (coupon.date_expires_gmt) {
    const expiresAt = new Date(`${coupon.date_expires_gmt}Z`).getTime();
    if (!Number.isNaN(expiresAt) && Date.now() > expiresAt) {
      return { ok: false, error: `Coupon "${coupon.code}" has expired.` };
    }
  }

  if (
    coupon.usage_limit !== null &&
    coupon.usage_count >= coupon.usage_limit
  ) {
    return {
      ok: false,
      error: `Coupon "${coupon.code}" usage limit has been reached.`,
    };
  }

  const subtotal = items.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.unitRate) || 0),
    0
  );

  const minAmt = Number.parseFloat(coupon.minimum_amount || "0") || 0;
  const maxAmt = Number.parseFloat(coupon.maximum_amount || "0") || 0;

  if (minAmt > 0 && subtotal < minAmt) {
    return {
      ok: false,
      error: `Minimum spend for coupon "${coupon.code}" is ₹${minAmt.toFixed(2)}.`,
    };
  }

  if (maxAmt > 0 && subtotal > maxAmt) {
    return {
      ok: false,
      error: `Maximum spend for coupon "${coupon.code}" is ₹${maxAmt.toFixed(2)}.`,
    };
  }

  const eligibleItems = items.filter((item) => {
    if (coupon.excluded_product_ids?.includes(item.id)) return false;
    if (
      coupon.product_ids?.length > 0 &&
      !coupon.product_ids.includes(item.id)
    ) {
      return false;
    }
    return true;
  });

  if (eligibleItems.length === 0) {
    return {
      ok: false,
      error: `Coupon "${coupon.code}" is not applicable to the items in your basket.`,
    };
  }

  const eligibleSubtotal = eligibleItems.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.unitRate) || 0),
    0
  );
  const eligibleQty = eligibleItems.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );

  const rawAmount = Number.parseFloat(coupon.amount || "0") || 0;
  let discountAmount = 0;

  if (coupon.discount_type === "percent") {
    discountAmount = (eligibleSubtotal * rawAmount) / 100;
  } else if (coupon.discount_type === "fixed_product") {
    discountAmount = rawAmount * eligibleQty;
  } else {
    // fixed_cart or default
    discountAmount = rawAmount;
  }

  discountAmount = Math.min(
    subtotal,
    Math.max(0, Math.round(discountAmount * 100) / 100)
  );

  return {
    ok: true,
    coupon: {
      id: coupon.id,
      code: coupon.code,
      discountType: coupon.discount_type,
      rawAmount,
      discountAmount,
    },
  };
}
