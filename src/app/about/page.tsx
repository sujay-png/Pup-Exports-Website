import type { Metadata } from "next";
import {
  AboutClosingBanner,
  AboutClosingTaglineSection,
  AboutHeroSection,
  CommitmentSection,
  ExpertiseSection,
  OurStorySection,
  OurValuesSection,
  PremiumLeatherGiftsSection,
  WhoWeWorkWithSection,
  WhyChooseSection,
} from "@/components/about";

export const metadata: Metadata = {
  title: "About Us | PUP Exports Pvt Ltd",
  description:
    "At PUP Exports Pvt Ltd, we are passionate specialists in the craftsmanship-led manufacturing and finishing of retail-quality customised diaries, notebooks, and premium leather gifts.",
};

export default function AboutPage() {
  return (
    <main className="w-full bg-white text-navy-900">
      <AboutHeroSection />
      <OurStorySection />
      <ExpertiseSection />
      <PremiumLeatherGiftsSection />
      <OurValuesSection />
      <CommitmentSection />
      <WhyChooseSection />
      <WhoWeWorkWithSection />
      <AboutClosingBanner />
      <AboutClosingTaglineSection />
    </main>
  );
}
