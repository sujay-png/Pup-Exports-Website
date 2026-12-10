export interface CtaStat {
  value: string;
  label: string;
}

export interface CtaButton {
  label: string;
  href: string;
  icon?: string;
  primary?: boolean;
}

export interface HomeCtaData {
  eyebrow: string;
  heading: string;
  subheading: string;
  buttons: CtaButton[];
  stats: CtaStat[];
}

export const homeCtaData: HomeCtaData = {
  eyebrow: "Trusted Global B2B Manufacturer",
  heading: "Elevate Your Brand Identity with Bespoke Corporate Supply",
  subheading:
    "Partner with PUP Exports for custom embossed leather diaries, premium notebook editions, and complete executive gift collections delivered on schedule.",
  buttons: [
    {
      label: "Request Corporate Quote",
      href: "/contact",
      primary: true,
    },
    {
      label: "Explore 2026 Collection",
      href: "/diaries",
      primary: false,
    },
  ],
  stats: [
    { value: "100%", label: "Eco-Friendly & Vegan" },
    { value: "500+", label: "Corporate Clients" },
    { value: "Custom", label: "Die & Foil Debossing" },
    { value: "Global", label: "Export Distribution" },
  ],
};

export default homeCtaData;
