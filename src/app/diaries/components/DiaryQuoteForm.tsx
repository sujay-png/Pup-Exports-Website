"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle2, Sparkles, HelpCircle } from "lucide-react";

interface DiaryQuoteFormProps {
  initialProduct?: string;
}

export default function DiaryQuoteForm({ initialProduct }: DiaryQuoteFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    diaryType: initialProduct || "Coverlux Full Colour Desk Diaries",
    format: "A5 Desk (210x148mm)",
    layout: "Week to View (WTV)",
    quantity: "250 - 499 units",
    finishes: ["Blind Embossed Logo", "Foil Stamped Year Date"],
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const availableFinishes = [
    "Blind Embossed Logo",
    "Gold Foil Stamping",
    "Silver Foil Stamping",
    "Full Colour Encapsulated Cover",
    "Custom Tipped Advertising Insert",
    "Gilt / Silver Page Edges",
    "Metal Corner Protectors",
    "Custom Silk Ribbon Marker",
  ];

  const handleFinishToggle = (finish: string) => {
    setFormData((prev) => {
      const exists = prev.finishes.includes(finish);
      return {
        ...prev,
        finishes: exists
          ? prev.finishes.filter((f) => f !== finish)
          : [...prev.finishes, finish],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
  };

  return (
    <section id="enquiry-form" className="py-16 sm:py-24 bg-navy-50/50 border-t border-navy-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border-2 border-navy-900 p-8 sm:p-12 shadow-xl">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-navy-950 mb-3">
                Bespoke Quote Request Received!
              </h3>
              <p className="text-base text-navy-700 max-w-lg mx-auto font-medium mb-6">
                Thank you for your enquiry regarding <strong>{formData.diaryType}</strong>. Our corporate account team will review your quantities and specifications and send a formal trade quote and digital visual mockup within 1 business day.
              </p>
              <Button
                onClick={() => setSubmitted(false)}
                variant="outline"
                className="rounded-full px-8 font-bold border-navy-900 text-navy-900"
              >
                Submit Another Specification
              </Button>
            </div>
          ) : (
            <div>
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-50 border border-navy-100 text-navy-900 text-xs font-bold mb-3">
                  <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>DIRECT TRADE PRICING</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-navy-950 tracking-tight">
                  Request a Bespoke Diary Quotation
                </h3>
                <p className="mt-2 text-sm sm:text-base text-navy-600 font-medium">
                  Tell us your preferred collection, volume, and branding requirements. We cater to corporate orders from 100 units to 50,000+ volume contracts.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Product & Format Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                      Diary Collection / Style
                    </label>
                    <select
                      value={formData.diaryType}
                      onChange={(e) => setFormData({ ...formData, diaryType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-navy-200 text-xs sm:text-sm font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    >
                      <option>Coverlux Full Colour Desk Diaries</option>
                      <option>Coverlux CMYK Custom Brand Edition</option>
                      <option>FineGrain Padded Desk Diary</option>
                      <option>FineGrain Deluxe Quarto Diary</option>
                      <option>FineGrain Compact Pocket Diary</option>
                      <option>Dorchester Horizon Two-Tone A5 Diary</option>
                      <option>NewHide Premium Desk Diary</option>
                      <option>NewHide Bi-Colour Horizon A5 Diary</option>
                      <option>SaharaHide Pebble Grain Diary</option>
                      <option>Mid-Year / Academic A5 Desk Diary</option>
                      <option>Completely Custom Bespoke Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                      Bookblock Size Format
                    </label>
                    <select
                      value={formData.format}
                      onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-navy-200 text-xs sm:text-sm font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    >
                      <option>A5 Desk (210x148mm) - Most Popular</option>
                      <option>A4 Large Desk (297x210mm)</option>
                      <option>Quarto Executive (260x210mm)</option>
                      <option>Pocket Compact (105x148mm)</option>
                      <option>Academic A5 (July to June)</option>
                    </select>
                  </div>
                </div>

                {/* Layout & Quantity Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                      Page Layout
                    </label>
                    <select
                      value={formData.layout}
                      onChange={(e) => setFormData({ ...formData, layout: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-navy-200 text-xs sm:text-sm font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    >
                      <option>Week to View (WTV)</option>
                      <option>Day Per Page (DPP)</option>
                      <option>Split Order (Both DPP & WTV)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                      Estimated Quantity
                    </label>
                    <select
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-navy-200 text-xs sm:text-sm font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    >
                      <option>100 - 249 units (MOQ)</option>
                      <option>250 - 499 units</option>
                      <option>500 - 999 units</option>
                      <option>1,000 - 2,499 units</option>
                      <option>2,500 - 4,999 units</option>
                      <option>5,000+ Contract Volume</option>
                    </select>
                  </div>
                </div>

                {/* Finishing Options Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-3">
                    Select Required Finishes &amp; Custom Features:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {availableFinishes.map((finish, idx) => {
                      const isSelected = formData.finishes.includes(finish);
                      return (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => handleFinishToggle(finish)}
                          className={`flex items-center gap-3 p-3 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${
                            isSelected
                              ? "bg-navy-900 text-white border-navy-900 shadow-2xs"
                              : "bg-slate-50 hover:bg-slate-100 text-navy-800 border-navy-200"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                              isSelected
                                ? "bg-white text-navy-900 border-white"
                                : "border-navy-300 bg-white"
                            }`}
                          >
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5 fill-navy-900 text-white" />}
                          </div>
                          <span>{finish}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Information Row */}
                <div className="pt-4 border-t border-navy-100 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-navy-200 text-xs sm:text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-navy-200 text-xs sm:text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Company Name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-navy-200 text-xs sm:text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+44 20 ..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-navy-200 text-xs sm:text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                    Additional Project Details / Specific Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about desired delivery deadline, Pantone colors, custom page inserts, or multi-location delivery needs..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-navy-200 text-xs sm:text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                  />
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-navy-500 font-medium">
                    🔒 Strict trade confidentiality. We never disclose client branding.
                  </span>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto rounded-full px-8 h-12 font-bold bg-navy-900 text-white hover:bg-navy-800 shadow-md cursor-pointer"
                  >
                    Send Quotation Request
                    <Send className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
