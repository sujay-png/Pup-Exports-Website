export interface BentoRangeItem {
  id: string;
  title: string;
  image: string;
  href: string;
}

export interface WelcomeBentoData {
  heading: string;
  subtitle: string;
  hookQuestion: string;
  storyParagraph: string;
  rangeHeading: string;
  rangeItems: BentoRangeItem[];
}

export const welcomeBentoData: WelcomeBentoData = {
  heading: "Welcome To PUP Exports",
  subtitle: "Corporate Diaries, Custom Notebooks & B2B Gifts",
  hookQuestion:
    "Are you looking for high-quality corporate diaries, notebooks, and gifts to elevate your brand’s professional image?",
  storyParagraph:
    "Welcome to PUP Exports, a B2B business dedicated to manufacturing and supplying bespoke corporate stationery and gifting solutions. Our products are eco-friendly and perfectly suited for corporate use. Whether you need everyday office notebooks or premium B2B gifts, we supply fully customizable products made from high-quality leather and vegan leather.",
  rangeHeading: "Our Custom B2B Range",
  rangeItems: [
    {
      id: "newhide",
      title: "NewHide Notebooks",
      image: "/images/notebooks/newhide-notebook.webp",
      href: "/notebooks",
    },
    {
      id: "finegrain",
      title: "FineGrain Notebooks",
      image: "/images/notebooks/finegrain-notebook.webp",
      href: "/notebooks",
    },
    {
      id: "saharahide",
      title: "SaharaHide Notebooks",
      image: "/images/notebooks/saharahide-notebook.webp",
      href: "/notebooks",
    },
  ],
};

export default welcomeBentoData;
