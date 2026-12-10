export interface DiariesBannerData {
  breadcrumbs: { label: string; href?: string }[];
  title: string;
  description: string;
  heroImage: string;
}

export const diariesBannerData: DiariesBannerData = {
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Diaries" },
  ],
  title: "Our Diaries",
  description:
    "Nothing beats a classic promotional gift that keeps your clients connected to your brand every day of the year. Our high quality diaries are more than just calendars – they are customizable canvases that showcase your unique style and vision. Whether you want to add your logo, slogan, images, or colors, we can help you craft a diary that reflects your identity and values. Let us help you create a memorable gift that your clients will love to use and display year after year.",
  heroImage: "/images/Banner diaries/diaries-hero-banner.webp",
};

export default diariesBannerData;
