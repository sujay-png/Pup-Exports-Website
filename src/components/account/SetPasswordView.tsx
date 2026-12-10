"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Eye,
  EyeOff,
} from "lucide-react";

interface SetPasswordViewProps {
  loginHref?: string;
}

const inputClassName =
  "w-full h-11 rounded-[4px] border border-[#CCB499]/80 bg-[#FAF6F1]/55 px-3.5 pr-11 text-sm text-[#4A413C] placeholder:text-[#4A413C]/45 focus:border-[#714236] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#714236]/15 transition-all";

export function SetPasswordView({
  loginHref = "/my-account",
}: SetPasswordViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!token) {
      setErrorMsg(
        "Missing set-password token. Please open the link from your welcome email."
      );
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/account/set-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Unable to set password.");
      }

      window.dispatchEvent(new Event("pup-account-updated"));
      setSuccessMsg(data.message || "Your password has been saved.");
      setTimeout(() => {
        router.push(loginHref);
      }, 1500);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to set password."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-[#FAF6F1]">
      <div className="w-full bg-white border-b border-[#CCB499]/50 py-3 px-4">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-widest text-[#4A413C]/70"
        >
          <Link
            href={loginHref}
            className="inline-flex items-center gap-1.5 hover:text-[#714236] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Login</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <Link href="/" className="hover:text-[#714236] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-[#CCB499]" />
            <Link
              href={loginHref}
              className="hover:text-[#714236] transition-colors"
            >
              My Account
            </Link>
            <ChevronRight className="w-3 h-3 text-[#CCB499]" />
            <span className="text-[#4A413C] font-bold">Set Password</span>
          </div>

          <span className="hidden sm:inline-block w-24" aria-hidden="true" />
        </nav>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-14 sm:py-20">
        <div className="rounded-lg border border-[#CCB499]/70 bg-white p-7 sm:p-10 shadow-xs space-y-6">
          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#191e38] tracking-tight">
              My Account
            </h1>
            <p className="text-xs sm:text-sm text-[#4A413C]/80">
              Enter a new password below.
            </p>
          </div>

          {successMsg ? (
            <div className="space-y-5">
              <div className="flex items-start gap-2.5 rounded-[4px] border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
              <Link
                href={loginHref}
                className="inline-block rounded-[4px] bg-[#191e38] px-8 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors"
              >
                Go to My Account
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="set-new-password"
                  className="block text-xs sm:text-sm font-semibold text-[#4A413C] mb-1.5"
                >
                  New password <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <input
                    id="set-new-password"
                    type={showNewPwd ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClassName}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPwd((p) => !p)}
                    aria-label={
                      showNewPwd ? "Hide new password" : "Show new password"
                    }
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4A413C]/65 hover:text-[#714236] cursor-pointer"
                  >
                    {showNewPwd ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="set-confirm-password"
                  className="block text-xs sm:text-sm font-semibold text-[#4A413C] mb-1.5"
                >
                  Re-enter new password <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <input
                    id="set-confirm-password"
                    type={showConfirmPwd ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={inputClassName}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPwd((p) => !p)}
                    aria-label={
                      showConfirmPwd
                        ? "Hide confirmation password"
                        : "Show confirmation password"
                    }
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4A413C]/65 hover:text-[#714236] cursor-pointer"
                  >
                    {showConfirmPwd ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <p className="rounded-[4px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {errorMsg}
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-[4px] bg-[#191e38] px-10 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default SetPasswordView;
