export interface DiaryProduct {
  id: string;
  title: string;
  series: "coverlux" | "finegrain" | "dorchester" | "newhide" | "saharahide" | "academic";
  seriesLabel: string;
  image: string;
  badge?: string;
  sizes: string[];
  layouts: string[];
  paper: string;
  description: string;
  colors: { name: string; hex: string }[];
  features: string[];
}

export const diarySeriesList = [
  { id: "all", label: "All Collections" },
  { id: "coverlux", label: "Coverlux Full Colour" },
  { id: "finegrain", label: "FineGrain Classic" },
  { id: "dorchester", label: "Dorchester Horizon" },
  { id: "newhide", label: "NewHide Contemporary" },
  { id: "saharahide", label: "SaharaHide Pebble" },
  { id: "academic", label: "Academic / Mid-Year" },
];

export const diaryProducts: DiaryProduct[] = [
  {
    id: "coverlux-full-colour",
    title: "Coverlux Full Colour Desk Diaries",
    series: "coverlux",
    seriesLabel: "Coverlux CMYK",
    image: "/images/diaries/coverlux-a4.jpeg",
    badge: "100% Bespoke Artwork",
    sizes: ["A4 Desk (297x210mm)", "A5 Executive (210x148mm)"],
    layouts: ["Week to View (WTV)", "Day Per Page (DPP)"],
    paper: "Crisp White or Luxurious Cream Archival Paper",
    description:
      "The ultimate bespoke corporate diary. Full-colour CMYK high-resolution printed covers, bound over robust boards and encapsulated with gloss or matt protective anti-scratch lamination.",
    colors: [
      { name: "Full Colour CMYK Artwork", hex: "#0a192f" },
      { name: "Custom Pantone Matching", hex: "#d97706" },
    ],
    features: [
      "Edge-to-edge high definition CMYK print",
      "Matt or gloss protective encapsulation",
      "Full colour 12pp or 24pp World & UK maps",
      "Ribbon marker matching brand palette",
      "White or cream high-opacity writing paper",
    ],
  },
  {
    id: "coverlux-cmyk-custom",
    title: "Coverlux CMYK Custom Brand Edition",
    series: "coverlux",
    seriesLabel: "Coverlux CMYK",
    image: "/images/diaries/coverlux-cmyk.jpeg",
    badge: "Multi-Location / Corporate",
    sizes: ["A4 Desk", "A5 Compact Desk"],
    layouts: ["Week to View (WTV)"],
    paper: "80gsm High-Opacity White Writing Paper",
    description:
      "Specially designed for international enterprises requiring tailored front and back promotional graphics, photographic spreads, and custom brand guidelines printed onto the cover.",
    colors: [
      { name: "Full Custom Graphics", hex: "#1e3a8a" },
      { name: "Spot UV Accents", hex: "#64748b" },
    ],
    features: [
      "Complete bespoke cover artwork flexibility",
      "London Underground & National Rail network maps",
      "Year date integrated directly into print design",
      "Padded front board for luxury tactile feel",
    ],
  },
  {
    id: "finegrain-padded-desk",
    title: "FineGrain Padded Desk Diary",
    series: "finegrain",
    seriesLabel: "FineGrain Classic",
    image: "/images/diaries/finegrain-a4-red.jpeg",
    badge: "UK B2B Best Seller",
    sizes: ["A4 Desk (297x210mm)", "Quarto (260x210mm)", "A5 (210x148mm)"],
    layouts: ["Day Per Page (DPP)", "Week to View (WTV)"],
    paper: "Smooth White Paper with Smyth Sewn Durability",
    description:
      "Our flagship FineGrain range delivers the rich look and grain of genuine leather at cost-effective trade pricing. Featuring front padded covers, foil blocked year date, and Smyth sewn section binding.",
    colors: [
      { name: "Corporate Red", hex: "#991b1b" },
      { name: "Navy Blue", hex: "#1e3a8a" },
      { name: "Executive Black", hex: "#111827" },
      { name: "Forest Green", hex: "#14532d" },
      { name: "Royal Blue", hex: "#2563eb" },
      { name: "Burgundy Wine", hex: "#701a75" },
    ],
    features: [
      "Classic fine grain leatherette texture",
      "Luxurious front padded cover construction",
      "Gold or Silver foil blocked year date",
      "12pp colour maps of UK and Europe",
      "Smyth sewn book sections for flat opening",
    ],
  },
  {
    id: "finegrain-deluxe-quarto",
    title: "FineGrain Deluxe Quarto Diary",
    series: "finegrain",
    seriesLabel: "FineGrain Classic",
    image: "/images/diaries/finegrain-deluxe-purple.jpeg",
    badge: "Executive Format",
    sizes: ["Quarto (260x210mm)"],
    layouts: ["Week to View (WTV)", "Day Per Page (DPP)"],
    paper: "Premium Cream or White Stock",
    description:
      "The prestigious Quarto proportions provide expansive desk workspace without the bulk of A4. Available with gilt or silver foil corner reinforcements.",
    colors: [
      { name: "Regal Purple", hex: "#581c87" },
      { name: "Midnight Black", hex: "#0f172a" },
      { name: "Deep Navy", hex: "#1e3a5f" },
      { name: "Burgundy", hex: "#831843" },
    ],
    features: [
      "Expansive Quarto desktop dimensions",
      "Matching or contrasting silk ribbon bookmark",
      "Optional gilt or silver page edge foil",
      "Blind embossed or foil stamped corporate logo",
    ],
  },
  {
    id: "finegrain-pocket-diary",
    title: "FineGrain Compact Pocket Diary",
    series: "finegrain",
    seriesLabel: "FineGrain Classic",
    image: "/images/diaries/finegrain-pocket-blue.jpeg",
    badge: "Portable Daily Companion",
    sizes: ["Pocket (105x148mm)"],
    layouts: ["Week to View (WTV)"],
    paper: "Fine White Paper",
    description:
      "Pocket-sized everyday executive organizer. Fits effortlessly into jackets and briefcases, keeping company branding close at hand all year round.",
    colors: [
      { name: "Royal Blue", hex: "#1d4ed8" },
      { name: "Classic Black", hex: "#18181b" },
      { name: "Ruby Red", hex: "#b91c1c" },
      { name: "Emerald Green", hex: "#15803d" },
    ],
    features: [
      "Ultra-compact pocket design for mobile professionals",
      "Foil blocked year date on cover",
      "Personal directory & forward year planner",
      "Cost-effective volume promotional item",
    ],
  },
  {
    id: "dorchester-horizon-black-red",
    title: "Dorchester Horizon A5 Diary (Black / Red)",
    series: "dorchester",
    seriesLabel: "Dorchester Horizon",
    image: "/images/diaries/dorchester-black-red.png",
    badge: "Two-Tone Duo",
    sizes: ["A5 Desk (210x148mm)", "Pocket (105x148mm)"],
    layouts: ["Day Per Page (DPP)", "Week to View (WTV)"],
    paper: "Crisp White Archival Paper",
    description:
      "Striking two-tone design pairing executive black matte grain with a vibrant red accent stripe and coordinated contrast perimeter stitching.",
    colors: [
      { name: "Black / Red Accent", hex: "#dc2626" },
      { name: "Black Body", hex: "#18181b" },
    ],
    features: [
      "Two-colour duo-tone padded cover",
      "Coordinated precision edge stitching",
      "Silver foil year date stamp",
      "Full colour maps & London underground insert",
    ],
  },
  {
    id: "dorchester-horizon-black-yellow",
    title: "Dorchester Horizon A5 Diary (Black / Yellow)",
    series: "dorchester",
    seriesLabel: "Dorchester Horizon",
    image: "/images/diaries/dorchester-black-yellow.png",
    badge: "Two-Tone Duo",
    sizes: ["A5 Desk (210x148mm)", "Pocket (105x148mm)"],
    layouts: ["Day Per Page (DPP)", "Week to View (WTV)"],
    paper: "Crisp White Archival Paper",
    description:
      "High-contrast black leatherette exterior enhanced by a rich golden-yellow accent stripe, giving your brand an energetic modern presence.",
    colors: [
      { name: "Black / Yellow Accent", hex: "#eab308" },
      { name: "Black Body", hex: "#18181b" },
    ],
    features: [
      "Energetic corporate contrast palette",
      "Padded cover with soft tactile touch",
      "Reinforced Smyth sewn bookblock",
      "High-opacity bleed-resistant paper",
    ],
  },
  {
    id: "dorchester-horizon-black-grey",
    title: "Dorchester Horizon A5 Diary (Black / Slate Grey)",
    series: "dorchester",
    seriesLabel: "Dorchester Horizon",
    image: "/images/diaries/dorchester-black-grey.png",
    badge: "Subtle Monotone",
    sizes: ["A5 Desk (210x148mm)", "Pocket (105x148mm)"],
    layouts: ["Day Per Page (DPP)", "Week to View (WTV)"],
    paper: "Crisp White Archival Paper",
    description:
      "A sophisticated, understated monotone combination of pitch black and charcoal slate grey. Ideal for legal, financial, and executive corporate gifting.",
    colors: [
      { name: "Black / Charcoal Grey", hex: "#475569" },
      { name: "Black Body", hex: "#0f172a" },
    ],
    features: [
      "Subtle two-tone executive refinement",
      "Silver foil year date branding",
      "Contrasting thread perimeter stitching",
      "Integrated silk ribbon bookmark",
    ],
  },
  {
    id: "dorchester-horizon-black-royal",
    title: "Dorchester Horizon A5 Diary (Black / Royal Blue)",
    series: "dorchester",
    seriesLabel: "Dorchester Horizon",
    image: "/images/diaries/dorchester-black-royal.png",
    badge: "Corporate Favourite",
    sizes: ["A5 Desk (210x148mm)", "Pocket (105x148mm)"],
    layouts: ["Day Per Page (DPP)", "Week to View (WTV)"],
    paper: "Crisp White Archival Paper",
    description:
      "Classic deep black and vibrant royal blue combination. Fits seamless corporate brand identity standards for technology, logistics, and professional services.",
    colors: [
      { name: "Black / Royal Blue", hex: "#2563eb" },
      { name: "Black Body", hex: "#111827" },
    ],
    features: [
      "Vibrant brand matching blue panel",
      "Available in both Desk A5 and Pocket sizes",
      "12pp European & UK colour maps",
      "Blind embossing and foil stamping options",
    ],
  },
  {
    id: "dorchester-horizon-green-green",
    title: "Dorchester Horizon A5 Diary (Green / Green)",
    series: "dorchester",
    seriesLabel: "Dorchester Horizon",
    image: "/images/diaries/dorchester-green-green.png",
    badge: "Tone-on-Tone",
    sizes: ["A5 Desk (210x148mm)"],
    layouts: ["Day Per Page (DPP)"],
    paper: "Crisp White Archival Paper",
    description:
      "Monochromatic forest green pairing textured green grain with a matching dark green vertical accent. Highly favoured for eco-conscious and environmental brands.",
    colors: [
      { name: "British Racing Green", hex: "#14532d" },
      { name: "Emerald Accent", hex: "#166534" },
    ],
    features: [
      "Elegant tone-on-tone green finishing",
      "Silver foil year stamp on front",
      "Full year calendar reference spreads",
      "High durability vegan-friendly leatherette",
    ],
  },
  {
    id: "dorchester-horizon-black-black",
    title: "Dorchester Horizon A5 Diary (Black / Black)",
    series: "dorchester",
    seriesLabel: "Dorchester Horizon",
    image: "/images/diaries/dorchester-black-black.png",
    badge: "Stealth Luxury",
    sizes: ["A5 Desk (210x148mm)", "Pocket (105x148mm)"],
    layouts: ["Day Per Page (DPP)", "Week to View (WTV)"],
    paper: "Crisp White Archival Paper",
    description:
      "All-black executive finish with subtle tonal texture variation and black perimeter stitching. Ideal for sleek, high-end corporate identities.",
    colors: [
      { name: "Matte Black", hex: "#18181b" },
      { name: "Gloss Texture Black", hex: "#09090b" },
    ],
    features: [
      "Monochrome stealth black styling",
      "Stitched vertical accent line",
      "Silver or blind stamped branding",
      "Includes UK & London Rail network maps",
    ],
  },
  {
    id: "newhide-premium-quarto",
    title: "NewHide Premium Desk Diary",
    series: "newhide",
    seriesLabel: "NewHide Contemporary",
    image: "/images/diaries/newhide-quarto.jpeg",
    badge: "Soft-Touch Matte",
    sizes: ["Quarto (260x210mm)", "A5 Desk (210x148mm)"],
    layouts: ["Week to View (WTV)", "Day Per Page (DPP)"],
    paper: "80gsm High-Opacity Cream Paper",
    description:
      "NewHide delivers an exceptionally soft-touch, velvety matte grain with deep thermal responsive qualities that make blind debossing crisp and detailed.",
    colors: [
      { name: "Slate Blue", hex: "#1e3a8a" },
      { name: "Graphite Black", hex: "#1e293b" },
      { name: "Cognac Brown", hex: "#78350f" },
    ],
    features: [
      "Thermal reactive soft-touch cover",
      "Incredible blind embossing depth and detail",
      "Cream luxury writing pages with gilt edges option",
      "24pp World & UK maps in full colour",
    ],
  },
  {
    id: "newhide-bicolour-horizon",
    title: "NewHide Bi-Colour Horizon A5 Diary",
    series: "newhide",
    seriesLabel: "NewHide Contemporary",
    image: "/images/diaries/bicolour-blue.jpeg",
    badge: "Dual-Tone Soft Touch",
    sizes: ["A5 Desk (210x148mm)"],
    layouts: ["Week to View (WTV)"],
    paper: "Archival Cream Paper",
    description:
      "Combines dual tones of premium NewHide vegan leather with double-stitched perimeter seams and coordinated ribbon markers.",
    colors: [
      { name: "Navy & Sky Blue", hex: "#0369a1" },
      { name: "Black & Stone Grey", hex: "#334155" },
    ],
    features: [
      "Dual tone horizontal / vertical panel layouts",
      "Contrasting decorative stitch lines",
      "Gold foil year date or custom client stamp",
      "High grade sewn bookblock",
    ],
  },
  {
    id: "saharahide-pebble-quarto",
    title: "SaharaHide Pebble Grain Diary",
    series: "saharahide",
    seriesLabel: "SaharaHide Pebble",
    image: "/images/diaries/saharahide-burgundy.webp",
    badge: "Rugged Elegance",
    sizes: ["Quarto (260x210mm)", "A5 (210x148mm)", "Pocket (105x148mm)"],
    layouts: ["Week to View (WTV)", "Day Per Page (DPP)"],
    paper: "80gsm Cream or White Stock",
    description:
      "Deeply grained pebble leatherette finish designed to withstand rigorous daily travel and desktop usage while retaining an opulent appearance.",
    colors: [
      { name: "Deep Burgundy", hex: "#831843" },
      { name: "Ebony Black", hex: "#18181b" },
      { name: "Classic Navy", hex: "#1e3a5f" },
      { name: "Rich Tan", hex: "#92400e" },
    ],
    features: [
      "Heavy pebble-grain scratch resistant cover",
      "Gold foil stamped year date",
      "Luxurious padded front board",
      "Complete world and regional map insert section",
    ],
  },
  {
    id: "academic-midyear-a5",
    title: "Mid-Year / Academic A5 Desk Diary",
    series: "academic",
    seriesLabel: "Academic & Mid-Year",
    image: "/images/diaries/academic-black.jpeg",
    badge: "July to June Cycle",
    sizes: ["A5 Desk (210x148mm)"],
    layouts: ["Week to View (WTV)"],
    paper: "70gsm White Paper with Smyth Sewn Sections",
    description:
      "Tailored for educational institutions, universities, schools, teachers, and student unions. Spans the complete academic calendar from July to June with dedicated term-planning spreads.",
    colors: [
      { name: "Academic Black", hex: "#18181b" },
      { name: "University Navy", hex: "#1e3a8a" },
      { name: "Bright Red", hex: "#dc2626" },
      { name: "Forest Green", hex: "#166534" },
    ],
    features: [
      "Academic year cycle (July through June)",
      "Term planning & timetable spreads",
      "Silver foil blocked academic year date",
      "Padded covers with soft feel in FineGrain or SmoothGrain",
      "Ribbon marker matching cover shade",
    ],
  },
];
