export interface BrochureData {
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
  coverImage: string;
  coverAlt: string;
}

export const brochureData: BrochureData = {
  title: "Our Brochure",
  description:
    "Click the link below to view or download a PDF of our complete diary and notebook range.",
  buttonLabel: "View our Brochure",
  href: "/catalog.pdf",
  coverImage: "/images/brochure-cover.webp",
  coverAlt: "PUP Exports Trade Brochure — The 2025/26 Collection",
};

export default brochureData;
