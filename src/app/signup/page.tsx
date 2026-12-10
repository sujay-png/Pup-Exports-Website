import type { Metadata } from "next";
import { AccountAuthView } from "@/components/account";
import { BrochureHome } from "@/components/home";

export const metadata: Metadata = {
  title: "Sign Up | PUP Exports Pvt Ltd",
  description:
    "Create your PUP Exports trade account for bulk diary pricing, custom notebooks, and corporate gifting solutions.",
};

export default function SignupPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <AccountAuthView initialMode="signup" />
      <BrochureHome />
    </main>
  );
}
