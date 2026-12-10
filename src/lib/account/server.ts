import crypto from "node:crypto";
import dns from "node:dns";
import https from "node:https";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { httpsJsonRequest, resolveWordPressUrl } from "@/lib/razorpay/server";
import { buildWelcomeEmailHtml } from "./welcomeEmailTemplate";

dns.setDefaultResultOrder("ipv4first");

export const ACCOUNT_COOKIE_NAME = "pup_account_session";

export interface AccountSession {
  customerId: number;
  email: string;
  username: string;
  displayName: string;
  role: string;
  exp: number;
}

export interface WooAddress {
  first_name: string;
  last_name: string;
  company: string;
  address_1: string;
  address_2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email?: string;
  phone?: string;
}

export interface WooCustomer {
  id: number;
  date_created: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  username: string;
  billing: WooAddress;
  shipping: WooAddress;
  meta_data?: Array<{ id?: number; key: string; value: unknown }>;
}

export interface WooOrderLineItem {
  id: number;
  name: string;
  product_id: number;
  quantity: number;
  subtotal: string;
  total: string;
  price: number;
  meta_data?: Array<{
    id: number;
    key: string;
    value: unknown;
    display_key?: string;
    display_value?: unknown;
  }>;
}

export interface WooOrder {
  id: number;
  number: string;
  status: string;
  currency: string;
  currency_symbol?: string;
  date_created: string;
  discount_total: string;
  shipping_total: string;
  total: string;
  payment_method: string;
  payment_method_title: string;
  transaction_id?: string;
  customer_note?: string;
  billing: WooAddress;
  shipping: WooAddress;
  line_items: WooOrderLineItem[];
  coupon_lines?: Array<{ id: number; code: string; discount: string }>;
}

export interface WooDownload {
  download_id: string;
  download_url: string;
  product_id: number;
  product_name: string;
  download_name: string;
  order_id: number;
  downloads_remaining: string;
  access_expires: string;
  file?: { name: string; file: string };
}

function getSessionSecret(): string {
  return (
    process.env.ACCOUNT_SESSION_SECRET ||
    process.env.WC_CONSUMER_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    "pup-exports-dev-fallback-secret"
  ).trim();
}

function getWcAuthHeader(): string {
  const key = process.env.WC_CONSUMER_KEY?.trim();
  const secret = process.env.WC_CONSUMER_SECRET?.trim();
  if (!key || !secret) {
    throw new Error("Missing WooCommerce API credentials in environment.");
  }
  return `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}`;
}

