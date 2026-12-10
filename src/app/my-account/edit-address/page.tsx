import type { Metadata } from "next";
import { AccountShell } from "@/components/account";
import { BrochureHome } from "@/components/home";

export const metadata: Metadata = {
  title: "Addresses | My Account | PUP Exports Pvt Ltd",
  description:
    "Manage your default billing and shipping addresses for faster wholesale checkout at PUP Exports Pvt Ltd.",
};

export default function MyAccountEditAddressPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <AccountShell section="addresses" basePath="/my-account" />
      <BrochureHome />
    </main>
  );
}
