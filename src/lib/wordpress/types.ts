export interface WCImage {
  id: number;
  src: string;
  name: string;
  alt: string;
}

export interface WCCategory {
  id: number;
  name: string;
  slug: string;
}

export interface WCCategoryNode extends WCCategory {
  parent: number;
  count: number;
  description: string;
  image?: { id: number; src: string; name: string; alt: string } | null;
}

export interface WCAttribute {
  id: number;
  name: string;
  position: number;
  visible: boolean;
  variation: boolean;
  options: string[];
}

export interface WCProductMetaItem {
  id: number;
  key: string;
  value: unknown;
}

export interface WCCustomTab {
  id: string;
  title: string;
  content: string;
}

export interface WCPriceTier {
  minQty: number;
  maxQty: number | null;
  label: string;
  price: number;
}

export interface WCProduct {
  id: number;
  name: string;
  slug: string;
  type: string;
  status: string;
  permalink: string;
  sku: string;
  short_description: string;
  description: string;
  on_sale: boolean;
  price: string;
  regular_price: string;
  sale_price: string;
  price_html: string;
  average_rating: string;
  rating_count: number;
  images: WCImage[];
  categories: WCCategory[];
  tags: { id: number; name: string; slug: string }[];
  attributes: WCAttribute[];
  stock_status: "instock" | "outofstock" | "onbackorder";
  purchasable: boolean;
  meta_data?: WCProductMetaItem[];
}

export interface WCProductVariation {
  id: number;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  stock_status: "instock" | "outofstock" | "onbackorder";
  image?: WCImage;
  attributes: { id: number; name: string; option: string }[];
}

export interface ProductQueryOptions {
  category?: string | number;
  per_page?: number;
  page?: number;
  search?: string;
  order?: "asc" | "desc";
  orderby?: "date" | "title" | "price" | "popularity" | "rating";
  featured?: boolean;
}
export interface WPMedia {
  id: number;
  source_url: string;
  alt_text: string;
}
export interface WPTerm {
  id: number;
  name: string;
  slug: string;
  taxonomy: string;
}
export interface WPPost {
  id: number;
  date: string;
  slug: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  _embedded?: {
    "wp:featuredmedia"?: WPMedia[];
    "wp:term"?: WPTerm[][];
    author?: { id: number; name: string }[];
  };
}