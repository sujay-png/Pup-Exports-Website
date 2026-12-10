import type { Metadata } from "next";
import { Suspense } from "react";
import { SetPasswordView } from "@/components/account";
import { BrochureHome } from "@/components/home";

export const metadata: Metadata = {
  title: "Set Password | My Account | PUP Exports Pvt Ltd",
  description: "Set a password for your new PUP Exports Pvt Ltd account.",
};

export default function MyAccountSetPasswordPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <Suspense fallback={<div className="h-96 bg-[#FAF6F1]" />}>
        <SetPasswordView loginHref="/my-account" />
      </Suspense>
      <BrochureHome />
    </main>
  );
}
