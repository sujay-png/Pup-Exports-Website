export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  tagline: string;
  href: string;
  buttonText: string;
  secondaryLabel: string;
  secondaryHref: string;
  image: string;
  imageAlt: string;
}

export const heroSlidesData: HeroSlide[] = [
  {
    id: "diaries",
    eyebrow: "Executive Diaries",
    title: "Your Brand, Our Craftsmanship",
    tagline:
      "Elevate your corporate gifting and bespoke merchandise with our expertly customised diaries and leather goods.",
    href: "/diaries",
    buttonText: "Explore Diaries",
    secondaryLabel: "Bespoke Orders",
    secondaryHref: "/request-a-bespoke",
    image: "/images/Banner diaries/diaries-hero-banner.webp",
    imageAlt: "PUP Exports custom corporate diaries collection",
  },
  {
    id: "notebooks",
    eyebrow: "Notebooks",
    title: "Smart, Stylish & Customisable",
    tagline:
      "Premium hardcover and soft-touch Vegan Leather notebooks crafted for everyday boardroom impressions.",
    href: "/notebooks",
    buttonText: "Explore Notebooks",
    secondaryLabel: "Bespoke Orders",
    secondaryHref: "/request-a-bespoke",
    image: "/images/notebooks/notebooks-banner.webp",
    imageAlt: "PUP Exports bespoke corporate notebooks",
  },
  {
    id: "gifts",
    eyebrow: "Corporate Gifts",
    title: "Curated Leather Gift Suites",
    tagline:
      "Tailored hospitality, travel, and executive gift collections finished with your brand's signature touch.",
    href: "/gifts",
    buttonText: "Explore Gifts",
    secondaryLabel: "Bespoke Orders",
    secondaryHref: "/request-a-bespoke",
    image: "/images/gifts/gift-banner.webp",
    imageAlt: "PUP Exports leather and vegan leather gifts",
  },
  {
    id: "saharahide",
    eyebrow: "SaharaHide Range",
    title: "Soft-Grained Vegan Luxury",
    tagline:
      "Deep tactile grain finish engineered for crisp blind debossing, paired with archival cream paper.",
    href: "/diaries",
    buttonText: "Explore Diaries",
    secondaryLabel: "Request a Quote",
    secondaryHref: "/contact",
    image: "/images/quality-diaries/sh-diaries.webp",
    imageAlt: "SaharaHide vegan leather diaries",
  },
  {
    id: "smoothgrain",
    eyebrow: "SmoothGrain Range",
    title: "Contemporary Colourways",
    tagline:
      "Vibrant matt-finish vegan leather with Smyth-sewn durability and precision foil-blocked branding.",
    href: "/diaries",
    buttonText: "Explore Diaries",
    secondaryLabel: "Request a Quote",
    secondaryHref: "/contact",
    image: "/images/quality-diaries/sg.webp",
    imageAlt: "SmoothGrain contemporary diaries",
  },
];

export default heroSlidesData;
