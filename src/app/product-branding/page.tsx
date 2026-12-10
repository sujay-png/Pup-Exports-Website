import type { Metadata } from "next";
import {
  ProductBrandingHero,
  BrandingTechniquesGallery,
  BrandingCtaSection,
} from "@/components/product-branding";

export const metadata: Metadata = {
  title: "Product Branding | PUP Exports Pvt Ltd",
  description:
    "Explore foil blocking, blind embossing, Pantone colour matching, gilt page edges, and bespoke diary & notebook branding options.",
};

export default function ProductBrandingPage() {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C] flex flex-col">
      <ProductBrandingHero />
      <BrandingTechniquesGallery />
      <BrandingCtaSection />
    </main>
  );
}
