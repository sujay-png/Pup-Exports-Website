import type { Metadata } from "next";
import { AccountAuthView } from "@/components/account";
import { BrochureHome } from "@/components/home";

export const metadata: Metadata = {
  title: "Log In | PUP Exports Pvt Ltd",
  description:
    "Log in to your PUP Exports trade account for bulk pricing and customisation features.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <AccountAuthView initialMode="login" />
      <BrochureHome />
    </main>
  );
}
