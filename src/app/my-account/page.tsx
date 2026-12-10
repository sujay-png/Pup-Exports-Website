import type { Metadata } from "next";
import { AccountShell } from "@/components/account";
import { BrochureHome } from "@/components/home";

export const metadata: Metadata = {
  title: "My Account | PUP Exports Pvt Ltd",
  description:
    "Manage your PUP Exports trade account, view WooCommerce orders, edit saved billing & shipping addresses, and update account details.",
};

export default function MyAccountPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <AccountShell section="dashboard" basePath="/my-account" />
      <BrochureHome />
    </main>
  );
}
