import React from "react";
import { LegalDocumentSection } from "@/components/ui/legal-document-section";
import { privacyPolicyData } from "@/data/privacy-policy";

export function PrivacyPolicySection() {
  return <LegalDocumentSection data={privacyPolicyData} />;
}

export default PrivacyPolicySection;
