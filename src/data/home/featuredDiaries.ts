export interface FeaturedDiariesData {
  title: string;
  description: string;
  bannerImage: string;
  ctaLabel: string;
  ctaHref: string;
}

export const featuredDiariesData: FeaturedDiariesData = {
  title: "Featured Premium Diaries",
  description:
    "A diary is the one gift that stays on your client's desk every single day of the year. Ours go further — fully customisable with your logo, colours, slogan, or imagery, each one becomes a branded keepsake worth holding onto. Choose your cover, personalise the pages, and let us craft a diary that truly reflects who you are.",
  bannerImage: "/images/quality-diaries/fg-diary-range.webp",
  ctaLabel: "Explore Diaries",
  ctaHref: "/diaries",
};

export default featuredDiariesData;
