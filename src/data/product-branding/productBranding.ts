export type BrandingCategory =
  | "Foil & Embossing"
  | "Print & Colour"
  | "Pages & Finishing"
  | "Packaging & Binding";

export interface BrandingTechnique {
  id: string;
  title: string;
  category: BrandingCategory;
  summary: string;
  image: string;
  imageAlt: string;
}

export const productBrandingHeroData = {
  eyebrow: "Customisation & Craftsmanship",
  title: "Product Branding",
  description:
    "Make your product truly yours by adding a touch of elegance and personalisation. From gold foil and blind embossing to Pantone colour matching and gilt page edges, craft branded diaries, notebooks, and gifts that leave a lasting impression.",
  primaryCtaLabel: "Request Bespoke Quote",
  primaryCtaHref: "/request-a-bespoke",
  secondaryCtaLabel: "Contact Our Team",
  secondaryCtaHref: "/contact",
  heroImage:
    "https://pupexports.com/wp-content/uploads/2025/02/1.Gold-Foil-Blocking-1.jpg",
  heroImageAlt: "Gold foil blocking custom product branding",
};

export const brandingCategories: BrandingCategory[] = [
  "Foil & Embossing",
  "Print & Colour",
  "Pages & Finishing",
  "Packaging & Binding",
];

