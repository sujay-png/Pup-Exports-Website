"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Search, Heart, ShoppingCart, User, X } from "lucide-react";
import {
  Navbar as ResizableNavbar,
  NavBody,
  NavItems,
  NavbarLogo,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { cn } from "@/lib/utils";
import { getWishlist } from "@/lib/whishlist";
import {
  getCart,
  removeFromCart,
  buildVariantKey,
  type CartItem,
} from "@/lib/cart";

export const navItems = [
  { name: "About Us", link: "/about" },
  { name: "Diaries", link: "/diaries" },
  { name: "Notebooks", link: "/notebooks" },
  { name: "Gifts", link: "/gifts" },
  { name: "Product Branding", link: "/product-branding" },
  { name: "Request a Bespoke", link: "/request-a-bespoke" },
  { name: "Blog", link: "/blog" },
  { name: "Contact Us", link: "/contact" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
const [wishlistCount, setWishlistCount] = useState(0);
const [cartItems, setCartItems] = useState<CartItem[]>([]);
const [isCartOpen, setIsCartOpen] = useState(false);
const [accountUser, setAccountUser] = useState<string | null>(null);

useEffect(() => {
  const syncCounts = () => {
    setWishlistCount(getWishlist().length);
    setCartItems(getCart());
  };
  const syncAccount = async () => {
    try {
      const res = await fetch("/api/account/me", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.authenticated && data?.customer) {
        const name =
          `${data.customer.first_name || ""} ${data.customer.last_name || ""}`.trim() ||
          data.customer.username ||
          "My Account";
        setAccountUser(name);
      } else {
        setAccountUser(null);
      }
    } catch {
      // ignore offline check
    }
  };
  syncCounts();
  syncAccount();
  window.addEventListener("pup-wishlist-updated", syncCounts);
  window.addEventListener("pup-cart-updated", syncCounts);
  window.addEventListener("pup-account-updated", syncAccount);
  window.addEventListener("storage", syncCounts);
  return () => {
    window.removeEventListener("pup-wishlist-updated", syncCounts);
    window.removeEventListener("pup-cart-updated", syncCounts);
    window.removeEventListener("pup-account-updated", syncAccount);
    window.removeEventListener("storage", syncCounts);
  };
}, []);

const cartCount = cartItems.length;
const cartCurrency = cartItems[0]?.currency || "₹";
const cartSubtotal = cartItems.reduce(
  (sum, item) => sum + item.quantity * (item.unitRate || 0),
  0
);
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/diaries?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
      setIsMobileSearchOpen(false);
    }
  };

  // Find the single active index for mobile drawer
  const exactIndex = navItems.findIndex((item) => item.link === pathname);
  const activeIndex =
    exactIndex !== -1
      ? exactIndex
      : navItems.findIndex(
          (item) => item.link !== "/" && pathname?.startsWith(item.link),
        );

  return (
    <ResizableNavbar className="sticky inset-x-0 top-0 z-50">
      {/* ============================================================
          DESKTOP (lg+): Logo | NavItems (centered) | Search + Auth + Wishlist
          ============================================================ */}
      <NavBody>
        {/* 1. Clean Minimal PUP Exports Logo */}
        <NavbarLogo>
          <div className="flex items-center shrink-0">
            <img
              src="/logo_black.svg"
              alt="PUP Exports"
              width={140}
              height={35}
              className="h-9 xl:h-10 w-auto object-contain"
            />
          </div>
        </NavbarLogo>

        {/* 2. Minimal Menu Items with Sliding Brown Underline */}
        <NavItems items={navItems} />

        {/* 3. Right Side: Clean Search Input + Wishlist + Primary CTA */}
        <div className="flex items-center gap-3.5 xl:gap-4 shrink-0">
          {/* Minimal Search Input (Bigsmall style) */}
          <form
            onSubmit={handleSearch}
            className="relative flex items-center w-32 xl:w-40 shrink-0"
          >
            <Search className="w-4 h-4 text-[#714236] absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products"
              className="w-full rounded-lg border border-[#CCB499] bg-white pl-9 pr-3 py-1.5 text-xs xl:text-sm text-[#4A413C] placeholder:text-[#4A413C]/50 focus:border-[#714236] focus:outline-none focus:ring-1 focus:ring-[#714236] transition-colors"
            />
          </form>

          {/* Wishlist Heart Icon */}
        {/* Wishlist Heart Icon */}
<Link
  href="/wishlist"
  aria-label="Wishlist"
  className="relative text-[#4A413C] hover:text-[#714236] p-1.5 rounded-lg hover:bg-[#F6C992]/30 transition-colors shrink-0"
>
  <Heart className="w-4.5 h-4.5" />
  {wishlistCount > 0 && (
    <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#714236] px-1 text-[10px] font-bold leading-none text-white">
      {wishlistCount}
    </span>
  )}
</Link>

{/* Cart Icon with Mini-Cart Hover Dropdown */}
<div
  className="relative"
  onMouseEnter={() => setIsCartOpen(true)}
  onMouseLeave={() => setIsCartOpen(false)}
>
  <Link
    href="/cart"
    aria-label="Cart"
    className="relative flex items-center text-[#4A413C] hover:text-[#714236] p-1.5 rounded-lg hover:bg-[#F6C992]/30 transition-colors shrink-0"
  >
    <ShoppingCart className="w-4.5 h-4.5" />
    {cartCount > 0 && (
      <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#191e38] px-1 text-[10px] font-bold leading-none text-white">
        {cartCount}
      </span>
    )}
  </Link>

  {isCartOpen && (
    <div className="absolute right-0 top-full pt-2 z-50 w-80 sm:w-96">
      <div className="rounded-md border border-[#CCB499] bg-white shadow-xl p-5 space-y-4">
        {/* Dropdown Header */}
        <div className="flex items-center justify-between border-b border-[#CCB499]/50 pb-3 text-xs font-extrabold uppercase tracking-wider text-[#4A413C]">
          <span>
            {cartCount} {cartCount === 1 ? "ITEM" : "ITEMS"}
          </span>
          <Link
            href="/cart"
            onClick={() => setIsCartOpen(false)}
            className="hover:text-[#714236] transition-colors"
          >
            VIEW BASKET
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className="py-6 text-center space-y-3">
            <p className="text-xs text-[#4A413C]/75">
              No products added to the cart
            </p>
            <Link
              href="/diaries"
              onClick={() => setIsCartOpen(false)}
              className="inline-block rounded-[2px] bg-[#191e38] px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#111528] transition-colors"
            >
              Return to Shop
            </Link>
          </div>
        ) : (
          <>
            {/* Scrollable Line Items */}
            <div className="max-h-64 overflow-y-auto divide-y divide-[#CCB499]/40 pr-1">
              {cartItems.map((item) => {
                const key =
                  item.variantKey ||
                  buildVariantKey(item.id, item.selectedOptions);
                return (
                  <div
                    key={key}
                    className="flex items-start justify-between gap-3 py-3.5"
                  >
                    <div className="flex-1 space-y-1 text-xs">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="font-semibold text-[#4A413C] hover:text-[#714236] transition-colors line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      {item.selectedOptions &&
                        Object.keys(item.selectedOptions).length > 0 && (
                          <p className="text-[11px] uppercase tracking-wide text-[#4A413C]/65 leading-snug">
                            {Object.entries(item.selectedOptions)
                              .map(([k, v]) => `${k}: ${v}`)
                              .join("  ")}
                          </p>
                        )}
                      <p className="text-xs font-medium text-[#4A413C]/80 pt-0.5">
                        {item.quantity} &times; {item.currency}
                        {item.unitRate.toFixed(2)}
                      </p>
                    </div>

                    <div className="relative h-16 w-16 shrink-0 border border-[#CCB499]/60 bg-white p-1">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="block h-full w-full"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setCartItems(removeFromCart(key))
                        }
                        aria-label={`Remove ${item.name}`}
                        className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full border border-[#CCB499] bg-white text-[#4A413C] shadow-xs hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Subtotal + Checkout CTA */}
            <div className="border-t border-[#CCB499]/50 pt-3.5 space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-[#4A413C]">
                <span>SUBTOTAL:</span>
                <span>
                  {cartCurrency}
                  {cartSubtotal.toFixed(2)}
                </span>
              </div>
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="block w-full rounded-[2px] bg-[#191e38] py-3 text-center text-xs font-bold uppercase tracking-widest text-white hover:bg-[#111528] transition-colors"
              >
                Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )}
</div>

          {/* Sign In / Join or My Account Button */}
          <Link
            href="/account"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#191e38] px-4 py-2 text-xs xl:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs shrink-0 whitespace-nowrap"
          >
            {accountUser && <User className="w-3.5 h-3.5" />}
            <span>{accountUser ? "My Account" : "Sign In / Join"}</span>
          </Link>
        </div>
      </NavBody>

      {/* ============================================================
          MOBILE (< lg): Logo | Search Icon | Heart | Hamburger Toggle
          ============================================================ */}
      <MobileNav>
        <MobileNavHeader>
          {/* PUP Exports Logo */}
          <NavbarLogo>
            <div className="rounded-lg bg-white px-2.5 py-1.5 flex items-center shrink-0 shadow-xs">
              <img
                src="/logo_black.svg"
                alt="PUP Exports"
                width={120}
                height={34}
                className="h-8 w-auto object-contain"
              />
            </div>
          </NavbarLogo>

          {/* Mobile Right Controls: Search Icon | Heart | Hamburger */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              aria-label="Toggle Quick Search"
              className="p-2 text-[#4A413C] hover:text-[#714236] rounded-lg hover:bg-[#F6C992]/45 transition-colors cursor-pointer"
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 text-[#4A413C] hover:text-[#714236] rounded-lg hover:bg-[#F6C992]/45 transition-colors"
            >
              <Heart className="w-4.5 h-4.5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#714236] px-1 text-[10px] font-bold leading-none text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              aria-label="Cart"
              className="relative p-2 text-[#4A413C] hover:text-[#714236] rounded-lg hover:bg-[#F6C992]/45 transition-colors"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#191e38] px-1 text-[10px] font-bold leading-none text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </div>
        </MobileNavHeader>

        {/* Quick Search Dropdown on Mobile Header Icon Click */}
        {isMobileSearchOpen && (
          <form onSubmit={handleSearch} className="w-full pt-2 pb-1">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-[#CCB499] bg-white/80 pl-4 pr-9 py-2 text-sm text-[#4A413C] placeholder:text-[#4A413C]/50 focus:border-[#714236] focus:outline-none focus:ring-2 focus:ring-[#714236]/25"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-3 top-2.5 text-[#4A413C]/70 hover:text-[#714236]"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Mobile Menu Drawer */}
        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {/* Navigation Links */}
          <div className="flex w-full flex-col gap-1">
            {navItems.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <Link
                  key={`mobile-link-${idx}`}
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[#714236] text-white font-semibold shadow-xs"
                      : "text-[#4A413C] hover:bg-[#F6C992]/45 hover:text-[#714236]",

                    )}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Drawer Bottom: Search Input + Sign In / Join Button */}
          <div className="flex w-full flex-col gap-3 pt-3 border-t border-[#CCB499]">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full rounded-lg border border-[#CCB499] bg-white/80 px-4 py-2 text-sm text-[#4A413C] placeholder:text-[#4A413C]/50 focus:border-[#714236] focus:outline-none focus:ring-2 focus:ring-[#714236]/25 transition-colors"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-3 top-2.5 text-[#4A413C]/70 hover:text-[#714236]"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            <Link
              href="/account"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#191e38] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
            >
              {accountUser && <User className="w-4 h-4" />}
              <span>{accountUser ? "My Account" : "Sign In / Join"}</span>
            </Link>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </ResizableNavbar>
  );
}

export { Navbar };
