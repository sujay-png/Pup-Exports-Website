"use client";

import React from "react";
import Link from "next/link";
import { welcomeBentoData } from "@/data/home";

export function WelcomeBentoSection() {
  return (
    <section className="relative w-full bg-[#FAF6F1] py-14 sm:py-20 border-t border-[#CCB499]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Row: Editorial 2-Column Split Layout (Exact content, zero extra text) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Brand Title & Subtitle */}
          <div className="lg:col-span-5 space-y-3 text-left">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#714236]">
              {welcomeBentoData.subtitle}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#4A413C] leading-[1.12]">
              {welcomeBentoData.heading}
            </h2>
            <div className="h-1 w-14 rounded-full bg-[#191e38] pt-0.5" />
          </div>

          {/* Right Column: Hook Question & Story Card */}
          <div className="lg:col-span-7 rounded-2xl bg-[#4A413C] p-8 md:p-10 text-left shadow-md">
            <p className="text-base md:text-lg font-semibold leading-snug text-[#C8A15A]">
              {welcomeBentoData.hookQuestion}
            </p>
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#CCB499]">
              {welcomeBentoData.storyParagraph}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-lg bg-[#191e38] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors"
            >
              Get a Quote
            </Link>
           
          </div>
        </div>

        {/* Bottom Row: Our Custom B2B Range — Symmetrical 3-Column Card Grid */}
        <div className="space-y-6 pt-4 border-t border-[#CCB499]/50">
          <h3 className="text-center text-xl sm:text-2xl font-bold tracking-tight text-[#4A413C]">
            {welcomeBentoData.rangeHeading}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {welcomeBentoData.rangeItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group overflow-hidden rounded-lg border border-[#CCB499] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#714236]"
              >
                <div className="relative h-56 w-full overflow-hidden bg-white">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="border-t border-[#CCB499] bg-[#CCB499]/25 px-5 py-4 text-center">
                  <span className="font-sans text-base sm:text-lg font-bold text-[#4A413C] group-hover:text-[#714236] transition-colors">
                    {item.title}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WelcomeBentoSection;
