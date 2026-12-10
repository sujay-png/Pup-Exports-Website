import type { Metadata } from "next";
import { AccountShell } from "@/components/account";
import { BrochureHome } from "@/components/home";

export const metadata: Metadata = {
  title: "Account Details | My Account | PUP Exports Pvt Ltd",
  description:
    "Edit your contact name, registered email address, and account password for PUP Exports Pvt Ltd.",
};

export default function MyAccountEditAccountPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <AccountShell section="details" basePath="/my-account" />
      <BrochureHome />
    </main>
  );
}
