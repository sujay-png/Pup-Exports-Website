export interface DiaryRangeItem {
  id: string;
  categorySlug: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  imageFit?: "cover" | "contain";
}

export const diaryRangesData: DiaryRangeItem[] = [
  {
    id: "finegrain",
    categorySlug: "finegrain-padded-diaries",
    title: "FineGrain",
    description:
      "Our FineGrain range is a classic choice for those who want a robust and hard-wearing quality Diary that looks and feels like real leather. The Smyth sewn page sections ensure strength and durability, while the white paper is perfect for. You can choose from a range of traditional stock colors and sizes or opt for a made-to-order option.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/diaries/finegrain-padded-diaries",
    image: "/images/quality-diaries/fg-diary-range.webp",
    imageAlt: "FineGrain corporate diary collection",
    imageClassName: "scale-[1.48]",
  },
  {
    id: "finegrain-deluxe",
    categorySlug: "finegrain-deluxe-diaries",
    title: "FineGrain Deluxe",
    description:
      "Experience the elegance and durability of our Classic FineGrain faux leather material, deluxe edition. This cover is crafted with Smyth sewn sections for extra strength and longevity. The cream paper is adorned with gilt page edges and two gilt corners, adding a touch of luxury and sophistication. A gold ribbon marker helps you keep track of your notes and appointments. You'll also find general information pages, full colour maps of National Rail and London Underground. Choose from a variety of traditional stock colours to suit your style and personality.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/diaries/finegrain-deluxe-diaries",
    image: "/images/quality-diaries/fg5-1.webp",
    imageAlt: "FineGrain Deluxe corporate diary collection",
  },
  {
    id: "smoothgrain",
    categorySlug: "smoothgrain-diaries",
    title: "SmoothGrain",
    description:
      "Brighten up your day with our contemporary and vibrant finish material, available in a wide range of colours. This cover is padded for comfort and has Smyth sewn sections for strength and durability. The white paper pages are eco-friendly and smooth to write on. A ribbon marker helps you keep track of your notes and appointments. You'll also find general information pages, a forward planner, India and International holidays, a contacts directory, a notes page and full colour map sections.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/diaries/smoothgrain-diaries",
    image: "/images/quality-diaries/sg.webp",
    imageAlt: "SmoothGrain corporate diary collection",
  },
  {
    id: "newhide-premium",
    categorySlug: "newhide-premium-diaries",
    title: "NewHide Premium",
    description:
      "Experience the smooth touch of our vegan leather diaries, crafted with care and conscience. Choose from a rainbow of colours to suit your style and mood. Our diaries are made with white paper, sewn together with sturdy cotton threads. Inside, you'll find everything you need to plan your days and stay organized: general information pages, forward planners, India and international holidays, contacts directory, notes page and full colour map section. Plus, you'll love the thermo changing PU feature that reveals your debossed logo in stunning detail.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/diaries/newhide-premium-diaries",
    image: "/images/quality-diaries/nh-new-template.webp",
    imageAlt: "NewHide Premium vegan leather diary collection",
  },
  {
    id: "saharahide",
    categorySlug: "saharahide-diaries",
    title: "SaharaHide",
    description:
      "Introducing our SaharaHide Premium range, the ultimate choice for luxury. Our vegan leather material has a soft grained texture that mimics the feel of real leather, but without the high price tag or environmental impact. Our quality diaries are made with cream paper, bound with durable cotton threads. Inside, you'll find everything you need to plan your days and stay organized: general information pages, forward planners, India and International holidays, contacts directory, notes page and full colour map section. Our SaharaHide Premium range is the perfect blend of style and sustainability.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/diaries/saharahide-diaries",
    image: "/images/quality-diaries/sh-diaries.webp",
    imageAlt: "SaharaHide Premium vegan leather diary collection",
  },
  {
    id: "mid-year-academic",
    categorySlug: "mid-year-academic-a5-diaries",
    title: "Mid-Year/Academic",
    description:
      "Choose from two different materials for the cover of your academic diary, both designed to last and look great. Our diaries cover the academic year from July 2023 to July 2024, and include useful features such as year planners, maps, rail guides, national holidays and notes pages. Our diaries are made with quality paper and have a ribbon marker to help you find your place. The year dates are foil blocked for a striking effect. You can also order a pocket version with our made to order service. Our A5 diaries are ready to ship in 10 working days.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/diaries/mid-year-academic-a5-diaries",
    image: "/images/quality-diaries/mid-year-academic.webp",
    imageAlt: "Mid-Year Academic A5 diaries collection",
    imageFit: "contain",
  },
  {
    id: "newhide-bicolour-horizon",
    categorySlug: "newhide-bi-colour-horizon-diaries",
    title: "NewHide Bicolour/Horizon",
    description:
      "The NewHide Bicolour and Horizon diary range, the perfect companion for your busy lifestyle. These diaries are made of soft Vegan Leather that comes in various stunning colours to suit your taste. They are also smyth sewn for durability and quality, and filled with cream paper that is smooth and eco-friendly. Our each high quality diary features a padded cover with a matching and contrast cotton stitch, a ribbon marker, and a wealth of information pages to help you plan ahead. You'll also find a contacts directory, a notes page, and a full colour map section to explore the world. Don't miss this opportunity to get your hands on these amazing diaries that will make your life easier and more colourful.",
    ctaLabel: "View Product",
    ctaHref: "/product-category/diaries/newhide-bi-colour-horizon-diaries",
    image: "/images/quality-diaries/newhide-bicolour-horizon.webp",
    imageAlt: "NewHide Bicolour and Horizon vegan leather diaries",
  },
];

export default diaryRangesData;
