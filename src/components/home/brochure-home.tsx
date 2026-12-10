"use client";

import React from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { brochureData } from "@/data/home";

export function BrochureHome() {
  return (
    <section className="relative w-full bg-[#FAF6F1] py-14 sm:py-20 border-t border-[#CCB499]/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading, Copy & Theme-Matched View Brochure Button */}
          <div className="md:col-span-7 space-y-4 text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
              {brochureData.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#4A413C]/85 leading-relaxed max-w-md">
              {brochureData.description}
            </p>
            <div className="pt-2">
              <Link
                href={brochureData.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#191e38] px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
              >
                <FileText className="w-4 h-4" />
                <span>{brochureData.buttonLabel}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Trade Brochure Cover Preview */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <Link
              href={brochureData.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-56 sm:w-64 overflow-hidden rounded-md border border-[#CCB499] bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#714236]"
            >
              <img
                src={brochureData.coverImage}
                alt={brochureData.coverAlt}
                className="w-full h-auto object-cover"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrochureHome;
