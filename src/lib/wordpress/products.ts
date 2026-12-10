import { wpFetch } from "./client";
import {
  WCProduct,
  WCProductVariation,
  WCCategoryNode,
  WCCustomTab,
  WCPriceTier,
  ProductQueryOptions,
} from "./types";

/**
 * Fetch products from the WooCommerce REST API v3.
 * Requires WC_CONSUMER_KEY and WC_CONSUMER_SECRET environment variables.
 */
export async function getProducts(
  options: ProductQueryOptions = {}
): Promise<WCProduct[]> {
  const params = new URLSearchParams();
  params.set("status", "publish");

  if (options.per_page) params.set("per_page", String(options.per_page));
  if (options.page) params.set("page", String(options.page));
  if (options.category) params.set("category", String(options.category));
  if (options.search) params.set("search", options.search);
  if (options.order) params.set("order", options.order);
  if (options.orderby) params.set("orderby", options.orderby);
  if (options.featured !== undefined)
    params.set("featured", String(options.featured));

  const query = params.toString() ? `?${params.toString()}` : "";
  const data = await wpFetch<WCProduct[]>(`/wp-json/wc/v3/products${query}`, {
    revalidate: 3600, // Revalidate every hour via ISR
    tags: ["products"],
  });

  return data || [];
}

/**
 * Fetch single product by slug directly from WooCommerce REST API v3
 */
export async function getProductBySlug(slug: string): Promise<WCProduct | null> {
  const bySlug = await wpFetch<WCProduct[]>(
    `/wp-json/wc/v3/products?slug=${encodeURIComponent(slug)}&status=publish`,
    { revalidate: 3600, tags: [`product-${slug}`] }
  );
  if (bySlug && bySlug.length > 0) {
    return bySlug[0];
  }
  const products = await getProducts({ search: slug.replace(/-/g, " "), per_page: 5 });
  const exact = products.find((p) => p.slug === slug);
  return exact || products[0] || null;
}

/**
 * Fetch all WooCommerce product categories across all pages (for sidebar tree & breadcrumb resolution)
 */
export async function getAllProductCategories(): Promise<WCCategoryNode[]> {
  const all: WCCategoryNode[] = [];
  let page = 1;
  const perPage = 100;

  while (true) {
    const batch = await wpFetch<WCCategoryNode[]>(
      `/wp-json/wc/v3/products/categories?per_page=${perPage}&page=${page}&orderby=name&order=asc`,
      { revalidate: 3600, tags: ["product-categories"] }
    );
    if (!batch || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < perPage) break;
    page += 1;
  }

  return all.filter((c) => c.slug !== "uncategorized");
}

/**
 * Fetch non-empty child categories under a parent category slug (e.g. 'diaries')
 */
export async function getChildCategoriesByParentSlug(
  parentSlug: string
): Promise<WCCategoryNode[]> {
  const all = await getAllProductCategories();
  const parent = all.find(
    (c) => c.slug.toLowerCase() === parentSlug.toLowerCase()
  );
  if (!parent) return [];
  return all.filter((c) => c.parent === parent.id && c.count > 0);
}

/**
 * Fetch products by category slug (e.g. 'diaries', 'notebooks', 'gifts')
 */
export async function getProductsByCategorySlug(
  categorySlug: string,
  limit: number = 20
): Promise<WCProduct[]> {
  const categories = await wpFetch<{ id: number; slug: string; name: string }[]>(
    `/wp-json/wc/v3/products/categories?slug=${encodeURIComponent(categorySlug)}`,
    { revalidate: 3600, tags: ["product-categories"] }
  );

  const matchedCategory = categories?.[0];
  if (!matchedCategory) return [];

  return getProducts({
    category: matchedCategory.id,
    per_page: Math.min(limit, 100),
  });
}

/**
 * Fetch all products in a category slug (e.g. 'diaries') directly from WooCommerce REST API v3
 * by resolving the category ID and paginating through all pages.
 */
export async function getAllProductsByCategorySlug(
  categorySlug: string
): Promise<WCProduct[]> {
  const categories = await wpFetch<{ id: number; slug: string; name: string }[]>(
    `/wp-json/wc/v3/products/categories?slug=${encodeURIComponent(categorySlug)}`,
    { revalidate: 3600, tags: ["product-categories"] }
  );

  const matchedCategory = categories?.[0];

  if (!matchedCategory) {
    const fallback = await getProducts({ per_page: 100 });
    return fallback.filter((p) =>
      p.categories.some(
        (cat) =>
          cat.slug.toLowerCase().includes(categorySlug.toLowerCase()) ||
          cat.name.toLowerCase().includes(categorySlug.toLowerCase())
      )
    );
  }

  const all: WCProduct[] = [];
  let page = 1;
  const perPage = 100;

  while (true) {
    const batch = await getProducts({
      category: matchedCategory.id,
      per_page: perPage,
      page,
    });
    if (!batch || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < perPage) break;
    page += 1;
  }

  return all;
}

