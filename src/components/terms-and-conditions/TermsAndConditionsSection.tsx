import React from "react";
import { LegalDocumentSection } from "@/components/ui/legal-document-section";
import { termsAndConditionsData } from "@/data/terms-and-conditions";

export function TermsAndConditionsSection() {
  return <LegalDocumentSection data={termsAndConditionsData} />;
}

export default TermsAndConditionsSection;
