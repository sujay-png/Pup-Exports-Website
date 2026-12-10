export interface GiftCollectionItem {
  id: string;
  categorySlug: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export const giftCollectionsData: GiftCollectionItem[] = [
  {
    id: "travel-gift-collection",
    categorySlug: "travel-gift-collection",
    title: "Travel Gift Collection",
    description:
      "Travel in style with our exquisite leather gifts, made from the best quality leather or vegan leather in India. Choose personalised gifts from our selection of passport holders, luggage tags and travel wallets, and customize them with your choice of foil color or debossing. Or let us create a bespoke design for you, using recycled or E-Leather materials. Our leather gifts are the ultimate travel companions, adding elegance and flair to your journey.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/gifts/travel-gift-collection",
    image: "/images/gifts/travel-gifts.webp",
    imageAlt: "Travel Gift Collection passport holders, luggage tags, and travel wallets",
  },
  {
    id: "hospitality-gift-collection",
    categorySlug: "hospitality-gift-collection",
    title: "Hospitality Gift Collection",
    description:
      "Make your guests feel welcome and pampered with our hospitality personalised gifts, tailored to suit your needs and budget. Whether you need large quantities of affordable items or exclusive leather products for premium venues and brands, we have you covered. We offer a variety of gifts, such as coasters, menu holders, bill wallets, door hangers and key fobs, all made with quality materials and craftsmanship. You can also customize your gifts with your own logo and branding, using our range of techniques. Our hospitality gifts are the perfect way to enhance your service and reputation.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/gifts/hospitality-gift-collection",
    image: "/images/gifts/Hospitality-Gift-Collection-jpg.webp",
    imageAlt: "Hospitality Gift Collection menu holders, coasters, and bill wallets",
  },
  {
    id: "corporate-gift-collection",
    categorySlug: "corporate-gift-collection",
    title: "Corporate Gift Collection",
    description:
      "Show your appreciation and professionalism with our corporate gifts, made from the vegan leather. We have a wide range of gifts to suit your needs and budget, from Indian stock or from our custom service. Choose personalized gifts from our attractive ring binder folders, document holders, desk items and more, and add your own branding and style. We also offer eco-friendly options, such as E-leather in any color you want, or recycled leather. Our corporate gifts are the ideal way to impress your clients and partners.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/gifts/corporate-gift-collection",
    image: "/images/gifts/Corporate-Gift-Collection.webp",
    imageAlt: "Corporate Gift Collection ring binders, document holders, and desk items",
  },
];

export default giftCollectionsData;
