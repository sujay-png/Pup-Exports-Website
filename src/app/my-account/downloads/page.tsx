import type { Metadata } from "next";
import { AccountShell } from "@/components/account";
import { BrochureHome } from "@/components/home";

export const metadata: Metadata = {
  title: "Downloads | My Account | PUP Exports Pvt Ltd",
  description:
    "Access your downloadable product assets, artwork specifications, and wholesale stationery resources.",
};

export default function MyAccountDownloadsPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <AccountShell section="downloads" basePath="/my-account" />
      <BrochureHome />
    </main>
  );
}
