"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, Package, Printer, Search, Tag } from "lucide-react";
import type { AccountOrder } from "./types";

interface AccountOrdersViewProps {
  orders: AccountOrder[];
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

export function AccountOrdersView({ orders }: AccountOrdersViewProps) {
  const searchParams = useSearchParams();
  const initialOrderParam = searchParams.get("order");

  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(
    initialOrderParam ? Number(initialOrderParam) : null
  );
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (initialOrderParam) {
      setSelectedOrderId(Number(initialOrderParam));
    }
  }, [initialOrderParam]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === "all" ||
        order.status.toLowerCase() === statusFilter.toLowerCase();
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        String(order.number || order.id).toLowerCase().includes(q) ||
        order.line_items.some((li) => li.name.toLowerCase().includes(q));
      return matchesStatus && matchesQuery;
    });
  }, [orders, statusFilter, query]);

  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) || null,
    [orders, selectedOrderId]
  );

  if (selectedOrder) {
    const sym = selectedOrder.currency_symbol || "₹";
    const subtotal = selectedOrder.line_items.reduce(
      (sum, li) => sum + (Number(li.subtotal) || 0),
      0
    );
    const discount = Number(selectedOrder.discount_total || 0);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedOrderId(null)}
            className="inline-flex items-center gap-2 rounded-[2px] border border-[#CCB499] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Orders List
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-[2px] border border-[#CCB499] bg-[#FAF6F1] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors cursor-pointer print:hidden"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Order
          </button>
        </div>

        {/* Order Meta Summary Strip */}
        <div className="rounded-[4px] border border-[#CCB499] bg-[#FAF6F1] overflow-hidden shadow-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#CCB499]/60">
            <div className="p-4 sm:p-5 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
                Order Number
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#191e38]">
                #{selectedOrder.number || selectedOrder.id}
              </p>
            </div>
            <div className="p-4 sm:p-5 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
                Status
              </p>
              <span
                className={`inline-block rounded-[2px] border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${statusBadgeClass(
                  selectedOrder.status
                )}`}
              >
                {selectedOrder.status}
              </span>
            </div>
            <div className="p-4 sm:p-5 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
                Date
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#4A413C]">
                {new Date(selectedOrder.date_created).toLocaleDateString(
                  "en-US",
                  { month: "long", day: "numeric", year: "numeric" }
                )}
              </p>
            </div>
            <div className="p-4 sm:p-5 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A413C]/65">
                Total
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#714236]">
                {sym}
                {Number(selectedOrder.total).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Order Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-[4px] border border-[#CCB499] bg-white overflow-hidden shadow-xs">
            <div className="border-b border-[#CCB499]/70 bg-[#FAF6F1] px-6 py-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#4A413C]">
                Order Details
              </h3>
            </div>
            <div className="px-6 py-4 divide-y divide-[#CCB499]/40 text-xs sm:text-sm">
              {selectedOrder.line_items.map((item) => {
                const visibleMeta = (item.meta_data || []).filter(
                  (m) => m.key && !m.key.startsWith("_")
                );
                return (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 py-3.5"
                  >
                    <div className="space-y-1">
                      <p className="font-bold text-[#4A413C]">
                        {item.name}{" "}
                        <span className="text-[#714236]">
                          &times; {item.quantity}
                        </span>
                      </p>
                      {visibleMeta.map((m) => (
                        <p key={m.id} className="text-xs text-[#4A413C]/65">
                          {m.display_key || m.key}:{" "}
                          {String(m.display_value ?? m.value ?? "")}
                        </p>
                      ))}
                    </div>
                    <span className="font-bold text-[#191e38] whitespace-nowrap">
                      {sym}
                      {Number(item.subtotal || item.total).toFixed(2)}
                    </span>
                  </div>
                );
              })}

              <div className="flex justify-between py-3">
                <span className="font-semibold">Subtotal:</span>
                <span>
                  {sym}
                  {subtotal.toFixed(2)}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between py-3 text-emerald-700">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Tag className="h-3.5 w-3.5" />
                    Discount
                    {selectedOrder.coupon_lines?.[0]?.code
                      ? ` (${selectedOrder.coupon_lines[0].code})`
                      : ""}
                    :
                  </span>
                  <span className="font-bold">
                    -{sym}
                    {discount.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex justify-between py-3">
                <span className="font-semibold">Payment Method:</span>
                <span>
                  {selectedOrder.payment_method_title ||
                    selectedOrder.payment_method}
                </span>
              </div>

              <div className="flex justify-between py-4 text-base font-extrabold text-[#191e38]">
                <span>Total:</span>
                <span className="text-[#714236]">
                  {sym}
                  {Number(selectedOrder.total).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[4px] border border-[#CCB499] bg-white overflow-hidden shadow-xs">
            <div className="border-b border-[#CCB499]/70 bg-[#FAF6F1] px-6 py-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#4A413C]">
                Billing Address
              </h3>
            </div>
            <div className="p-6 space-y-1.5 text-xs sm:text-sm text-[#4A413C]/85 leading-relaxed">
              {selectedOrder.billing.company && (
                <p className="font-extrabold uppercase text-[#714236]">
                  {selectedOrder.billing.company}
                </p>
              )}
              <p className="font-bold text-[#191e38]">
                {selectedOrder.billing.first_name}{" "}
                {selectedOrder.billing.last_name}
              </p>
              {selectedOrder.billing.address_1 && (
                <p>{selectedOrder.billing.address_1}</p>
              )}
              {selectedOrder.billing.address_2 && (
                <p>{selectedOrder.billing.address_2}</p>
              )}
              <p>
                {[selectedOrder.billing.city, selectedOrder.billing.postcode]
                  .filter(Boolean)
                  .join(" ")}
              </p>
              <p>
                {[selectedOrder.billing.state, selectedOrder.billing.country]
                  .filter(Boolean)
                  .join(", ")}
              </p>
              {selectedOrder.billing.phone && (
                <p className="pt-2">{selectedOrder.billing.phone}</p>
              )}
              {selectedOrder.billing.email && (
                <p>{selectedOrder.billing.email}</p>
              )}
              {selectedOrder.customer_note && (
                <div className="mt-4 pt-3 border-t border-[#CCB499]/50">
                  <p className="text-[11px] font-bold uppercase text-[#4A413C]/65">
                    Customer Note
                  </p>
                  <p className="text-xs mt-1">{selectedOrder.customer_note}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[4px] border border-[#CCB499] bg-white overflow-hidden shadow-xs">
      <div className="border-b border-[#CCB499]/70 bg-[#FAF6F1] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#4A413C]">
            Order History
          </h2>
          <p className="text-xs text-[#4A413C]/65 mt-0.5">
            Track status updates and open detailed order receipts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-[#714236] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order # or item..."
              className="h-9 rounded-[2px] border border-[#CCB499] bg-white pl-8 pr-3 text-xs text-[#4A413C] focus:border-[#714236] focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 rounded-[2px] border border-[#CCB499] bg-white px-3 text-xs font-semibold text-[#4A413C] focus:border-[#714236] focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="on-hold">On Hold</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="p-12 text-center space-y-4">
          <Package className="h-12 w-12 text-[#4A413C]/25 mx-auto" />
          <p className="text-sm font-semibold text-[#4A413C]/75">
            {orders.length === 0
              ? "No orders have been made yet."
              : "No orders matched your filter."}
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
                <th className="px-6 py-3.5">Order</th>
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Total</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#CCB499]/40">
              {filteredOrders.map((order) => {
                const itemTotalQty = order.line_items.reduce(
                  (s, li) => s + (li.quantity || 0),
                  0
                );
                return (
                  <tr key={order.id} className="hover:bg-[#FAF6F1]/50">
                    <td className="px-6 py-4 font-extrabold text-[#191e38]">
                      #{order.number || order.id}
                    </td>
                    <td className="px-6 py-4 text-[#4A413C]/80">
                      {new Date(order.date_created).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block rounded-[2px] border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${statusBadgeClass(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-[#4A413C]">
                      {order.currency_symbol || "₹"}
                      {Number(order.total).toFixed(2)}{" "}
                      <span className="font-normal text-xs text-[#4A413C]/65">
                        for {itemTotalQty} {itemTotalQty === 1 ? "item" : "items"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrderId(order.id)}
                        className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#191e38] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#111528] transition-colors cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AccountOrdersView;