/**
 * Fetch variations for a variable product from WooCommerce REST API v3
 */
export async function getProductVariations(
  productId: number
): Promise<WCProductVariation[]> {
  const data = await wpFetch<WCProductVariation[]>(
    `/wp-json/wc/v3/products/${productId}/variations?per_page=100`,
    { revalidate: 3600, tags: [`product-${productId}-variations`] }
  );
  return data || [];
}

/**
 * Extract custom WooCommerce product tabs (e.g., Special Feature, Shipping, Quality Information)
 * stored in `yikes_woo_products_tabs` meta_data.
 */
export function extractCustomProductTabs(product: WCProduct): WCCustomTab[] {
  const meta = product.meta_data?.find(
    (m) => m.key === "yikes_woo_products_tabs"
  );
  if (!meta?.value) return [];

  if (Array.isArray(meta.value)) {
    return meta.value
      .filter(
        (t): t is WCCustomTab =>
          Boolean(t && typeof t === "object" && "title" in t && "content" in t)
      )
      .map((t, idx) => ({
        id: String(t.id || `tab-${idx}`),
        title: String(t.title),
        content: String(t.content),
      }));
  }

  if (typeof meta.value !== "string") return [];

  const buf = Buffer.from(meta.value, "utf8");
  const tabs: WCCustomTab[] = [];
  let pos = 0;

  const readPhpString = (): string | null => {
    const idx = buf.indexOf("s:", pos);
    if (idx === -1) return null;
    const colonAfterLen = buf.indexOf(":", idx + 2);
    if (colonAfterLen === -1) return null;
    const byteLen = Number.parseInt(
      buf.subarray(idx + 2, colonAfterLen).toString("utf8"),
      10
    );
    if (Number.isNaN(byteLen) || buf[colonAfterLen + 1] !== 34) return null;
    const start = colonAfterLen + 2;
    const end = start + byteLen;
    pos = end + 2; // skip closing `";`
    return buf.subarray(start, end).toString("utf8");
  };

  while (pos < buf.length) {
    const key = readPhpString();
    if (!key) break;
    if (key === "title") {
      const title = readPhpString() || "";
      let id = "";
      let content = "";
      for (let i = 0; i < 2; i++) {
        const nextKey = readPhpString();
        if (!nextKey) break;
        const nextVal = readPhpString() || "";
        if (nextKey === "id") id = nextVal;
        if (nextKey === "content") content = nextVal;
      }
      if (title && content) {
        tabs.push({
          id: id || `tab-${tabs.length}`,
          title,
          content,
        });
      }
    }
  }

  return tabs;
}

/**
 * Parse B2BKing tiered quantity pricing from WooCommerce product meta_data
 * (e.g., "25:10.01;50:8.94;100:8.87;250:8.09;").
 */
export function extractPriceTiers(product: WCProduct): WCPriceTier[] {
  const b2c = product.meta_data?.find(
    (m) => m.key === "b2bking_product_pricetiers_group_b2c"
  )?.value;
  const b2b = product.meta_data?.find(
    (m) => m.key === "b2bking_product_pricetiers_group_2982"
  )?.value;

  const raw =
    typeof b2c === "string" && b2c.trim()
      ? b2c
      : typeof b2b === "string" && b2b.trim()
        ? b2b
        : "";

  if (!raw) return [];

  const parsed = raw
    .split(";")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [qtyStr, priceStr] = entry.split(":");
      const minQty = Number.parseInt(qtyStr, 10);
      const price = Number.parseFloat(priceStr);
      return { minQty, price };
    })
    .filter((item) => !Number.isNaN(item.minQty) && !Number.isNaN(item.price))
    .sort((a, b) => a.minQty - b.minQty);

  return parsed.map((item, idx) => {
    const next = parsed[idx + 1];
    const maxQty = next ? next.minQty - 1 : null;
    const label = maxQty !== null ? `${item.minQty} - ${maxQty}` : `${item.minQty}+`;
    return {
      minQty: item.minQty,
      maxQty,
      label,
      price: item.price,
    };
  });
}

/**
 * Fetch specific products by slug list from WordPress, preserving requested order
 */
export async function getProductsBySlugs(slugs: string[]): Promise<WCProduct[]> {
  const allProducts = await getProducts({ per_page: 100 });
  const resolved = await Promise.all(
    slugs.map(async (slug) => {
      const match = allProducts.find((p) => p.slug === slug);
      if (match) return match;
      return getProductBySlug(slug);
    }),
  );
  return resolved.filter((p): p is WCProduct => Boolean(p));
}
