import crypto from "node:crypto";
import dns from "node:dns";
import https from "node:https";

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

export function httpsJsonRequest(
  targetUrl: string,
  options: {
    method: "GET" | "POST";
    headers?: Record<string, string>;
    body?: string;
    timeoutMs?: number;
  }
): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const bodyStr = options.body || "";
    const headers: Record<string, string> = {
      Accept: "application/json",
      "User-Agent": "PUPExports-NextApp/1.0",
      ...(options.headers || {}),
    };

    if (options.method === "POST") {
      headers["Content-Length"] = String(Buffer.byteLength(bodyStr));
    }

    const req = https.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 443,
        path: `${parsed.pathname}${parsed.search}`,
        method: options.method,
        family: 4,
        timeout: options.timeoutMs ?? 30000,
        headers,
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
      req.destroy(new Error("Request timed out."));
    });
    req.on("error", reject);
    if (options.method === "POST" && bodyStr) {
      req.write(bodyStr);
    }
    req.end();
  });
}

export async function getRazorpayCredentials(): Promise<{
  keyId: string;
  keySecret: string;
}> {
  const envKeyId = process.env.RAZORPAY_KEY_ID?.trim();
  const envKeySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  if (envKeyId && envKeySecret) {
    return { keyId: envKeyId, keySecret: envKeySecret };
  }

  const wcKey = process.env.WC_CONSUMER_KEY?.trim();
  const wcSecret = process.env.WC_CONSUMER_SECRET?.trim();
  if (!wcKey || !wcSecret) {
    throw new Error(
      "Missing RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET in .env.local."
    );
  }

  const wpUrl = resolveWordPressUrl();
  const wcAuth = Buffer.from(`${wcKey}:${wcSecret}`).toString("base64");
  const res = await httpsJsonRequest(
    `${wpUrl}/wp-json/wc/v3/payment_gateways/razorpay`,
    {
      method: "GET",
      headers: { Authorization: `Basic ${wcAuth}` },
    }
  );

  if (res.status < 200 || res.status >= 300) {
    throw new Error("Unable to fetch Razorpay gateway settings from WordPress.");
  }

  const data = JSON.parse(res.body) as {
    settings?: {
      key_id?: { value?: string };
      key_secret?: { value?: string };
    };
  };

  const keyId = data.settings?.key_id?.value?.trim();
  const keySecret = data.settings?.key_secret?.value?.trim();

  if (!keyId || !keySecret) {
    throw new Error("Razorpay keys are not configured.");
  }

  return { keyId, keySecret };
}

export async function createRazorpayOrder(params: {
  amountPaise: number;
  currency: string;
  receipt: string;
  notes?: Record<string, string>;
}): Promise<{
  id: string;
  amount: number;
  currency: string;
  status: string;
  keyId: string;
}> {
  const { keyId, keySecret } = await getRazorpayCredentials();
  const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

  const payload = JSON.stringify({
    amount: params.amountPaise,
    currency: params.currency,
    receipt: params.receipt,
    notes: params.notes || {},
  });

  const res = await httpsJsonRequest("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${auth}`,
    },
    body: payload,
  });

  const parsed = JSON.parse(res.body);
  if (res.status < 200 || res.status >= 300 || !parsed?.id) {
    throw new Error(
      parsed?.error?.description || "Failed to create Razorpay order."
    );
  }

  return {
    id: parsed.id,
    amount: parsed.amount,
    currency: parsed.currency,
    status: parsed.status,
    keyId,
  };
}

export function verifyRazorpaySignature(params: {
  orderId: string;
  paymentId: string;
  signature: string;
  keySecret: string;
}): boolean {
  const expected = crypto
    .createHmac("sha256", params.keySecret)
    .update(`${params.orderId}|${params.paymentId}`)
    .digest("hex");

  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(params.signature, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export { resolveWordPressUrl };
