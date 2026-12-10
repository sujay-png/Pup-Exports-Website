"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/product/ProductCard";
import {
  X,
  CheckCircle2,
  ArrowRight,
  Send,
  LayoutGrid,
  List,
  SlidersHorizontal,
} from "lucide-react";

export interface DiaryRange {
  id: string;
  slug: string;
  title: string;
  image: string;
  description: string;
  alt: string;
}

const diaryRanges: DiaryRange[] = [
  {
    id: "finegrain",
    slug: "finegrain-padded-diaries",
    title: "FineGrain",
    image: "/images/quality-diaries/fg-diary-range.webp",
    alt: "FineGrain Quality Diaries",
    description:
      "Our FineGrain range is a classic choice for those who want a robust and hard-wearing quality Diary that looks and feels like real leather. The Smyth sewn page sections ensure strength and durability, while the white paper is perfect for corporate use. You can choose from a range of traditional stock colors and sizes or opt for a made-to-order option.",
  },
  {
    id: "finegrain-deluxe",
    slug: "finegrain-deluxe-diaries",
    title: "FineGrain Deluxe",
    image: "/images/quality-diaries/fg5-1.webp",
    alt: "FineGrain Deluxe Quality Diaries",
    description:
      "Experience the elegance and durability of our Classic FineGrain faux leather material, deluxe edition. This cover is crafted with Smyth sewn sections for extra strength and longevity. The cream paper is adorned with gilt page edges and two gilt corners, adding a touch of luxury and sophistication. A gold ribbon marker helps you keep track of your notes and appointments. You’ll also find general information pages, full colour maps of National Rail and London Underground. Choose from a variety of traditional stock colours to suit your style and personality.",
  },
  {
    id: "smoothgrain",
    slug: "smoothgrain-diaries",
    title: "SmoothGrain",
    image: "/images/quality-diaries/sg.webp",
    alt: "SmoothGrain Quality Diaries",
    description:
      "Brighten up your day with our contemporary and vibrant finish material, available in a wide range of colours. This cover is padded for comfort and has Smyth sewn sections for strength and durability. The white paper pages are eco-friendly and smooth to write on. A ribbon marker helps you keep track of your notes and appointments. You’ll also find general information pages, a forward planner, India and International holidays, a contacts directory, a notes page and full colour map sections.",
  },
  {
    id: "newhide-premium",
    slug: "newhide-premium-diaries",
    title: "NewHide Premium",
    image: "/images/quality-diaries/nh-new-template.webp",
    alt: "NewHide Premium Vegan Leather Diaries",
    description:
      "Experience the smooth touch of our vegan leather diaries, crafted with care and conscience. Choose from a rainbow of colours to suit your style and mood. Our diaries are made with white paper, sewn together with sturdy cotton threads. Inside, you’ll find everything you need to plan your days and stay organized: general information pages, forward planners, India and international holidays, contacts directory, notes page and full colour map section. Plus, you’ll love the thermo changing PU feature that reveals your debossed logo in stunning detail.",
  },
  {
    id: "saharahide",
    slug: "saharahide-diaries",
    title: "SaharaHide",
    image: "/images/quality-diaries/sh-diaries.webp",
    alt: "SaharaHide Luxury Quality Diaries",
    description:
      "Introducing our SaharaHide Premium range, the ultimate choice for luxury. Our vegan leather material has a soft grained texture that mimics the feel of real leather, but without the high price tag or environmental impact. Our quality diaries are made with cream paper, bound with durable cotton threads. Inside, you’ll find everything you need to plan your days and stay organized: general information pages, forward planners, India and international holidays, contacts directory, notes page and full colour map section. Our SaharaHide Premium range is the perfect blend of style and sustainability.",
  },
  {
    id: "mid-year-academic",
    slug: "mid-year-academic-a5-diaries",
    title: "Mid-Year/Academic",
    image: "/images/quality-diaries/mid-year-academic.png",
    alt: "Mid-Year Academic A5 Diaries",
    description:
      "Choose from two different materials for the cover of your academic diary, both designed to last and look great. Our diaries cover the academic year from July to June, and include useful features such as year planners, maps, rail guides, national holidays and notes pages. Our diaries are made with quality paper and have a ribbon marker to help you find your place. The year dates are foil blocked for a striking effect. You can also order a pocket version with our made to order service. Our A5 diaries are ready to ship in 10 working days.",
  },
  {
    id: "newhide-bicolour-horizon",
    slug: "newhide-bi-colour-diaries",
    title: "NewHide Bicolour/Horizon",
    image: "/images/quality-diaries/white-back-2.jpg",
    alt: "NewHide Bicolour and Horizon Diary Range",
    description:
      "The NewHide Bicolour and Horizon diary range, the perfect companion for your busy lifestyle. These diaries are made of soft Vegan Leather that comes in various stunning colours to suit your taste. They are also smyth sewn for durability and quality, and filled with cream paper that is smooth and eco-friendly. Our each high quality diary features a padded cover with a matching and contrast cotton stitch, a ribbon marker, and a wealth of information pages to help you plan ahead. You’ll also find a contacts directory, a notes page, and a full colour map section to explore the world. Don’t miss this opportunity to get your hands on these amazing diaries that will make your life easier and more colourful.",
  },
];