export const brandingTechniquesData: BrandingTechnique[] = [
  {
    id: "gold-foil-blocking",
    title: "Gold Foil Blocking",
    category: "Foil & Embossing",
    summary:
      "Classic metallic gold foil stamped into the cover for timeless executive appeal.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/1.Gold-Foil-Blocking-1.jpg",
    imageAlt: "Gold Foil Blocking on corporate diary cover",
  },
  {
    id: "silver-foil-blocking",
    title: "Silver Foil Blocking",
    category: "Foil & Embossing",
    summary:
      "Crisp silver metallic foil blocking that delivers sharp contrast on dark or muted covers.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/2.Silver-Foil-Blocking-1.jpg",
    imageAlt: "Silver Foil Blocking on corporate diary cover",
  },
  {
    id: "coloured-foil",
    title: "Coloured Foil",
    category: "Foil & Embossing",
    summary:
      "Vibrant pigment and metallic foil shades tailored to complement your brand palette.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/4.Coloured-Foil-2.jpg",
    imageAlt: "Coloured Foil stamped corporate stationery",
  },
  {
    id: "blind-embossed",
    title: "Blind Embossed",
    category: "Foil & Embossing",
    summary:
      "Heat-pressed debossing without foil for a subtle, tactile tonal impression—especially striking on thermo-changing PU.",
    image: "/images/about/5.Blind-embossed-1.jpg",
    imageAlt: "Blind Embossed logo impression on leather-effect cover",
  },
  {
    id: "individual-names",
    title: "Individual Names",
    category: "Foil & Embossing",
    summary:
      "Personalise every diary or notebook with each recipient's name or initials in matching foil.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/3.Individual-Names-1.png",
    imageAlt: "Individual Names personalisation on diaries",
  },
  {
    id: "screen-print",
    title: "Screen Print",
    category: "Print & Colour",
    summary:
      "Clean, opaque ink printing ideal for bold single- or multi-spot brand marks on covers.",
    image:
      "https://pupexports.com/wp-content/uploads/2024/10/Screen-Print-5-scaled.webp",
    imageAlt: "Screen Print branding on notebook cover",
  },
  {
    id: "full-colour-transfer-printing",
    title: "Full Colour Transfer Printing",
    category: "Print & Colour",
    summary:
      "High-definition full-colour reproduction for gradients, crests, and intricate artwork.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/admin-ajax-6-1.jpg",
    imageAlt: "Full Colour Transfer Printing on cover",
  },
  {
    id: "pantone-colour-matching",
    title: "Pantone Colour Matching",
    category: "Print & Colour",
    summary:
      "Bespoke cover materials, stitching, and print matched accurately to your corporate Pantone reference.",
    image:
      "https://pupexports.com/wp-content/uploads/2023/02/Pantone-Colour-Matching-scaled-jpg.webp",
    imageAlt: "Pantone Colour Matching cover material swatches",
  },
  {
    id: "decal-printing",
    title: "Decal Printing",
    category: "Print & Colour",
    summary:
      "Precision domed or recessed cover decals for detailed, full-colour emblem presentation.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/9.1.Decal-Printing-1.jpg",
    imageAlt: "Decal Printing emblem finish on diary",
  },
  {
    id: "printed-ribbon-markers",
    title: "Printed Ribbon Markers",
    category: "Pages & Finishing",
    summary:
      "Woven or satin page markers custom-printed with your logo or brand tagline.",
    image:
      "https://pupexports.com/wp-content/uploads/2023/02/Printed-Ribbon-Markers-scaled-jpg.webp",
    imageAlt: "Printed Ribbon Markers inside diary",
  },
  {
    id: "gilt-corners",
    title: "Gilt Corners",
    category: "Pages & Finishing",
    summary:
      "Protective metallic corner fittings in gold or silver that elevate classic padded covers.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/Glit-Corner1-1.jpg",
    imageAlt: "Gilt Corners metallic diary detail",
  },
  {
    id: "gilt-or-silver-page-edges",
    title: "Gilt Or Silver Page Edges",
    category: "Pages & Finishing",
    summary:
      "Lustrous gilded or silvered book block edges for a refined, retail-luxury presentation.",
    image:
      "https://pupexports.com/wp-content/uploads/2024/11/12.Coloured-Page-Edges1-jpg.webp",
    imageAlt: "Gilt or silver page edges on diary block",
  },
  {
    id: "coloured-page-edges",
    title: "Coloured Page Edges",
    category: "Pages & Finishing",
    summary:
      "Custom sprayed edge colours coordinated with your brand identity or cover stitch.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/12.Coloured-Page-Edges-1.png",
    imageAlt: "Coloured Page Edges in custom shades",
  },
  {
    id: "full-colour-special-matter",
    title: "Full Colour Special Matter Inserted",
    category: "Pages & Finishing",
    summary:
      "Tip-in full-colour advertising pages, company profiles, or custom endpapers bound inside.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/15.Full-Colour-Special-Matter-Inserted.jpg",
    imageAlt: "Full Colour Special Matter Inserted pages",
  },
  {
    id: "stock-book-blocks",
    title: "Stock Book Blocks",
    category: "Packaging & Binding",
    summary:
      "Ready-to-brand Day Per Page and Week to View internal blocks on crisp FSC paper.",
    image:
      "https://pupexports.com/wp-content/uploads/2023/01/UC65-Spread-Day-Per-Page-jpg.webp",
    imageAlt: "Stock Book Blocks Day Per Page spread",
  },
  {
    id: "wiro-bound-garage-diary",
    title: "Wiro Bound Garage Diary",
    category: "Packaging & Binding",
    summary:
      "Durable twin-wire bound layouts with full-colour encapsulated covers built for workshop use.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/01/Coverlux-CMYK-Custom-Printed-Diaries-WEB.jpeg",
    imageAlt: "Wiro Bound Garage Diary with custom cover",
  },
  {
    id: "bespoke-garage-diary-layouts",
    title: "Bespoke Garage Diary Layouts",
    category: "Packaging & Binding",
    summary:
      "Custom appointment columns and service-bay schedules tailored specifically for automotive teams.",
    image:
      "https://pupexports.com/wp-content/uploads/2023/02/Bespoke-Garage-Diary-Layouts-scaled-jpg.webp",
    imageAlt: "Bespoke Garage Diary Layouts spread",
  },
  {
    id: "presentation-boxes",
    title: "Presentation Boxes",
    category: "Packaging & Binding",
    summary:
      "Branded rigid gift boxes and sleeves that turn every diary or gift set into an executive unboxing experience.",
    image:
      "https://pupexports.com/wp-content/uploads/2025/02/Presentation-Box.jpg",
    imageAlt: "Presentation Boxes for corporate diaries and gifts",
  },
];
