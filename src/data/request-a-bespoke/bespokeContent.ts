export interface BespokeContentData {
  breadcrumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  intro: string;
  email: string;
  phone: string;
  image: string;
  imageAlt: string;
  materialOptions: string[];
  brandingOptions: string[];
  quantityOptions: string[];
}

export const bespokeContentData: BespokeContentData = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Bespoke" },
  ],
  eyebrow: "Made-to-Order Craftsmanship",
  title: "Request a Bespoke Order",
  intro:
    "For your made to order enquiry of diaries, notebooks or gifts please complete the below form or contact our team.",
  email: "info@pupexports.com",
  phone: "+91 74100 10007",
  image: "/images/about/blind-embossed.jpg",
  imageAlt: "Bespoke blind-embossed leather craftsmanship at PUP Exports",
  materialOptions: [
    "Leather",
    "Vegan Leather",
    "Recycled Leather",
    "E-Leather",
    "Coverlux Full Colour",
  ],
  brandingOptions: [
    "Debossing",
    "Foil Stamping",
    "Blind Embossing",
    "Full Colour Print",
    "Colour Transfer Print",
  ],
  quantityOptions: [
    "Less than 100",
    "100 – 250",
    "250 – 500",
    "500 – 1,000",
    "1,000+",
  ],
};

export default bespokeContentData;
