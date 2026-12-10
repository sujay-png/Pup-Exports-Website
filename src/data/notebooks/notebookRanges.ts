export interface NotebookRangeItem {
  id: string;
  categorySlug: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export const notebookRangesData: NotebookRangeItem[] = [
  {
    id: "finegrain-notebook",
    categorySlug: "finegrain-notebooks",
    eyebrow: "01 · Leather-Effect Range",
    title: "FineGrain",
    description:
      "Our established and cost effective FineGrain Notebook range is bound in a hard-wearing leather effect material. Smyth sewn sections for strength and durability. White feint ruled pages features include ribbon marker, elastic strap, pen loop and gusset pocket. Suitable foil blocking, colour transfer print and decals.",
    highlights: [
      "Smyth Sewn Binding",
      "White Feint Ruled Pages",
      "Ribbon Marker & Elastic Strap",
      "Pen Loop & Gusset Pocket",
    ],
    ctaLabel: "View Products",
    ctaHref: "/product-category/notebook/finegrain-notebooks",
    image: "/images/notebooks/finegrain-notebook.webp",
    imageAlt: "FineGrain Notebook open pages and cover",
  },
  {
    id: "smoothgrain-notebook",
    categorySlug: "smoothgrain-notebooks",
    eyebrow: "02 · Contemporary Matt Range",
    title: "SmoothGrain",
    description:
      "This product is a contemporary and vibrant matt finish material that comes in a wide range of colors. It has Smyth sewn sections for strength and durability printed on white paper. The cover is padded, and it comes with a ribbon marker and matching pen loop with elastic page marker. It is available from 5 working days or with tipped in full-color CMYK pages added in 12 working days; all from artwork approval.",
    highlights: [
      "Smyth Sewn & White Paper",
      "Padded Matt Cover",
      "Ribbon Marker & Pen Loop",
      "5-Day Dispatch Available",
    ],
    ctaLabel: "View Products",
    ctaHref: "/product-category/notebook/smoothgrain-notebooks",
    image: "/images/notebooks/smoothgrain-notebook.webp",
    imageAlt: "SmoothGrain Notebook collection on wooden desk",
  },
  {
    id: "newhide-notebook",
    categorySlug: "newhide-notebooks",
    eyebrow: "03 · Soft-Feel Vegan Leather",
    title: "NewHide",
    description:
      "This is our top-selling soft feel Vegan Leather Notebook range that comes in a wide range of colors. It has Smyth sewn sections for strength and durability printed on white lined paper. The cover is a self-color cotton-stitched flexible cover with a ribbon marker, elastic strap, and pen loop. It also features color thermo-changing PU for high definition detail of your debossed logo. Optional back gusset pocket available on request.",
    highlights: [
      "Soft-Feel Vegan Leather",
      "Thermo-Changing PU",
      "Cotton-Stitched Flexible Cover",
      "Optional Gusset Pocket",
    ],
    ctaLabel: "View Products",
    ctaHref: "/product-category/notebook/newhide-notebooks",
    image: "/images/notebooks/newhide-notebook.webp",
    imageAlt: "NewHide Vegan Leather Notebooks in blue, yellow, and red",
  },
  {
    id: "saharahide-notebook",
    categorySlug: "saharahide-notebooks",
    eyebrow: "04 · Soft-Grained Luxury Range",
    title: "SaharaHide",
    description:
      "A stunning retail quality soft grained Vegan Leather material that has the look and feel of real leather luxury at a cost-effective price. It has Smyth sewn sections for strength and durability printed on cream paper. The cover is a self-color cotton perimeter-stitched flexible cover with a ribbon marker, elastic strap, and pen loop. It also features a gusset pocket inside the back cover.",
    highlights: [
      "Soft-Grained Vegan Leather",
      "Smyth Sewn & Cream Paper",
      "Cotton Perimeter-Stitched",
      "Inside Back Gusset Pocket",
    ],
    ctaLabel: "View Products",
    ctaHref: "/product-category/notebook/saharahide-notebooks",
    image: "/images/notebooks/saharahide-notebook.webp",
    imageAlt: "SaharaHide Vegan Leather Notebooks on vintage map",
  },
];

export default notebookRangesData;

