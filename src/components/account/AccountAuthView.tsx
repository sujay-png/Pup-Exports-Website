"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  UserPlus,
} from "lucide-react";
import { accountContentData, type AuthMode } from "@/data/account";
import type { AccountCustomer } from "./types";

const inputClassName =
  "w-full h-11 rounded-[2px] border border-[#CCB499]/80 bg-[#FAF6F1]/40 px-3.5 text-sm text-[#4A413C] placeholder:text-[#4A413C]/45 focus:border-[#714236] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#714236]/15 transition-all";

const labelClassName = "block text-xs font-semibold text-[#4A413C] mb-1.5";

interface AccountAuthViewProps {
  initialMode?: AuthMode;
  onAuthenticated?: (customer: AccountCustomer) => void;
  lostPasswordHref?: string;
}

export function AccountAuthView({
  initialMode = "login",
  onAuthenticated,
  lostPasswordHref = "/account/lost-password",
}: AccountAuthViewProps) {
  const router = useRouter();
  const { breadcrumbs, login, signup } = accountContentData;

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [signupSuccessMsg, setSignupSuccessMsg] = useState<string | null>(null);

  const [loginForm, setLoginForm] = useState({
    identifier: "",
    password: "",
  });

  const [signupEmail, setSignupEmail] = useState("");

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setErrorMsg(null);
    setSignupSuccessMsg(null);
    setShowPassword(false);
  };

  const handleSuccessAuth = (customer: AccountCustomer) => {
    window.dispatchEvent(new Event("pup-account-updated"));
    if (onAuthenticated) {
      onAuthenticated(customer);
    } else {
      router.push("/account");
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!loginForm.identifier.trim() || !loginForm.password) {
      setErrorMsg("Please enter your username/email and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/account/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: loginForm.identifier.trim(),
          password: loginForm.password,
          rememberMe,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Invalid login credentials.");
      }
      handleSuccessAuth(data.customer);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to log in right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSignupSuccessMsg(null);

    if (!signupEmail.trim() || !signupEmail.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/account/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: signupEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Unable to create your account.");
      }
      setSignupSuccessMsg(
        data.message ||
          "Registration successful. Please check your email to set your password."
      );
      setSignupEmail("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to register right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-[#FAF6F1]">
      {/* Top Breadcrumb Bar */}
      <div className="w-full bg-white border-b border-[#CCB499]/50 py-3 px-4">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-widest text-[#4A413C]/70"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 hover:text-[#714236] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-1.5">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && (
                    <ChevronRight className="w-3 h-3 text-[#CCB499] shrink-0" />
                  )}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-[#714236] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#4A413C] font-bold">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <span className="hidden sm:inline-block w-24" aria-hidden="true" />
        </nav>
      </div>

      {/* Centered Login / Register Card */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[520px]">
          <div className="bg-white border border-[#CCB499] rounded-xl shadow-sm p-6 sm:p-10 space-y-6">
            {/* Switch Tabs */}
            <div className="grid grid-cols-2 rounded-[4px] border border-[#CCB499] bg-[#FAF6F1] p-1">
              <button
                type="button"
                onClick={() => switchMode("login")}
                className={`rounded-[2px] py-2.5 text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                  mode === "login"
                    ? "bg-[#191e38] text-white"
                    : "text-[#4A413C]/75 hover:text-[#714236]"
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className={`rounded-[2px] py-2.5 text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                  mode === "signup"
                    ? "bg-[#191e38] text-white"
                    : "text-[#4A413C]/75 hover:text-[#714236]"
                }`}
              >
                Register
              </button>
            </div>

            {mode === "login" ? (
              <div className="space-y-5">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#191e38] tracking-tight">
                    {login.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#4A413C]/75 mt-1.5 leading-relaxed">
                    {login.subtitle}
                  </p>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="login-identifier" className={labelClassName}>
                      Username or email address{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="login-identifier"
                      type="text"
                      required
                      autoComplete="username"
                      placeholder="username or email@company.com"
                      value={loginForm.identifier}
                      onChange={(e) =>
                        setLoginForm((p) => ({
                          ...p,
                          identifier: e.target.value,
                        }))
                      }
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label htmlFor="login-password" className={labelClassName}>
                      Password <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        required
                        autoComplete="current-password"
                        placeholder="Your password"
                        value={loginForm.password}
                        onChange={(e) =>
                          setLoginForm((p) => ({
                            ...p,
                            password: e.target.value,
                          }))
                        }
                        className={`${inputClassName} pr-11`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A413C]/50 hover:text-[#714236] transition-colors cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#4A413C] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="accent-[#714236]"
                      />
                      <span>Remember me</span>
                    </label>

                    <Link
                      href={lostPasswordHref}
                      className="text-xs font-bold text-[#714236] hover:text-[#191e38] underline"
                    >
                      {login.forgotLabel}
                    </Link>
                  </div>

                  {errorMsg && (
                    <p className="rounded-[2px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full h-12 items-center justify-center gap-2 rounded-[2px] bg-[#191e38] text-white text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-[#111528] disabled:opacity-60 transition-all cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>
                      {isSubmitting ? "Signing In..." : login.submitLabel}
                    </span>
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#191e38] tracking-tight">
                    {signup.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#4A413C]/75 mt-1.5 leading-relaxed">
                    {signup.subtitle}
                  </p>
                </div>

                {signupSuccessMsg ? (
                  <div className="rounded-[4px] border border-emerald-300 bg-emerald-50/70 px-4 py-4 text-xs sm:text-sm font-medium text-emerald-800 leading-relaxed">
                    {signupSuccessMsg}
                  </div>
                ) : (
                  <form onSubmit={handleSignupSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="reg-email" className={labelClassName}>
                        Email address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="example@email.com"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        className={inputClassName}
                      />
                    </div>

                    <p className="text-xs text-[#4A413C]/70 leading-relaxed">
                      A link to set your new password will be sent to your email
                      address.
                    </p>

                    {errorMsg && (
                      <p className="rounded-[2px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full h-12 items-center justify-center gap-2 rounded-[2px] bg-[#191e38] text-white text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-[#111528] disabled:opacity-60 transition-all cursor-pointer"
                    >
                      <UserPlus className="h-4 w-4" />
                      <span>
                        {isSubmitting ? "Sending Link..." : signup.submitLabel}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Bottom Switch Prompt matching Screenshot 1 */}
          <div className="mt-6 text-center space-y-1">
            <p className="text-xs sm:text-sm text-[#4A413C]/75">
              {mode === "login" ? login.switchPrompt : signup.switchPrompt}
            </p>
            <button
              type="button"
              onClick={() =>
                switchMode(mode === "login" ? "signup" : "login")
              }
              className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#714236] hover:text-[#191e38] transition-colors cursor-pointer"
            >
              {mode === "login" ? login.switchAction : signup.switchAction}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AccountAuthView;
