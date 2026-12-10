import dns from "node:dns";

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

function getWooCommerceAuthHeader(): string | null {
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;

  if (!consumerKey || !consumerSecret) {
    return null;
  }

  const credentials = Buffer.from(`${consumerKey}:${consumerSecret}`).toString(
    "base64"
  );
  return `Basic ${credentials}`;
}

export async function wpFetch<T>(
  endpoint: string,
  options?: {
    revalidate?: number | false;
    tags?: string[];
     auth?: boolean;
  }
): Promise<T | null> {
  const url = `${WORDPRESS_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  const useAuth = options?.auth !== false;

  const authHeader = useAuth ? getWooCommerceAuthHeader() : null;
  if (useAuth && !authHeader) {
    console.warn(
      "[WP Fetch Warning] Missing WC_CONSUMER_KEY or WC_CONSUMER_SECRET in .env.local for WooCommerce REST API v3."
    );
    return null;
  }

   try {
    const headers: Record<string, string> = {
      "User-Agent": "PUPExports-NextApp/1.0",
      Accept: "application/json",
    };
    if (authHeader) {
      headers.Authorization = authHeader;
    }
    const res = await fetch(url, {
      headers,
      next: {
        revalidate:
          options?.revalidate !== undefined ? options.revalidate : 3600,
        tags: options?.tags,
      },
    });
    if (!res.ok) {
      console.error(`[WP Fetch Error] ${res.status} ${res.statusText} for ${url}`);
      return null;
    }

    return (await res.json()) as T;
  } catch (error) {
    console.error(`[WP Fetch Exception] Failed to fetch ${url}:`, error);
    return null;
  }
}
