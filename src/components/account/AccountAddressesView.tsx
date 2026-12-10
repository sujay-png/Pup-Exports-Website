"use client";

import React, { useState } from "react";
import { CheckCircle2, Edit3, MapPin } from "lucide-react";
import { checkoutCountries, indianStates } from "@/data/checkout";
import type { AccountAddress, AccountCustomer } from "./types";

interface AccountAddressesViewProps {
  customer: AccountCustomer;
  onUpdated: (customer: AccountCustomer) => void;
}

const inputClassName =
  "w-full h-10 rounded-[2px] border border-[#CCB499] bg-[#FAF6F1]/40 px-3 text-xs sm:text-sm text-[#4A413C] focus:border-[#714236] focus:bg-white focus:outline-none";

const labelClassName = "block text-xs font-semibold text-[#4A413C] mb-1";

export function AccountAddressesView({
  customer,
  onUpdated,
}: AccountAddressesViewProps) {
  const [editing, setEditing] = useState<"billing" | "shipping" | null>(null);
  const [form, setForm] = useState<AccountAddress>(customer.billing);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const openEditor = (type: "billing" | "shipping") => {
    const base =
      type === "billing" ? customer.billing : customer.shipping;
    setForm({
      first_name: base.first_name || customer.first_name || "",
      last_name: base.last_name || customer.last_name || "",
      company: base.company || "",
      address_1: base.address_1 || "",
      address_2: base.address_2 || "",
      city: base.city || "",
      state: base.state || "Maharashtra",
      postcode: base.postcode || "",
      country: base.country || "India",
      email: base.email || customer.email || "",
      phone: base.phone || "",
    });
    setEditing(type);
    setStatusMsg(null);
    setErrorMsg(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      const res = await fetch("/api/account/addresses", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: editing, address: form }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Failed to save address.");
      }
      onUpdated(data.customer);
      setStatusMsg(data.message);
      setEditing(null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to save address."
      );
    } finally {
      setSaving(false);
    }
  };

  const renderCard = (type: "billing" | "shipping", title: string, addr: AccountAddress) => {
    const hasAddress = Boolean(addr?.address_1 || addr?.city || addr?.postcode);
    return (
      <div className="rounded-[4px] border border-[#CCB499] bg-white overflow-hidden shadow-xs flex flex-col justify-between">
        <div>
          <div className="border-b border-[#CCB499]/70 bg-[#FAF6F1] px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#714236]" />
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#4A413C]">
                {title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => openEditor(type)}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#714236] hover:text-[#191e38] transition-colors cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5" />
              {hasAddress ? "Edit" : "Add"}
            </button>
          </div>

          <div className="p-6 text-xs sm:text-sm text-[#4A413C]/85 space-y-1 leading-relaxed">
            {hasAddress ? (
              <>
                {addr.company && (
                  <p className="font-extrabold uppercase text-[#714236]">
                    {addr.company}
                  </p>
                )}
                <p className="font-bold text-[#191e38]">
                  {`${addr.first_name || ""} ${addr.last_name || ""}`.trim() ||
                    `${customer.first_name} ${customer.last_name}`.trim()}
                </p>
                {addr.address_1 && <p>{addr.address_1}</p>}
                {addr.address_2 && <p>{addr.address_2}</p>}
                <p>
                  {[addr.city, addr.postcode].filter(Boolean).join(" ")}
                </p>
                <p>
                  {[addr.state, addr.country].filter(Boolean).join(", ")}
                </p>
                {type === "billing" && addr.phone && (
                  <p className="pt-2">{addr.phone}</p>
                )}
                {type === "billing" && (addr.email || customer.email) && (
                  <p>{addr.email || customer.email}</p>
                )}
              </>
            ) : (
              <p className="italic text-[#4A413C]/60">
                You have not set up this type of address yet.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[4px] border border-[#CCB499] bg-white p-5 sm:p-6">
        <p className="text-xs sm:text-sm text-[#4A413C]/80">
          The following addresses will be used on the checkout page by default and
          synced directly with your WooCommerce customer profile.
        </p>
      </div>

      {statusMsg && (
        <div className="flex items-center gap-2 rounded-[4px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {errorMsg && (
        <p className="rounded-[4px] border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {errorMsg}
        </p>
      )}

      {editing ? (
        <form
          onSubmit={handleSave}
          className="rounded-[4px] border border-[#CCB499] bg-white p-6 sm:p-8 space-y-5 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-[#CCB499]/60 pb-3">
            <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#191e38]">
              Edit {editing === "billing" ? "Billing" : "Shipping"} Address
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-xs font-bold text-[#714236] underline cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClassName}>First name *</label>
              <input
                type="text"
                required
                value={form.first_name}
                onChange={(e) => setForm((p) => ({ ...p, first_name: e.target.value }))}
                className={inputClassName}
              />
            </div>
            <div>
              <label className={labelClassName}>Last name *</label>
              <input
                type="text"
                required
                value={form.last_name}
                onChange={(e) => setForm((p) => ({ ...p, last_name: e.target.value }))}
                className={inputClassName}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClassName}>Company name</label>
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                className={inputClassName}
              />
            </div>
            <div>
              <label className={labelClassName}>Country / Region *</label>
              <select
                value={form.country}
                onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                className={inputClassName}
              >
                {checkoutCountries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className={labelClassName}>Street address *</label>
            <input
              type="text"
              required
              placeholder="House number and street name"
              value={form.address_1}
              onChange={(e) => setForm((p) => ({ ...p, address_1: e.target.value }))}
              className={inputClassName}
            />
            <input
              type="text"
              placeholder="Apartment, suite, unit, etc. (optional)"
              value={form.address_2}
              onChange={(e) => setForm((p) => ({ ...p, address_2: e.target.value }))}
              className={inputClassName}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClassName}>Town / City *</label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                className={inputClassName}
              />
            </div>
            <div>
              <label className={labelClassName}>State *</label>
              <select
                value={form.state}
                onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
                className={inputClassName}
              >
                {indianStates.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClassName}>PIN Code *</label>
              <input
                type="text"
                required
                value={form.postcode}
                onChange={(e) => setForm((p) => ({ ...p, postcode: e.target.value }))}
                className={inputClassName}
              />
            </div>
          </div>

          {editing === "billing" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClassName}>Phone</label>
                <input
                  type="tel"
                  value={form.phone || ""}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  className={inputClassName}
                />
              </div>
              <div>
                <label className={labelClassName}>Email address *</label>
                <input
                  type="email"
                  required
                  value={form.email || ""}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className={inputClassName}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-[2px] bg-[#191e38] px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#111528] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {saving ? "Saving Address..." : "Save Address"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-[2px] border border-[#CCB499] bg-[#FAF6F1] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#4A413C] hover:border-[#714236] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderCard("billing", "Billing Address", customer.billing)}
          {renderCard("shipping", "Shipping Address", customer.shipping)}
        </div>
      )}
    </div>
  );
}

export default AccountAddressesView;
