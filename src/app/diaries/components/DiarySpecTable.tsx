import React from "react";
import { Table, Check, Layers, Book, MapPin, Package } from "lucide-react";

const specs = [
  {
    format: "A4 Desk",
    dimensions: "297 x 210 mm",
    layouts: ["Day Per Page (DPP)", "Week to View (WTV)"],
    pageCount: "384 pp (DPP) / 144 pp (WTV)",
    paperWeight: "70gsm - 80gsm High Opacity White / Cream",
    maps: "12pp UK/Europe or 24pp World Colour Maps + Rail",
    bestFor: "Executive Desktops, Medical Practices, Legal Offices",
  },
  {
    format: "Quarto Executive",
    dimensions: "260 x 210 mm",
    layouts: ["Day Per Page (DPP)", "Week to View (WTV)"],
    pageCount: "384 pp (DPP) / 144 pp (WTV)",
    paperWeight: "70gsm - 80gsm Premium Cream or White Stock",
    maps: "12pp UK/Europe Maps + International Area Codes",
    bestFor: "Director Suites, Financial Planners, Consulting Teams",
  },
  {
    format: "A5 Standard Desk",
    dimensions: "210 x 148 mm",
    layouts: ["Day Per Page (DPP)", "Week to View (WTV)"],
    pageCount: "384 pp (DPP) / 144 pp (WTV)",
    paperWeight: "70gsm - 80gsm Smooth Archival Paper",
    maps: "12pp Full Colour UK & Europe Maps Section",
    bestFor: "General Corporate Gifting, Mobile Executives, Staff Packs",
  },
  {
    format: "Pocket Diary",
    dimensions: "105 x 148 mm",
    layouts: ["Week to View (WTV)"],
    pageCount: "128 pp - 144 pp",
    paperWeight: "60gsm - 70gsm Compact Opaque White Paper",
    maps: "Fold-out London Tube & National Rail Map Section",
    bestFor: "High-Volume Promotional Campaigns, Commuters, Field Staff",
  },
  {
    format: "Academic A5 (Mid-Year)",
    dimensions: "210 x 148 mm",
    layouts: ["Week to View (July to June)"],
    pageCount: "160 pp with term & timetable spreads",
    paperWeight: "70gsm Smooth White Paper",
    maps: "UK & International Educational Year Planner Section",
    bestFor: "Universities, Colleges, Academies, Teachers & Students",
  },
];

export default function DiarySpecTable() {
  return (
    <section className="py-16 sm:py-24 bg-[#FAF6F1] border-t border-navy-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-navy-600 mb-2 block">
            Manufacturer Matrix
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-navy-950 tracking-tight">
            Standard Format &amp; Technical Specifications
          </h2>
          <p className="mt-4 text-base sm:text-lg text-navy-700 leading-relaxed font-medium">
            Review detailed dimensions, page configurations, and map sections across our standard manufacturing bookblocks. Custom sizes available on contract volume.
          </p>
        </div>

        {/* Responsive Table Container */}
        <div className="rounded-3xl border border-navy-200 overflow-hidden shadow-sm bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy-950 text-white text-xs uppercase tracking-wider font-extrabold">
                  <th className="py-4 px-6 border-b border-navy-900">Format &amp; Size</th>
                  <th className="py-4 px-6 border-b border-navy-900">Dimensions</th>
                  <th className="py-4 px-6 border-b border-navy-900">Available Layouts</th>
                  <th className="py-4 px-6 border-b border-navy-900">Page Extent &amp; Paper</th>
                  <th className="py-4 px-6 border-b border-navy-900">Map Inserts</th>
                  <th className="py-4 px-6 border-b border-navy-900">Primary Applications</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100 text-xs sm:text-sm font-medium text-navy-800">
                {specs.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      idx % 2 === 0 ? "bg-white" : "bg-slate-50/40"
                    }`}
                  >
                    <td className="py-4 px-6 font-bold text-navy-950 whitespace-nowrap">
                      {row.format}
                    </td>
                    <td className="py-4 px-6 font-semibold text-navy-700 whitespace-nowrap">
                      {row.dimensions}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col gap-1">
                        {row.layouts.map((l, i) => (
                          <span
                            key={i}
                            className="inline-block text-xs text-navy-900 font-semibold"
                          >
                            • {l}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-bold text-navy-950">{row.pageCount}</div>
                      <div className="text-xs text-navy-600 mt-0.5">{row.paperWeight}</div>
                    </td>
                    <td className="py-4 px-6 text-xs text-navy-700">
                      {row.maps}
                    </td>
                    <td className="py-4 px-6 text-xs text-navy-600 font-normal">
                      {row.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer Specs Highlights */}
          <div className="bg-navy-50/70 p-6 border-t border-navy-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-navy-800">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Smyth Sewn Thread-Bound for Flat Lay</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>FSC® Certified Responsibly Sourced Paper</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Bespoke Pantone Matching on Orders 250+ units</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
