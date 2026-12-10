"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  MapPin,
  Package,
  ShoppingBag,
  UserCog,
} from "lucide-react";
import { getWishlist } from "@/lib/whishlist";
import type { AccountCustomer, AccountOrder } from "./types";

interface AccountDashboardViewProps {
  customer: AccountCustomer;
  orders: AccountOrder[];
  basePath?: "/account" | "/my-account";
}

function statusBadgeClass(status: string): string {
  const s = status.toLowerCase();
  if (s === "completed") return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (s === "processing") return "bg-sky-100 text-sky-800 border-sky-200";
  if (s === "on-hold" || s === "pending") return "bg-amber-100 text-amber-800 border-amber-200";
  if (s === "cancelled" || s === "failed" || s === "refunded")
    return "bg-red-100 text-red-800 border-red-200";
  return "bg-[#FAF6F1] text-[#4A413C] border-[#CCB499]";
}

export function AccountDashboardView({
  customer,
  orders,
  basePath = "/account",
}: AccountDashboardViewProps) {
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    setWishlistCount(getWishlist().length);
  }, []);

  const displayName =
    `${customer.first_name} ${customer.last_name}`.trim() || customer.username;
  const recentOrders = orders.slice(0, 4);
  const latestOrder = orders[0];
  const hasBillingAddress = Boolean(
    customer.billing?.address_1 || customer.billing?.city
  );

  const addressesHref =
    basePath === "/my-account"
      ? "/my-account/edit-address"
      : "/account/addresses";
  const detailsHref =
    basePath === "/my-account"
      ? "/my-account/edit-account"
      : "/account/details";

  return (
    <div className="space-y-6">
      {/* Executive Welcome Banner */}
      <div className="rounded-[4px] border border-[#CCB499] bg-white p-6 sm:p-8 shadow-xs space-y-3">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#714236]">
          Trade Account Overview
        </p>
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#191e38]">
          Hello, {displayName}
        </h2>
        <p className="text-xs sm:text-sm text-[#4A413C]/80 leading-relaxed max-w-2xl">
          From your account dashboard you can view your{" "}
          <Link
            href={`${basePath}/orders`}
            className="font-bold text-[#714236] underline hover:text-[#191e38]"
          >
            recent orders
          </Link>
          , manage your{" "}
          <Link
            href={addressesHref}
            className="font-bold text-[#714236] underline hover:text-[#191e38]"
          >
            shipping and billing addresses
          </Link>
          , and edit your{" "}
          <Link
            href={detailsHref}
            className="font-bold text-[#714236] underline hover:text-[#191e38]"
          >
            password and account details
          </Link>
          .
        </p>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-[4px] border border-[#CCB499] bg-white p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-[#714236]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
              Orders Placed
            </span>
            <Package className="h-4 w-4" />
          </div>
          <p className="text-2xl font-extrabold text-[#191e38]">
            {orders.length}
          </p>
          <p className="text-[11px] text-[#4A413C]/65">
            Synced with WooCommerce
          </p>
        </div>

        <div className="rounded-[4px] border border-[#CCB499] bg-white p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-[#714236]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
              Latest Order
            </span>
            <ShoppingBag className="h-4 w-4" />
          </div>
          <p className="text-2xl font-extrabold text-[#191e38]">
            {latestOrder ? `#${latestOrder.number || latestOrder.id}` : "None"}
          </p>
          <p className="text-[11px] text-[#4A413C]/65 truncate">
            {latestOrder
              ? `${latestOrder.currency_symbol || "₹"}${Number(latestOrder.total).toFixed(2)} • ${latestOrder.status}`
              : "Place your first bulk order"}
          </p>
        </div>

        <div className="rounded-[4px] border border-[#CCB499] bg-white p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-[#714236]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
              Billing Profile
            </span>
            <MapPin className="h-4 w-4" />
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-[#191e38]">
            {hasBillingAddress ? "Saved" : "Incomplete"}
          </p>
          <p className="text-[11px] text-[#4A413C]/65 truncate">
            {customer.billing?.city || "Add billing address"}
          </p>
        </div>

        <div className="rounded-[4px] border border-[#CCB499] bg-white p-5 space-y-2 shadow-xs">
          <div className="flex items-center justify-between text-[#714236]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
              Saved Wishlist
            </span>
            <Heart className="h-4 w-4" />
          </div>
          <p className="text-2xl font-extrabold text-[#191e38]">
            {wishlistCount}
          </p>
          <p className="text-[11px] text-[#4A413C]/65">
            Favourited catalogue items
          </p>
        </div>
      </div>

      {/* Quick Shortcuts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            title: "Orders",
            desc: "Inspect past orders, payment receipts, and tracking status.",
            href: `${basePath}/orders`,
            icon: Package,
          },
          {
            title: "Addresses",
            desc: "Edit default billing & shipping addresses for fast checkout.",
            href: addressesHref,
            icon: MapPin,
          },
          {
            title: "Account Details",
            desc: "Update contact name, registered email, and password.",
            href: detailsHref,
            icon: UserCog,
          },
          {
            title: "Wishlist",
            desc: "Review shortlisted executive diaries and corporate gifts.",
            href: "/wishlist",
            icon: Heart,
          },
          {
            title: "Browse Catalogue",
            desc: "Shop wholesale diaries, notebooks, and branding collections.",
            href: "/diaries",
            icon: ShoppingBag,
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-[4px] border border-[#CCB499] bg-white p-5 hover:border-[#714236] hover:shadow-sm transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#FAF6F1] text-[#714236] group-hover:bg-[#191e38] group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#191e38]">
                  {card.title}
                </h3>
                <p className="text-xs text-[#4A413C]/75 leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#714236] group-hover:translate-x-1 transition-transform">
                Open {card.title}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Recent Orders Preview */}
      <div className="rounded-[4px] border border-[#CCB499] bg-white overflow-hidden shadow-xs">
        <div className="border-b border-[#CCB499]/70 bg-[#FAF6F1] px-6 py-4 flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#4A413C]">
            Recent Orders
          </h3>
          <Link
            href={`${basePath}/orders`}
            className="text-xs font-bold text-[#714236] hover:text-[#191e38] underline"
          >
            View All Orders
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <p className="text-xs sm:text-sm text-[#4A413C]/70">
              No orders have been placed under this account yet.
            </p>
            <Link
              href="/diaries"
              className="inline-block rounded-[2px] bg-[#191e38] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#111528] transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-[#CCB499]/50 text-[11px] font-extrabold uppercase tracking-wider text-[#4A413C]/65">
                <tr>
                  <th className="px-6 py-3">Order</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Total</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CCB499]/40">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FAF6F1]/50">
                    <td className="px-6 py-3.5 font-extrabold text-[#191e38]">
                      #{order.number || order.id}
                    </td>
                    <td className="px-6 py-3.5 text-[#4A413C]/80">
                      {new Date(order.date_created).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-3.5">
                      <span
                        className={`inline-block rounded-[2px] border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${statusBadgeClass(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 font-bold text-[#4A413C]">
                      {order.currency_symbol || "₹"}
                      {Number(order.total).toFixed(2)}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <Link
                        href={`${basePath}/orders?order=${order.id}`}
                        className="inline-block rounded-[2px] border border-[#CCB499] bg-[#FAF6F1] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AccountDashboardView;
