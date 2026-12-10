import React from "react";
import Link from "next/link";

export function BrandingCtaSection() {
  return (
    <section className="w-full bg-[#FAF6F1] border-t border-[#CCB499]/60 py-14 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#714236]">
          Bespoke Manufacturing
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
          Ready to Brand Your Next Collection?
        </h2>
        <p className="text-xs sm:text-sm text-[#4A413C]/80 max-w-xl mx-auto leading-relaxed">
          Share your logo, preferred finish, and quantity—our production team
          will prepare a tailored quotation and digital visual proof.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <Link
            href="/request-a-bespoke"
            className="rounded-lg bg-[#191e38] px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
          >
            Request a Bespoke Order
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-[#CCB499] bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default BrandingCtaSection;
