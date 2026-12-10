export interface GiftsBannerData {
  breadcrumbs: { label: string; href?: string }[];
  title: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
}

export const giftsBannerData: GiftsBannerData = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Gifts" },
  ],
  title: "Our Leather and Vegan Leather Gifts",
  description:
    "Whether you need vegan leather or natural leather gifts for your hospitality, travel, or corporate clients, we have the perfect selection for you. Our gifts are crafted with care and precision, and customized with your choice of branding techniques and colors. If you have a specific vision in mind, our design team will help you bring it to life with a unique product that will make your clients stand out from the crowd. We also offer bespoke manufacturing for your convenience.",
  heroImage: "/images/gifts/gift-banner.webp",
  heroImageAlt: "PUP Exports Leather and Vegan Leather Gifts Collection",
};

export default giftsBannerData;