export function createSessionToken(session: Omit<AccountSession, "exp">, days = 7): string {
  const payload: AccountSession = {
    ...session,
    exp: Date.now() + days * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AccountSession | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expected = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as AccountSession;
    if (!parsed?.customerId || Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAccountSession(): Promise<AccountSession | null> {
  const store = await cookies();
  return verifySessionToken(store.get(ACCOUNT_COOKIE_NAME)?.value);
}

export function attachSessionCookie(
  response: NextResponse,
  session: Omit<AccountSession, "exp">,
  rememberMe = true
): void {
  const days = rememberMe ? 30 : 1;
  const token = createSessionToken(session, days);
  response.cookies.set({
    name: ACCOUNT_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: days * 24 * 60 * 60,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set({
    name: ACCOUNT_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

function wpFormPost(
  targetUrl: string,
  formFields: Record<string, string>,
  extraHeaders: Record<string, string> = {}
): Promise<{ status: number; headers: Record<string, string | string[] | undefined>; body: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const body = new URLSearchParams(formFields).toString();
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 443,
        path: `${parsed.pathname}${parsed.search}`,
        method: "POST",
        family: 4,
        timeout: 25000,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Content-Length": String(Buffer.byteLength(body)),
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
          ...extraHeaders,
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode || 500,
            headers: res.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );
    req.on("timeout", () => req.destroy(new Error("WordPress auth request timed out.")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

export async function verifyWordPressLogin(
  usernameOrEmail: string,
  password: string
): Promise<boolean> {
  const wpUrl = resolveWordPressUrl();
  const res = await wpFormPost(
    `${wpUrl}/wp-login.php`,
    {
      log: usernameOrEmail.trim(),
      pwd: password,
      "wp-submit": "Log In",
      testcookie: "1",
    },
    {
      Cookie: "wordpress_test_cookie=WP%20Cookie%20check",
    }
  );

  const setCookies = res.headers["set-cookie"];
  const cookieList = Array.isArray(setCookies)
    ? setCookies
    : setCookies
      ? [setCookies]
      : [];

  const hasLoggedInCookie = cookieList.some((c) =>
    c.toLowerCase().includes("wordpress_logged_in_")
  );

  return res.status >= 300 && res.status < 400 && hasLoggedInCookie;
}

export async function triggerWordPressLostPassword(
  userLogin: string
): Promise<{ ok: boolean; message: string }> {
  const wpUrl = resolveWordPressUrl();
  const res = await wpFormPost(`${wpUrl}/wp-login.php?action=lostpassword`, {
    user_login: userLogin.trim(),
    "wp-submit": "Get New Password",
  });

  if (res.status >= 300 && res.status < 400) {
    return {
      ok: true,
      message:
        "Password reset email has been sent. Please check your inbox and follow the reset link.",
    };
  }

  if (res.body.toLowerCase().includes("no account with that username or email") ||
      res.body.toLowerCase().includes("invalid username")) {
    return {
      ok: false,
      message: "No account was found with that username or email address.",
    };
  }

  return {
    ok: true,
    message:
      "If an account matches that username or email address, password reset instructions have been sent.",
  };
}

function wcRequest(
  path: string,
  method: "GET" | "POST",
  bodyObj?: Record<string, unknown>,
  extraHeaders?: Record<string, string>
) {
  const wpUrl = resolveWordPressUrl();
  const auth = getWcAuthHeader();
  return httpsJsonRequest(`${wpUrl}/wp-json/wc/v3${path}`, {
    method,
    headers: {
      Authorization: auth,
      ...(bodyObj ? { "Content-Type": "application/json" } : {}),
      ...(extraHeaders || {}),
    },
    ...(bodyObj ? { body: JSON.stringify(bodyObj) } : {}),
  });
}

export async function wcPut(
  path: string,
  bodyObj: Record<string, unknown>
): Promise<{ status: number; body: string }> {
  const wpUrl = resolveWordPressUrl();
  const auth = getWcAuthHeader();
  const payload = JSON.stringify(bodyObj);

  return new Promise((resolve, reject) => {
    const parsed = new URL(`${wpUrl}/wp-json/wc/v3${path}`);
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 443,
        path: `${parsed.pathname}${parsed.search}`,
        method: "PUT",
        family: 4,
        timeout: 30000,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "Content-Length": String(Buffer.byteLength(payload)),
          "User-Agent": "PUPExports-NextApp/1.0",
          Authorization: auth,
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
    req.on("timeout", () => req.destroy(new Error("WooCommerce update timed out.")));
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

export async function findCustomerByIdentifier(
  identifier: string
): Promise<WooCustomer | null> {
  const clean = identifier.trim();
  if (!clean) return null;

  if (clean.includes("@")) {
    const byEmail = await wcRequest(
      `/customers?email=${encodeURIComponent(clean)}&role=all&per_page=10`,
      "GET"
    );
    if (byEmail.status >= 200 && byEmail.status < 300) {
      const list = JSON.parse(byEmail.body) as WooCustomer[];
      const exact = list.find(
        (c) => c.email.toLowerCase() === clean.toLowerCase()
      );
      return exact || null;
    }
  }

  const bySearch = await wcRequest(
    `/customers?search=${encodeURIComponent(clean)}&role=all&per_page=20`,
    "GET"
  );
  if (bySearch.status >= 200 && bySearch.status < 300) {
    const list = JSON.parse(bySearch.body) as WooCustomer[];
    const match = list.find(
      (c) =>
        c.username.toLowerCase() === clean.toLowerCase() ||
        c.email.toLowerCase() === clean.toLowerCase()
    );
    if (match) return match;
  }

  return null;
}

export async function fetchCustomerById(
  customerId: number
): Promise<WooCustomer | null> {
  const res = await wcRequest(`/customers/${customerId}`, "GET");
  if (res.status < 200 || res.status >= 300) return null;
  return JSON.parse(res.body) as WooCustomer;
}

export interface SetPasswordPayload {
  customerId: number;
  email: string;
  username: string;
  exp: number;
}

export function createSetPasswordToken(
  payload: Omit<SetPasswordPayload, "exp">,
  hours = 24
): string {
  const data: SetPasswordPayload = {
    ...payload,
    exp: Date.now() + hours * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(data)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(`setpwd:${encoded}`)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySetPasswordToken(
  token: string | undefined
): SetPasswordPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expected = crypto
    .createHmac("sha256", getSessionSecret())
    .update(`setpwd:${encoded}`)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SetPasswordPayload;
    if (!parsed?.customerId || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export interface CheckoutBillingInput {
  firstName?: string;
  lastName?: string;
  company?: string;
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  postcode?: string;
  country?: string;
  email?: string;
  phone?: string;
}

export async function generateUniqueUsername(email: string): Promise<string> {
  const baseHandle =
    email
      .split("@")[0]
      .replace(/[^a-zA-Z0-9._-]/g, "")
      .toLowerCase() || "tradeuser";
  const existingByUser = await findCustomerByIdentifier(baseHandle);
  return existingByUser
    ? `${baseHandle}.${Math.floor(100 + Math.random() * 900)}`
    : baseHandle;
}

export async function createWooCustomer(input: {
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  password?: string;
  company?: string;
  phone?: string;
  billingAddress?: Partial<WooAddress>;
  shippingAddress?: Partial<WooAddress>;
  metaData?: Array<{ key: string; value: string }>;
}): Promise<{ ok: true; customer: WooCustomer } | { ok: false; error: string }> {
  const first = (input.firstName || "").trim();
  const last = (input.lastName || "").trim();
  const email = input.email.trim();

  const payload: Record<string, unknown> = {
    email,
    username: input.username.trim(),
    first_name: first,
    last_name: last,
    billing: {
      first_name: first,
      last_name: last,
      company: input.company?.trim() || "",
      address_1: "",
      address_2: "",
      city: "",
      state: "",
      postcode: "",
      country: "IN",
      email,
      phone: input.phone?.trim() || "",
      ...(input.billingAddress || {}),
    },
    shipping: {
      first_name: first,
      last_name: last,
      company: input.company?.trim() || "",
      address_1: "",
      address_2: "",
      city: "",
      state: "",
      postcode: "",
      country: "IN",
      ...(input.shippingAddress || {}),
    },
  };

  if (input.password) {
    payload.password = input.password;
  }
  if (input.metaData?.length) {
    payload.meta_data = input.metaData;
  }

  const res = await wcRequest("/customers", "POST", payload, {
    "X-PUP-Skip-WC-Email": "1",
  });

  if (res.status >= 200 && res.status < 300) {
    return { ok: true, customer: JSON.parse(res.body) as WooCustomer };
  }

  try {
    const err = JSON.parse(res.body) as { message?: string };
    return {
      ok: false,
      error: err.message?.replace(/<[^>]+>/g, "") || "Unable to create account.",
    };
  } catch {
    return { ok: false, error: "Unable to create account." };
  }
}

export async function ensureCustomerForOrder(
  billing: CheckoutBillingInput | undefined,
  originUrl?: string
): Promise<number | null> {
  const email = String(billing?.email || "").trim().toLowerCase();
  const firstName = String(billing?.firstName || "").trim();
  const lastName = String(billing?.lastName || "").trim();
  const company = String(billing?.company || "").trim();
  const countryCode =
    billing?.country === "India" || !billing?.country
      ? "IN"
      : billing.country;

  const billingObj: WooAddress = {
    first_name: firstName,
    last_name: lastName,
    company,
    address_1: String(billing?.address1 || "").trim(),
    address_2: String(billing?.address2 || "").trim(),
    city: String(billing?.city || "").trim(),
    state: String(billing?.state || "").trim(),
    postcode: String(billing?.postcode || "").trim(),
    country: countryCode,
    email,
    phone: String(billing?.phone || "").trim(),
  };

  const shippingObj: WooAddress = {
    first_name: firstName,
    last_name: lastName,
    company,
    address_1: billingObj.address_1,
    address_2: billingObj.address_2,
    city: billingObj.city,
    state: billingObj.state,
    postcode: billingObj.postcode,
    country: countryCode,
  };

  try {
    // 1. Prefer the logged-in customer session if signed in
    const session = await getAccountSession();
    if (session?.customerId) {
      await wcPut(`/customers/${session.customerId}`, {
        ...(firstName ? { first_name: firstName } : {}),
        ...(lastName ? { last_name: lastName } : {}),
        billing: billingObj,
        shipping: shippingObj,
      }).catch(() => {});
      return session.customerId;
    }

    if (!email || !email.includes("@")) {
      return null;
    }

    // 2. Match existing WordPress customer by billing email & sync their address
    const existing = await findCustomerByIdentifier(email);
    if (existing?.id) {
      await wcPut(`/customers/${existing.id}`, {
        ...(firstName && !existing.first_name ? { first_name: firstName } : {}),
        ...(lastName && !existing.last_name ? { last_name: lastName } : {}),
        billing: {
          ...billingObj,
          email: existing.email || email,
        },
        shipping: shippingObj,
      }).catch(() => {});
      return existing.id;
    }

    // 3. Auto-create WordPress customer for guest order & send set-password link
    const username = await generateUniqueUsername(email);
    const created = await createWooCustomer({
      email,
      username,
      firstName,
      lastName,
      company,
      phone: billingObj.phone,
      billingAddress: billingObj,
      shippingAddress: shippingObj,
      metaData: [{ key: "_pup_needs_password_setup", value: "1" }],
    });

    if (!created.ok) {
      return null;
    }

    const cleanOrigin = (
      originUrl ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://pupexports.com"
    ).replace(/\/+$/, "");

    const token = createSetPasswordToken({
      customerId: created.customer.id,
      email: created.customer.email,
      username: created.customer.username,
    });

    const html = buildWelcomeEmailHtml({
      username: created.customer.username,
      setPasswordUrl: `${cleanOrigin}/my-account/set-password?token=${encodeURIComponent(token)}`,
      myAccountUrl: `${cleanOrigin}/my-account`,
      siteUrl: cleanOrigin,
    });

    await sendWelcomeEmailViaWordPress({
      email: created.customer.email,
      username: created.customer.username,
      subject: "Your PUP Exports Pvt Ltd account has been created!",
      html,
    });

    return created.customer.id;
  } catch {
    return null;
  }
}

export async function sendWelcomeEmailViaWordPress(input: {
  email: string;
  username: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  const wpUrl = resolveWordPressUrl();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (process.env.WP_ENQUIRY_SECRET) {
    headers["X-PUP-Enquiry-Secret"] = process.env.WP_ENQUIRY_SECRET;
  }

  try {
    const res = await httpsJsonRequest(
      `${wpUrl}/wp-json/pup-enquiries/v1/welcome-email`,
      {
        method: "POST",
        headers,
        body: JSON.stringify(input),
        timeoutMs: 20000,
      }
    );
    return res.status >= 200 && res.status < 300;
  } catch {
    return false;
  }
}

export async function fetchCustomerOrders(
  customerId: number,
  email?: string
): Promise<WooOrder[]> {
  const byCustomer = await wcRequest(
    `/orders?customer=${customerId}&per_page=50`,
    "GET"
  );
  const orders: WooOrder[] =
    byCustomer.status >= 200 && byCustomer.status < 300
      ? (JSON.parse(byCustomer.body) as WooOrder[])
      : [];

  if (email && email.includes("@")) {
    const bySearch = await wcRequest(
      `/orders?search=${encodeURIComponent(email)}&per_page=30`,
      "GET"
    );
    if (bySearch.status >= 200 && bySearch.status < 300) {
      const searchList = JSON.parse(bySearch.body) as WooOrder[];
      const seen = new Set(orders.map((o) => o.id));
      for (const order of searchList) {
        if (
          !seen.has(order.id) &&
          order.billing?.email?.toLowerCase() === email.toLowerCase()
        ) {
          orders.push(order);
          seen.add(order.id);
        }
      }
    }
  }

  return orders.sort(
    (a, b) =>
      new Date(b.date_created).getTime() - new Date(a.date_created).getTime()
  );
}

export async function fetchCustomerDownloads(
  customerId: number
): Promise<WooDownload[]> {
  const res = await wcRequest(`/customers/${customerId}/downloads`, "GET");
  if (res.status < 200 || res.status >= 300) return [];
  return JSON.parse(res.body) as WooDownload[];
}
