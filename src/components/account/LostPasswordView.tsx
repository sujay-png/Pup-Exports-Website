"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ChevronRight, KeyRound } from "lucide-react";
import { accountContentData } from "@/data/account";

interface LostPasswordViewProps {
  loginHref?: string;
}

export function LostPasswordView({
  loginHref = "/account",
}: LostPasswordViewProps) {
  const { forgot } = accountContentData;
  const [userLogin, setUserLogin] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!userLogin.trim()) {
      setErrorMsg("Please enter your username or email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/account/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userLogin: userLogin.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Unable to send password reset.");
      }
      setSuccessMsg(data.message);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to request reset right now."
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
            <span className="text-[#4A413C] font-bold">Lost Password</span>
          </div>

          <span className="hidden sm:inline-block w-24" aria-hidden="true" />
        </nav>
      </div>

      <div className="mx-auto max-w-lg px-4 py-14 sm:py-20">
        <div className="rounded-xl border border-[#CCB499] bg-white p-7 sm:p-10 shadow-sm space-y-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF6F1] border border-[#CCB499]/70 text-[#714236]">
            <KeyRound className="h-5 w-5" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-extrabold text-[#191e38]">
              {forgot.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#4A413C]/75 leading-relaxed">
              {forgot.subtitle}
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
                className="inline-block w-full text-center rounded-[2px] bg-[#191e38] py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#111528] transition-colors"
              >
                {forgot.backLabel}
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="lost-user-login"
                  className="block text-xs font-semibold text-[#4A413C] mb-1.5"
                >
                  Username or email <span className="text-red-600">*</span>
                </label>
                <input
                  id="lost-user-login"
                  type="text"
                  required
                  value={userLogin}
                  onChange={(e) => setUserLogin(e.target.value)}
                  placeholder="username or email@company.com"
                  className="w-full h-11 rounded-[2px] border border-[#CCB499] bg-[#FAF6F1]/40 px-3.5 text-sm text-[#4A413C] focus:border-[#714236] focus:bg-white focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p className="rounded-[2px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Link
                  href={loginHref}
                  className="text-xs font-bold uppercase tracking-wider text-[#714236] underline hover:text-[#191e38]"
                >
                  {forgot.backLabel}
                </Link>

                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-[2px] bg-[#191e38] px-7 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#111528] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? "Sending..." : forgot.submitLabel}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default LostPasswordView;