interface DiaryCardItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  rating: number;
  reviewsCount: number;
  price: string;
  originalPrice: string;
  tag: string;
}

const diaryCardProducts: DiaryCardItem[] = [
  {
    id: "finegrain-deluxe",
    slug: "finegrain-deluxe-diaries",
    name: "FineGrain Deluxe Diaries",
    category: "Diaries",
    image: "/images/products/finegrain-deluxe/quarto-purple.jpeg",
    rating: 4.9,
    reviewsCount: 142,
    price: "£4.85",
    originalPrice: "£6.20",
    tag: "finegrain",
  },
  {
    id: "finegrain-padded",
    slug: "finegrain-padded-diaries",
    name: "FineGrain Padded Diaries",
    category: "Diaries",
    image: "/images/quality-diaries/fg-diary-range.webp",
    rating: 4.7,
    reviewsCount: 98,
    price: "£4.25",
    originalPrice: "£5.50",
    tag: "finegrain",
  },
  {
    id: "smoothgrain",
    slug: "smoothgrain-diaries",
    name: "SmoothGrain Diaries",
    category: "Diaries",
    image: "/images/quality-diaries/sg.webp",
    rating: 4.5,
    reviewsCount: 84,
    price: "£3.80",
    originalPrice: "£4.90",
    tag: "smoothgrain",
  },
  {
    id: "newhide-premium",
    slug: "newhide-premium-diaries",
    name: "NewHide Premium Diaries",
    category: "Diaries",
    image: "/images/quality-diaries/nh-new-template.webp",
    rating: 4.8,
    reviewsCount: 110,
    price: "£4.60",
    originalPrice: "£5.80",
    tag: "newhide",
  },
  {
    id: "saharahide",
    slug: "saharahide-diaries",
    name: "SaharaHide Diaries",
    category: "Diaries",
    image: "/images/quality-diaries/sh-diaries.webp",
    rating: 4.9,
    reviewsCount: 118,
    price: "£5.20",
    originalPrice: "£6.75",
    tag: "saharahide",
  },
  {
    id: "mid-year-academic",
    slug: "mid-year-academic-a5-diaries",
    name: "Mid-Year / Academic A5 Diaries",
    category: "Diaries",
    image: "/images/quality-diaries/mid-year-academic.png",
    rating: 4.6,
    reviewsCount: 92,
    price: "£3.95",
    originalPrice: "£4.80",
    tag: "academic",
  },
  {
    id: "dorchester-horizon",
    slug: "newhide-bi-colour-diaries",
    name: "Dorchester Horizon A5 Diary",
    category: "Diaries",
    image: "/images/diaries/dorchester-black-red.png",
    rating: 4.8,
    reviewsCount: 105,
    price: "£4.50",
    originalPrice: "£5.95",
    tag: "dorchester",
  },
  {
    id: "dorchester-black-black",
    slug: "newhide-bi-colour-diaries",
    name: "Dorchester NewHide Bicolour",
    category: "Diaries",
    image: "/images/quality-diaries/white-back-2.jpg",
    rating: 4.7,
    reviewsCount: 88,
    price: "£4.50",
    originalPrice: "£5.95",
    tag: "dorchester",
  },
];

