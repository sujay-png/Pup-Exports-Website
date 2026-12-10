"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, Book, Gift, ArrowRight, CheckCircle2 } from "lucide-react";

interface CategoryTab {
  id: string;
  name: string;
  icon: React.ElementType;
  tagline: string;
  description: string;
  link: string;
  features: string[];
  items: {
    title: string;
    description: string;
    image: string;
    badge: string;
  }[];
}

const CATEGORIES: CategoryTab[] = [
  {
    id: "diaries",
    name: "Corporate Diaries",
    icon: BookOpen,
    tagline: "Executive Daily Planners & Portfolios",
    description:
      "Crafted from premium vegan leather, thermo-reactive PU, and authentic genuine leather with gold and silver debossed branding.",
    link: "/diaries",
    features: [
      "Bespoke thermal debossing & foil stamping",
      "Smyth sewn binding with coordinated ribbon markers",
      "FSC certified ivory bleed-proof paper",
    ],
    items: [
      {
        title: "Dorchester Executive Diary",
        description: "Classic two-tone stitched vegan leather with year stamping",
        image: "/images/diaries/dorchester-black-black.png",
        badge: "Bestseller",
      },
      {
        title: "FineGrain Deluxe A4/A5",
        description: "Velvety textured cover with padded perimeter stitching",
        image: "/images/diaries/finegrain-a4-red.jpeg",
        badge: "Executive",
      },
      {
        title: "NewHide Quarto Planner",
        description: "Modern soft-touch finish with custom world map sections",
        image: "/images/diaries/newhide-quarto.jpeg",
        badge: "Contemporary",
      },
    ],
  },
  {
    id: "notebooks",
    name: "Custom Notebooks",
    icon: Book,
    tagline: "Bespoke Hardcover & Softcover Journals",
    description:
      "Engineered for daily corporate note-taking, boardroom conferences, and branded company giveaways with custom page inserts.",
    link: "/notebooks",
    features: [
      "Ruled, dot grid, or plain archival paper",
      "Elastic band closures and expandable inner pockets",
      "Full custom company profile insert pages",
    ],
    items: [
      {
        title: "NewHide Hardcover Notebook",
        description: "Matte vegan leather cover with rounded corners",
        image: "/images/notebooks/newhide-notebook.webp",
        badge: "Eco-Friendly",
      },
      {
        title: "FineGrain Flexi Journal",
        description: "Lightweight flexible cover for mobile professionals",
        image: "/images/notebooks/finegrain-notebook.webp",
        badge: "Compact",
      },
      {
        title: "SaharaHide Texture Notebook",
        description: "Distinct grain finish engineered for deep blind debossing",
        image: "/images/notebooks/saharahide-notebook.webp",
        badge: "Premium",
      },
    ],
  },
  {
    id: "gifting",
    name: "B2B Gift Hampers",
    icon: Gift,
    tagline: "Curated Executive Gift Sets & Hampers",
    description:
      "Complete bespoke gift boxes combining matched diary, signature metallic pen, card holder, and custom-branded packaging.",
    link: "/diaries",
    features: [
      "Custom laser cut foam inserts and luxury gift boxes",
      "Color-coordinated executive stationery accessories",
      "Direct drop-shipping for nationwide client corporate events",
    ],
    items: [
      {
        title: "Executive Gift Suite",
        description: "FineGrain diary, brass pen & engraved metal key fob",
        image: "/images/diaries/finegrain-deluxe-purple.jpeg",
        badge: "Luxury Box",
      },
      {
        title: "Bicolour Presentation Set",
        description: "Dual-tone organizer journal and sleek card case",
        image: "/images/diaries/bicolour-blue.jpeg",
        badge: "Conference",
      },
      {
        title: "Academic Honor Hamper",
        description: "Hardbound planner with corporate laser debossed logo",
        image: "/images/diaries/academic-black.jpeg",
        badge: "Institutional",
      },
    ],
  },
];

export function ProductTabsSection() {
  const [activeTab, setActiveTab] = useState<string>("diaries");
  const activeCategory = CATEGORIES.find((cat) => cat.id === activeTab) || CATEGORIES[0];

  return (
    <section className="relative w-full bg-slate-50/60 py-20 lg:py-28 border-t border-navy-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-blue-800 mb-3">
            Product Showcase
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-navy-950 tracking-tight leading-tight">
            Designed for Prestige, Built for Performance
          </h2>
          <p className="mt-4 text-base sm:text-lg text-navy-700/80 leading-relaxed font-normal text-pretty">
            Explore our hallmark manufacturing categories, combining traditional bookbinding techniques with state-of-the-art corporate personalization.
          </p>
        </div>

        {/* Tab Navigation Pill Group */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-navy-100 shadow-sm">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-navy-900 text-white shadow-sm"
                      : "text-navy-700 hover:text-navy-950 hover:bg-slate-50"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-amber-400" : "text-navy-500"}`} />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="space-y-10">
          {/* Category Highlight Header */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-navy-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                {activeCategory.tagline}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy-950 mt-1">
                {activeCategory.name}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-navy-700 leading-relaxed">
                {activeCategory.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-navy-800">
                {activeCategory.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href={activeCategory.link}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-semibold transition-colors duration-150 shrink-0"
            >
              <span>View All {activeCategory.name}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {activeCategory.items.map((item, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden border border-navy-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-4/3 bg-slate-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-navy-950/80 backdrop-blur-sm text-white text-[11px] font-bold uppercase tracking-wider">
                    {item.badge}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h4 className="text-base font-bold text-navy-950 group-hover:text-blue-800 transition-colors">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-navy-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <Link
                    href={activeCategory.link}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 hover:text-blue-900 group-hover:translate-x-1 transition-all"
                  >
                    <span>Request Spec Sheet</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductTabsSection;
