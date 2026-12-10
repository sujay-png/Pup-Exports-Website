export interface GiftCollectionsData {
  title: string;
  description: string;
  bannerImage: string;
  ctaLabel: string;
  ctaHref: string;
}

export const giftCollectionsData: GiftCollectionsData = {
  title: "Gift Collections",
  description:
    "From hospitality to travel to corporate — our leather gift range covers every sector and every brief. Choose from vegan or natural leather, pick your branding technique and colours, and we'll handle the rest. Have something specific in mind? Our design team works with you from concept to finished product, with UK bespoke manufacturing available for truly one-of-a-kind pieces.",
  bannerImage: "/images/about/corporate-gift-collection.jpg",
  ctaLabel: "Explore Gifts",
  ctaHref: "/gifts",
};

export default giftCollectionsData;
