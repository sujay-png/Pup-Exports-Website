"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, FileText, ShieldCheck } from "lucide-react";
import { homeCtaData } from "@/data/home";

export function CtaSection() {
  const { eyebrow, heading, subheading, buttons, stats } = homeCtaData;

  return (
    <section className="relative w-full bg-navy-950 text-white py-20 lg:py-28 overflow-hidden">
      {/* Background Subtle Gradient Accents */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900 border border-navy-800 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{eyebrow}</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white leading-[1.15]">
            {heading}
          </h2>

          {/* Subheading */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto text-pretty">
            {subheading}
          </p>

          {/* Action Button Row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {buttons.map((btn, idx) => (
              <Link
                key={idx}
                href={btn.href}
                className={
                  btn.primary
                    ? "inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-navy-950 hover:bg-slate-100 text-sm font-bold tracking-wide shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                    : "inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-navy-900/90 hover:bg-navy-800 border border-navy-700/80 text-white text-sm font-semibold tracking-wide hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                }
              >
                {btn.primary ? (
                  <Mail className="w-4 h-4 text-blue-700" />
                ) : (
                  <FileText className="w-4 h-4 text-amber-400" />
                )}
                <span>{btn.label}</span>
                {btn.primary && <ArrowRight className="w-4 h-4 text-navy-950" />}
              </Link>
            ))}
          </div>

          {/* Trust Guarantees */}
          <div className="mt-14 pt-10 border-t border-navy-900 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center text-xs font-medium text-slate-400">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <p className="text-lg font-bold text-white">{stat.value}</p>
                <p className="mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
