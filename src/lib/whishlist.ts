export interface WishlistItem {
  id: number;
  slug: string;
  name: string;
  image: string;
  price: string;
  stockStatus: "instock" | "outofstock" | "onbackorder";
}

const STORAGE_KEY = "pup_wishlist";

export function getWishlist(): WishlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as WishlistItem[]) : [];
  } catch {
    return [];
  }
}

export function addToWishlist(item: WishlistItem): WishlistItem[] {
  const current = getWishlist();
  const exists = current.some((x) => x.id === item.id);
  const next = exists ? current : [item, ...current];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("pup-wishlist-updated"));
  return next;
}

export function removeFromWishlist(id: number): WishlistItem[] {
  const next = getWishlist().filter((x) => x.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("pup-wishlist-updated"));
  return next;
}