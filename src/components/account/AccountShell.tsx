"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Package,
  UserCheck,
  UserCog,
} from "lucide-react";
import type { AccountSectionKey } from "@/data/account";
import { AccountAuthView } from "./AccountAuthView";
import { AccountDashboardView } from "./AccountDashboardView";
import { AccountOrdersView } from "./AccountOrdersView";
import { AccountDownloadsView } from "./AccountDownloadsView";
import { AccountAddressesView } from "./AccountAddressesView";
import { AccountDetailsView } from "./AccountDetailsView";
import type {
  AccountCustomer,
  AccountDownload,
  AccountOrder,
} from "./types";

interface AccountShellProps {
  section: AccountSectionKey;
  basePath?: "/account" | "/my-account";
}

const sectionTitles: Record<AccountSectionKey, string> = {
  dashboard: "Dashboard",
  orders: "Orders",
  downloads: "Downloads",
  addresses: "Addresses",
  details: "Account Details",
};

export function AccountShell({
  section,
  basePath = "/account",
}: AccountShellProps) {
  const [loading, setLoading] = useState(true);
  const [customer, setCustomer] = useState<AccountCustomer | null>(null);
  const [orders, setOrders] = useState<AccountOrder[]>([]);
  const [downloads, setDownloads] = useState<AccountDownload[]>([]);
  const [loggingOut, setLoggingOut] = useState(false);

  const loadAccountData = useCallback(async () => {
    setLoading(true);
    try {
      const meRes = await fetch("/api/account/me", { cache: "no-store" });
      const meData = await meRes.json();

      if (!meData?.authenticated || !meData?.customer) {
        setCustomer(null);
        setOrders([]);
        setDownloads([]);
        return;
      }

      setCustomer(meData.customer);

      const [ordersRes, downloadsRes] = await Promise.all([
        fetch("/api/account/orders", { cache: "no-store" }),
        section === "downloads"
          ? fetch("/api/account/downloads", { cache: "no-store" })
          : Promise.resolve(null),
      ]);

      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setOrders(Array.isArray(ordersData?.orders) ? ordersData.orders : []);
      }

      if (downloadsRes && downloadsRes.ok) {
        const dlData = await downloadsRes.json();
        setDownloads(Array.isArray(dlData?.downloads) ? dlData.downloads : []);
      }
    } catch {
      setCustomer(null);
    } finally {
      setLoading(false);
    }
  }, [section]);

  useEffect(() => {
    loadAccountData();
  }, [loadAccountData]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/account/logout", { method: "POST" });
      setCustomer(null);
      setOrders([]);
      setDownloads([]);
      window.dispatchEvent(new Event("pup-account-updated"));
    } finally {
      setLoggingOut(false);
    }
  };

  if (loading) {
    return (
      <section className="w-full bg-[#FAF6F1] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3 h-72 rounded-[4px] border border-[#CCB499]/50 bg-white animate-pulse" />
          <div className="lg:col-span-9 h-96 rounded-[4px] border border-[#CCB499]/50 bg-white animate-pulse" />
        </div>
      </section>
    );
  }

  if (!customer) {
    return (
      <AccountAuthView
        initialMode="login"
        lostPasswordHref={`${basePath}/lost-password`}
        onAuthenticated={() => {
          loadAccountData();
        }}
      />
    );
  }

  const navItems: Array<{
    key: AccountSectionKey;
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    {
      key: "dashboard",
      label: "Dashboard",
      href: basePath,
      icon: LayoutDashboard,
    },
    {
      key: "orders",
      label: "Orders",
      href: `${basePath}/orders`,
      icon: Package,
      badge: orders.length,
    },
    {
      key: "addresses",
      label: "Addresses",
      href:
        basePath === "/my-account"
          ? "/my-account/edit-address"
          : "/account/addresses",
      icon: MapPin,
    },
    {
      key: "details",
      label: "Account Details",
      href:
        basePath === "/my-account"
          ? "/my-account/edit-account"
          : "/account/details",
      icon: UserCog,
    },
  ];

  const displayName =
    `${customer.first_name} ${customer.last_name}`.trim() || customer.username;

  return (
    <section className="w-full bg-[#FAF6F1] text-[#4A413C]">
      {/* Breadcrumb Strip */}
      <div className="w-full bg-white border-b border-[#CCB499]/50 py-3 px-4">
        <nav
          aria-label="Account breadcrumb"
          className="max-w-7xl mx-auto flex flex-wrap items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#4A413C]/70"
        >
          <Link href="/" className="hover:text-[#714236] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-[#CCB499]" />
          <Link
            href={basePath}
            className="hover:text-[#714236] transition-colors"
          >
            My Account
          </Link>
          {section !== "dashboard" && (
            <>
              <ChevronRight className="w-3 h-3 text-[#CCB499]" />
              <span className="text-[#4A413C] font-bold">
                {sectionTitles[section]}
              </span>
            </>
          )}
        </nav>
      </div>

      {/* Executive Page Header */}
      <div className="border-b border-[#CCB499]/60 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#714236]">
              <UserCheck className="h-3.5 w-3.5" />
              <span>My Account</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#191e38]">
              {sectionTitles[section]}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-[4px] border border-[#CCB499]/70 bg-[#FAF6F1] px-4 py-2 text-xs">
              <span className="text-[#4A413C]/70">Signed in as </span>
              <strong className="text-[#191e38]">{displayName}</strong>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#CCB499] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#4A413C] hover:border-red-300 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{loggingOut ? "Signing Out..." : "Log Out"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 12-Col Account Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 3 Columns: WooCommerce Sidebar */}
          <aside className="lg:col-span-3 rounded-[4px] border border-[#CCB499] bg-white overflow-hidden shadow-xs">
            <div className="border-b border-[#CCB499]/60 bg-[#FAF6F1] px-5 py-3.5">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#714236]">
                Account Menu
              </p>
            </div>
            <nav className="flex lg:flex-col overflow-x-auto lg:overflow-visible divide-x lg:divide-x-0 lg:divide-y divide-[#CCB499]/40">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = section === item.key;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`flex items-center justify-between gap-3 px-5 py-3.5 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                      active
                        ? "bg-[#191e38] text-white"
                        : "text-[#4A413C] hover:bg-[#FAF6F1] hover:text-[#714236]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === "number" && item.badge > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-[#FAF6F1] text-[#714236]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}

              <Link
                href="/wishlist"
                className="flex items-center gap-2.5 px-5 py-3.5 text-xs sm:text-sm font-bold text-[#4A413C] hover:bg-[#FAF6F1] hover:text-[#714236] whitespace-nowrap transition-colors"
              >
                <Heart className="h-4 w-4 shrink-0" />
                <span>Wishlist</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-2.5 px-5 py-3.5 text-left text-xs sm:text-sm font-bold text-red-700 hover:bg-red-50 whitespace-nowrap transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span>Log Out</span>
              </button>
            </nav>
          </aside>

          {/* Right 9 Columns: Active Section Content */}
          <div className="lg:col-span-9">
            {section === "dashboard" && (
              <AccountDashboardView
                customer={customer}
                orders={orders}
                basePath={basePath}
              />
            )}
            {section === "orders" && (
              <Suspense
                fallback={
                  <div className="h-64 rounded-[4px] border border-[#CCB499]/50 bg-white animate-pulse" />
                }
              >
                <AccountOrdersView orders={orders} />
              </Suspense>
            )}
            {section === "downloads" && (
              <AccountDownloadsView downloads={downloads} />
            )}
            {section === "addresses" && (
              <AccountAddressesView
                customer={customer}
                onUpdated={(next) => setCustomer(next)}
              />
            )}
            {section === "details" && (
              <AccountDetailsView
                customer={customer}
                onUpdated={(next) => setCustomer(next)}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AccountShell;