const categoryTabs = [
  { id: "all", label: "All Diaries" },
  { id: "finegrain", label: "FineGrain" },
  { id: "smoothgrain", label: "SmoothGrain" },
  { id: "newhide", label: "NewHide Vegan" },
  { id: "saharahide", label: "SaharaHide" },
  { id: "academic", label: "Academic / Mid-Year" },
  { id: "dorchester", label: "Dorchester Bicolour" },
];

const diaryIncludes = [
  { title: "Year Planners", icon: "/images/quality-diaries/calendar.gif" },
  { title: "General information pages", icon: "/images/quality-diaries/info.gif" },
  { title: "Directory and notes section", icon: "/images/quality-diaries/pen.gif" },
  { title: "Ribbon markers", icon: "/images/quality-diaries/books.gif" },
  { title: "High quality paper", icon: "/images/quality-diaries/recycling.gif" },
  { title: "Full colour maps", icon: "/images/quality-diaries/around-the-world.gif" },
];

export default function QualityDiariesView() {
  const [activeTab, setActiveTab] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "detailed">("grid");
  const [activeProduct, setActiveProduct] = useState<DiaryRange | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    quantity: "250",
    message: "",
  });

  const filteredCardProducts = useMemo(() => {
    if (activeTab === "all") return diaryCardProducts;
    return diaryCardProducts.filter((p) => p.tag === activeTab);
  }, [activeTab]);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const closeDialog = () => {
    setActiveProduct(null);
    setFormSubmitted(false);
    setFormState({ name: "", email: "", phone: "", quantity: "250", message: "" });
  };

  return (
    <div className="w-full">
      {/* 1. Page Header / Breadcrumb */}
      <section className="w-full bg-[#CCB499] border-b border-slate-200 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-xs sm:text-sm text-slate-500 mb-2">
            <Link href="/" className="hover:text-navy-900 transition-colors">
              Home
            </Link>{" "}
            / <span className="text-navy-950 font-semibold">Diaries</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-tight">
            Diaries
          </h1>
        </div>
      </section>

      {/* 2. Our Diaries Section */}
      <section className="w-full py-12 sm:py-16 bg-[#FAF6F1] border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-navy-950 tracking-tight mb-6">
            Our Diaries
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            Nothing beats a classic promotional gift that keeps your clients connected to your brand every day of the year. Our high quality diaries are more than just calendars – they are customizable canvases that showcase your unique style and vision. Whether you want to add your logo, slogan, images, or colors, we can help you craft a diary that reflects your identity and values. Let us help you create a memorable gift that your clients will love to use and display year after year.
          </p>
        </div>
      </section>

      {/* 3. Our Diaries Include Section */}
      <section className="w-full py-12 sm:py-16 bg-[#CCB499] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-navy-950 tracking-tight text-center mb-10 sm:mb-14">
            Our Diaries Include
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {diaryIncludes.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 relative mb-4 flex items-center justify-center">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={64}
                    height={64}
                    className="object-contain"
                    unoptimized
                  />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-navy-950">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Product Listing for Each Tab (Exact 4-Card Grid from Reference Image) */}
      <section className="w-full py-12 sm:py-20 bg-[#FAF6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Controls Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-visible-scrollbar pb-2 md:pb-0">
              {categoryTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-navy-950 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0 self-start md:self-auto border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white text-navy-950 shadow-xs"
                    : "text-slate-500 hover:text-navy-950"
                }`}
                title="Product Cards Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Cards
              </button>
              <button
                type="button"
                onClick={() => setViewMode("detailed")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === "detailed"
                    ? "bg-white text-navy-950 shadow-xs"
                    : "text-slate-500 hover:text-navy-950"
                }`}
                title="Detailed Specifications View"
              >
                <List className="w-3.5 h-3.5" />
                Detailed
              </button>
            </div>
          </div>

          {/* VIEW 1: Modern 4-Card Grid (Matching Reference Image) */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredCardProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  slug={prod.slug}
                  name={prod.name}
                  category={prod.category}
                  image={prod.image}
                />
              ))}
            </div>
          )}

          {/* VIEW 2: Detailed Overview Layout */}
          {viewMode === "detailed" && (
            <div className="space-y-16 sm:space-y-24">
              {diaryRanges.map((diary) => (
                <div
                  key={diary.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-center pb-12 sm:pb-16 border-b border-slate-100 last:border-b-0"
                >
                  {/* Product Image Column */}
                  <div className="md:col-span-6">
                    <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shadow-sm group">
                      <Image
                        src={diary.image}
                        alt={diary.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Product Content Column */}
                  <div className="md:col-span-6 flex flex-col justify-center">
                    <h3 className="text-2xl sm:text-3xl font-black text-navy-950 tracking-tight mb-4">
                      {diary.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-8">
                      {diary.description}
                    </p>
                    <div className="flex items-center gap-3">
                      <Button
                        asChild
                        className="rounded-full px-7 h-11 text-sm font-bold bg-[#191e38] text-white hover:bg-[#112240] shadow-sm hover:shadow transition-all cursor-pointer"
                      >
                        <Link href={`/product/${diary.slug}`}>
                          View Product
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setActiveProduct(diary)}
                        className="rounded-full px-5 h-11 text-sm font-semibold border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Quick Enquiry
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Product Enquiry Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeDialog}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeDialog}
              className="absolute top-5 right-5 text-slate-400 hover:text-navy-950 transition-colors p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {formSubmitted ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-navy-950 mb-2">
                  Enquiry Received
                </h4>
                <p className="text-sm text-slate-600 mb-6">
                  Thank you for your interest in the{" "}
                  <strong>{activeProduct.title}</strong> diary range. Our corporate team will contact you with product options and trade pricing shortly.
                </p>
                <Button
                  onClick={closeDialog}
                  className="rounded-full px-6 bg-navy-950 text-white hover:bg-navy-900"
                >
                  Close Window
                </Button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                    <Image
                      src={activeProduct.image}
                      alt={activeProduct.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                      Enquire About
                    </span>
                    <h4 className="text-xl font-black text-navy-950">
                      {activeProduct.title}
                    </h4>
                  </div>
                </div>

                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-navy-950 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="e.g. John Smith"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-950/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-950 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="john@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-950/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-navy-950 uppercase tracking-wider mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        placeholder="+44..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-950/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-navy-950 uppercase tracking-wider mb-1.5">
                        Estimated Qty
                      </label>
                      <select
                        value={formState.quantity}
                        onChange={(e) =>
                          setFormState({ ...formState, quantity: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-950/20"
                      >
                        <option value="100">100 - 250</option>
                        <option value="250">250 - 500</option>
                        <option value="500">500 - 1000</option>
                        <option value="1000">1000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-950 uppercase tracking-wider mb-1.5">
                      Message / Requirements
                    </label>
                    <textarea
                      rows={3}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder="Any specific size, foil blocking, debossing or deadline details..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-950/20"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      className="w-full rounded-full py-2.5 bg-navy-950 text-white hover:bg-navy-900 font-bold text-sm cursor-pointer"
                    >
                      Submit Product Enquiry
                      <Send className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
