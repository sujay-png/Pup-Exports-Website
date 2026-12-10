"use client";

import React, { useState } from "react";
import { CheckCircle2, Eye, EyeOff, Lock, UserCog } from "lucide-react";
import type { AccountCustomer } from "./types";

interface AccountDetailsViewProps {
  customer: AccountCustomer;
  onUpdated: (customer: AccountCustomer) => void;
}

const inputClassName =
  "w-full h-11 rounded-[2px] border border-[#CCB499] bg-[#FAF6F1]/40 px-3.5 text-xs sm:text-sm text-[#4A413C] focus:border-[#714236] focus:bg-white focus:outline-none";

const labelClassName = "block text-xs font-semibold text-[#4A413C] mb-1.5";

export function AccountDetailsView({
  customer,
  onUpdated,
}: AccountDetailsViewProps) {
  const [firstName, setFirstName] = useState(customer.first_name || "");
  const [lastName, setLastName] = useState(customer.last_name || "");
  const [email, setEmail] = useState(customer.email || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setErrorMsg(null);

    if (newPassword && newPassword !== confirmPassword) {
      setErrorMsg("New password and confirmation do not match.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          newPassword: newPassword || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Unable to update account details.");
      }

      onUpdated(data.customer);
      setNewPassword("");
      setConfirmPassword("");
      setStatusMsg(data.message || "Account details updated successfully.");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to update account details."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[4px] border border-[#CCB499] bg-white overflow-hidden shadow-xs"
    >
      <div className="border-b border-[#CCB499]/70 bg-[#FAF6F1] px-6 py-4 flex items-center gap-2">
        <UserCog className="h-4 w-4 text-[#714236]" />
        <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#4A413C]">
          Account Details
        </h2>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="acc-first-name" className={labelClassName}>
              First name <span className="text-red-600">*</span>
            </label>
            <input
              id="acc-first-name"
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={inputClassName}
            />
          </div>

          <div>
            <label htmlFor="acc-last-name" className={labelClassName}>
              Last name <span className="text-red-600">*</span>
            </label>
            <input
              id="acc-last-name"
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={inputClassName}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="acc-username" className={labelClassName}>
              Username / Display handle
            </label>
            <input
              id="acc-username"
              type="text"
              disabled
              value={customer.username}
              className={`${inputClassName} bg-[#FAF6F1] opacity-75 cursor-not-allowed`}
            />
            <p className="mt-1 text-[11px] text-[#4A413C]/60">
              How your account name appears in order logs and reviews.
            </p>
          </div>

          <div>
            <label htmlFor="acc-email" className={labelClassName}>
              Email address <span className="text-red-600">*</span>
            </label>
            <input
              id="acc-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClassName}
            />
          </div>
        </div>

        {/* Password Change Box */}
        <div className="rounded-[4px] border border-[#CCB499]/70 bg-[#FAF6F1]/60 p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-[#CCB499]/50 pb-2.5">
            <Lock className="h-4 w-4 text-[#714236]" />
            <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#4A413C]">
              Password Change (Optional)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="acc-new-pass" className={labelClassName}>
                New password (leave blank to keep unchanged)
              </label>
              <div className="relative">
                <input
                  id="acc-new-pass"
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className={`${inputClassName} pr-10 bg-white`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A413C]/50 hover:text-[#714236] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="acc-confirm-pass" className={labelClassName}>
                Confirm new password
              </label>
              <input
                id="acc-confirm-pass"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className={`${inputClassName} bg-white`}
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-[2px] bg-[#191e38] px-8 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-[#111528] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {saving ? "Saving Changes..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

export default AccountDetailsView;
