import type { Metadata } from "next";
import { PrivacyPolicySection } from "@/components/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy | PUP Exports Pvt Ltd",
  description:
    "Privacy Policy for PUP Exports Private Limited explaining how we collect, use, store, and protect your personal data.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <PrivacyPolicySection />
    </main>
  );
}
