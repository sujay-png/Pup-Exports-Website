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

export interface WPResponseMeta {
  total: number | null;
  totalPages: number | null;
}

export interface WPFetchOptions {
  revalidate?: number | false;
  tags?: string[];
  auth?: boolean;
}

function parseHeaderInt(value: string | null): number | null {
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export async function wpFetchWithMeta<T>(
  endpoint: string,
  options?: WPFetchOptions
): Promise<{ data: T; meta: WPResponseMeta } | null> {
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

    const data = (await res.json()) as T;
    return {
      data,
      meta: {
        total: parseHeaderInt(res.headers.get("x-wp-total")),
        totalPages: parseHeaderInt(res.headers.get("x-wp-totalpages")),
      },
    };
  } catch (error) {
    console.error(`[WP Fetch Exception] Failed to fetch ${url}:`, error);
    return null;
  }
}

export async function wpFetch<T>(
  endpoint: string,
  options?: WPFetchOptions
): Promise<T | null> {
  const result = await wpFetchWithMeta<T>(endpoint, options);
  return result ? result.data : null;
}

/**
 * Fetches all pages from a paginated WordPress/WooCommerce REST endpoint.
 * Stops at X-WP-TotalPages so we never request a page past the end (which returns 400 Bad Request in WP).
 */
export async function wpFetchAllPages<T>(
  buildEndpoint: (page: number, perPage: number) => string,
  options?: WPFetchOptions & { perPage?: number }
): Promise<T[]> {
  const perPage = options?.perPage ?? 100;
  const all: T[] = [];
  let page = 1;

  while (true) {
    const result = await wpFetchWithMeta<T[]>(
      buildEndpoint(page, perPage),
      options
    );
    if (!result || !Array.isArray(result.data) || result.data.length === 0) {
      break;
    }

    all.push(...result.data);

    const { totalPages } = result.meta;
    if (totalPages !== null) {
      if (page >= totalPages) break;
    } else if (result.data.length < perPage) {
      break;
    }

    page += 1;
  }

  return all;
}
