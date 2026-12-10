export interface NotebooksBannerData {
  breadcrumbs: { label: string; href?: string }[];
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaHref: string;
  heroImage: string;
}

export const notebooksBannerData: NotebooksBannerData = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Notebooks" },
  ],
  title: "Our Notebooks",
  paragraphs: [
    "Smart, stylish and contemporary notebooks. The notebook is consistently one of the most popular promotional gifts across all industries. Available from our stock ranges when time is of the essence; or made to order with up to 24 pages of your own bespoke printed pages.",
    "Our notebooks will reflect your desire to supply premium quality products at affordable prices. Create an impactful promotion with a fully custom designed notebook or select from our stock range to instantly impress. Whether you choose our premium leather or soft touch Vegan Leather covers, these can be combined with quality paper to produce an exclusive product that reflects your clients' brand values.",
  ],
  ctaLabel: "Request a Quote",
  ctaHref: "/contact",
  heroImage: "/images/notebooks/notebooks-banner.webp",
};

export default notebooksBannerData;
