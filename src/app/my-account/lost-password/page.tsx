import type { Metadata } from "next";
import { LostPasswordView } from "@/components/account";
import { BrochureHome } from "@/components/home";

export const metadata: Metadata = {
  title: "Lost Password | My Account | PUP Exports Pvt Ltd",
  description:
    "Reset the password for your PUP Exports Pvt Ltd trade account.",
};

export default function MyAccountLostPasswordPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <LostPasswordView loginHref="/my-account" />
      <BrochureHome />
    </main>
  );
}
