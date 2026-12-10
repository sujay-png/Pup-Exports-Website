import {
  ensureCustomerForOrder,
  wcPut,
  type CheckoutBillingInput,
} from "@/lib/account/server";
import { httpsJsonRequest, resolveWordPressUrl } from "@/lib/razorpay/server";

export interface SaveWooOrderItemInput {
  id: number;
  quantity: number;
  selectedOptions?: Record<string, string>;
}

export interface SaveWooOrderInput {
  existingOrderId?: number | null;
  billing?: CheckoutBillingInput;
  items: SaveWooOrderItemInput[];
  status?: string;
  paymentMethod: string;
  paymentMethodTitle: string;
  setPaid: boolean;
  transactionId?: string;
  couponCode?: string;
  customerNote?: string;
  originUrl?: string;
}

function getWcAuthHeader(): string {
  const key = process.env.WC_CONSUMER_KEY?.trim();
  const secret = process.env.WC_CONSUMER_SECRET?.trim();
  if (!key || !secret) {
    throw new Error("Missing WooCommerce API credentials in environment.");
  }
  return `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}`;
}

/**
 * Create or update a WooCommerce order linked to the customer email/profile.
 */
export async function saveWooCommerceOrder(
  input: SaveWooOrderInput
): Promise<number | null> {
  if (!process.env.WC_CONSUMER_KEY || !process.env.WC_CONSUMER_SECRET) {
    return null;
  }

  try {
    const wcCustomerId = await ensureCustomerForOrder(
      input.billing,
      input.originUrl
    );
    const country =
      input.billing?.country === "India" || !input.billing?.country
        ? "IN"
        : input.billing.country;

    const payloadObj: Record<string, unknown> = {
      ...(wcCustomerId ? { customer_id: wcCustomerId } : {}),
      status: input.status || "processing",
      payment_method: input.paymentMethod,
      payment_method_title: input.paymentMethodTitle,
      set_paid: input.setPaid,
      ...(input.transactionId ? { transaction_id: input.transactionId } : {}),
      billing: {
        first_name: input.billing?.firstName || "",
        last_name: input.billing?.lastName || "",
        company: input.billing?.company || "",
        address_1: input.billing?.address1 || "",
        address_2: input.billing?.address2 || "",
        city: input.billing?.city || "",
        state: input.billing?.state || "",
        postcode: input.billing?.postcode || "",
        country,
        email: input.billing?.email || "",
        phone: input.billing?.phone || "",
      },
      shipping: {
        first_name: input.billing?.firstName || "",
        last_name: input.billing?.lastName || "",
        company: input.billing?.company || "",
        address_1: input.billing?.address1 || "",
        address_2: input.billing?.address2 || "",
        city: input.billing?.city || "",
        state: input.billing?.state || "",
        postcode: input.billing?.postcode || "",
        country,
      },
      customer_note: input.customerNote || "",
    };

    if (input.existingOrderId && Number.isFinite(input.existingOrderId)) {
      const updateRes = await wcPut(`/orders/${input.existingOrderId}`, {
        status: input.status || "processing",
        payment_method: input.paymentMethod,
        payment_method_title: input.paymentMethodTitle,
        set_paid: input.setPaid,
        ...(input.transactionId ? { transaction_id: input.transactionId } : {}),
        ...(input.customerNote ? { customer_note: input.customerNote } : {}),
      });
      if (updateRes.status >= 200 && updateRes.status < 300) {
        const parsed = JSON.parse(updateRes.body) as { id?: number };
        if (parsed?.id) return parsed.id;
      }
    }

    payloadObj.line_items = input.items.map((item) => ({
      product_id: item.id,
      quantity: item.quantity,
      ...(item.selectedOptions && Object.keys(item.selectedOptions).length > 0
        ? {
            meta_data: Object.entries(item.selectedOptions).map(
              ([key, value]) => ({ key, value })
            ),
          }
        : {}),
    }));

    if (input.couponCode) {
      payloadObj.coupon_lines = [{ code: input.couponCode }];
    }

    const wpUrl = resolveWordPressUrl();
    const createRes = await httpsJsonRequest(`${wpUrl}/wp-json/wc/v3/orders`, {
      method: "POST",
      timeoutMs: 45000,
      headers: {
        "Content-Type": "application/json",
        Authorization: getWcAuthHeader(),
      },
      body: JSON.stringify(payloadObj),
    });

    if (createRes.status >= 200 && createRes.status < 300) {
      const parsed = JSON.parse(createRes.body) as { id?: number };
      return parsed?.id || null;
    }

    console.error(
      "[WC Order Save Error]",
      createRes.status,
      createRes.body.slice(0, 500)
    );
    return null;
  } catch (err) {
    console.error("[WC Order Save Exception]", err);
    return null;
  }
}
