export interface CartItem {
  id: number;
  variantKey?: string;
  slug: string;
  name: string;
  image: string;
  quantity: number;
  unitRate: number;
  currency: string;
  selectedOptions?: Record<string, string>;
}

export interface AppliedCoupon {
  code: string;
  discountType: string;
  rawAmount: number;
  discountAmount: number;
}

const CART_KEY = "pup_cart";
const COUPON_KEY = "pup_applied_coupon";
export const MIN_CART_QUANTITY = 1;

export function buildVariantKey(
  id: number,
  selectedOptions?: Record<string, string>
): string {
  if (!selectedOptions || Object.keys(selectedOptions).length === 0) {
    return String(id);
  }
  const suffix = Object.entries(selectedOptions)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join("|");
  return `${id}::${suffix}`;
}

function getItemKey(item: CartItem): string {
  return item.variantKey || buildVariantKey(item.id, item.selectedOptions);
}

function saveCart(items: CartItem[]): CartItem[] {
  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("pup-cart-updated"));
  return items;
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function addToCart(item: CartItem): CartItem[] {
  const current = getCart();
  const key = getItemKey(item);
  const existing = current.find((x) => getItemKey(x) === key);
  const next = existing
    ? current.map((x) =>
        getItemKey(x) === key
          ? {
              ...x,
              variantKey: key,
              quantity: x.quantity + item.quantity,
              unitRate: item.unitRate,
              image: item.image || x.image,
            }
          : x
      )
    : [{ ...item, variantKey: key }, ...current];

  return saveCart(next);
}

export function updateCartItemQuantity(
  variantKey: string,
  quantity: number
): CartItem[] {
  const safeQty = Math.max(MIN_CART_QUANTITY, quantity);
  const next = getCart().map((x) =>
    getItemKey(x) === variantKey ? { ...x, quantity: safeQty } : x
  );
  return saveCart(next);
}

export function removeFromCart(variantKey: string): CartItem[] {
  const next = getCart().filter((x) => getItemKey(x) !== variantKey);
  return saveCart(next);
}

export function getAppliedCoupon(): AppliedCoupon | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COUPON_KEY);
    return raw ? (JSON.parse(raw) as AppliedCoupon) : null;
  } catch {
    return null;
  }
}

export function setAppliedCoupon(coupon: AppliedCoupon | null): void {
  if (typeof window === "undefined") return;
  if (coupon) {
    window.localStorage.setItem(COUPON_KEY, JSON.stringify(coupon));
  } else {
    window.localStorage.removeItem(COUPON_KEY);
  }
  window.dispatchEvent(new Event("pup-cart-updated"));
}

export function clearCart(): CartItem[] {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(COUPON_KEY);
  }
  return saveCart([]);
}

export function calculateCouponDiscount(
  coupon: AppliedCoupon | null,
  subtotal: number,
  totalQty: number
): number {
  if (!coupon || subtotal <= 0) return 0;
  let discount = coupon.discountAmount;
  if (coupon.discountType === "percent") {
    discount = (subtotal * coupon.rawAmount) / 100;
  } else if (coupon.discountType === "fixed_product") {
    discount = coupon.rawAmount * totalQty;
  }
  return Math.min(subtotal, Math.max(0, Math.round(discount * 100) / 100));
}

export function getCartCount(): number {
  return getCart().length;
}
