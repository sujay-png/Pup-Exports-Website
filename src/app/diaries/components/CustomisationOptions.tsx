import React from "react";
import Image from "next/image";
import {
  Stamp,
  Sparkles,
  FileText,
  Bookmark,
  Shield,
  Palette,
  CheckCircle2,
} from "lucide-react";

const options = [
  {
    title: "Precision Blind Embossing",
    description:
      "Deep, heat-reactive debossed impressions that create a tactile, shadow-rich rendering of your brand crest or corporate logo on executive leatherette covers.",
    icon: Stamp,
    tags: ["Tactile Elegance", "Understated Prestige", "Permanent"],
  },
  {
    title: "Metallic Foil Stamping",
    description:
      "Available in radiant Mirror Gold, Silver, Rose Gold, Gloss Black, and Holographic foils. Precision applied to covers, spines, and year dates.",
    icon: Sparkles,
    tags: ["Gold & Silver", "High Contrast", "Year Dates & Crests"],
  },
  {
    title: "Full Colour CMYK Encapsulation",
    description:
      "Complete photographic edge-to-edge custom printed covers, protected with scratch-resistant matt or high-gloss protective films (Coverlux Series).",
    icon: Palette,
    tags: ["Edge-to-Edge", "100% Bespoke Artwork", "Pantone Match"],
  },
  {
    title: "Custom Tipped Advertising Inserts",
    description:
      "Integrate 1, 2, 4, 8, or 16 full-colour pages at the front of each diary showcasing corporate history, product portfolios, executive directories, or branch contacts.",
    icon: FileText,
    tags: ["Company Profiles", "Product Showcases", "Full Colour Gloss"],
  },
  {
    title: "Gilt & Silver Page Edging",
    description:
      "Transform standard paper blocks into regal heirloom desk pieces with shimmering metallic foil applied to the outer three edges of the bookblock.",
    icon: Bookmark,
    tags: ["Mirror Gilt Gold", "Bright Chrome Silver", "Dust Protection"],
  },
  {
    title: "Metal Corner Protectors & Ribbons",
    description:
      "Custom branded woven ribbons matching corporate Pantone shades, paired with reinforced gold or silver polished metal corner guards.",
    icon: Shield,
    tags: ["Corner Guards", "Pantone Ribbons", "Durability Plus"],
  },
];

export default function CustomisationOptions() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50/70 border-t border-navy-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-100/70 border border-navy-200 text-navy-900 text-xs sm:text-sm font-bold shadow-2xs mb-4">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>BESPOKE MANUFACTURING FINISHES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-navy-950 tracking-tight">
            Comprehensive Diary Customisation Options
          </h2>
          <p className="mt-4 text-base sm:text-lg text-navy-700 leading-relaxed font-medium">
            We don&apos;t just print logos on pre-made covers. At PUP Exports, we build your diaries from sheet to finished bound volume, offering complete freedom over materials, branding, inserts, and hardware.
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {options.map((opt, idx) => {
            const Icon = opt.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl border border-navy-100 bg-white p-7 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-navy-50 border border-navy-100 flex items-center justify-center text-navy-900 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-black text-navy-950 mb-3">
                    {opt.title}
                  </h3>
                  <p className="text-sm text-navy-700 leading-relaxed font-medium mb-6">
                    {opt.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-navy-50">
                  {opt.tags.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-full bg-navy-50/80 border border-navy-100 text-navy-900 text-[11px] font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trade Notice Banner */}
        <div className="mt-12 rounded-3xl border-2 border-navy-900 bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-black text-navy-950">
                Need Pre-Production Proofing or Physical Material Samples?
              </h4>
              <p className="text-xs sm:text-sm text-navy-700 font-medium">
                We supply digital 3D visual proofs, material swatch books, and pre-production samples for trade approval before bulk manufacturing runs.
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <a
              href="#enquiry-form"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-navy-900 text-white hover:bg-navy-800 transition-colors cursor-pointer shadow-sm"
            >
              Request Swatch Kit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
