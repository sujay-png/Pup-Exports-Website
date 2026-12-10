"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Heart, Users, Leaf } from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Uncompromising Quality",
    description:
      "Every product that is delivered passes rigorous quality checks. We source only the finest leathers and materials.",
    accent: "text-navy-900",
  },
  {
    icon: Heart,
    title: "Crafted with Passion",
    description:
      "Every notebook, diary, and gift reflects our love for fine craftsmanship and timeless design.",
    accent: "text-amber-800",
  },
  {
    icon: Users,
    title: "Client-First Approach",
    description:
      "From bespoke orders to bulk corporate gifting, we work closely with each client to deliver exactly what they envision.",
    accent: "text-sky-800",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    description:
      "We're committed to responsible sourcing and reducing our environmental footprint through eco-conscious manufacturing.",
    accent: "text-emerald-800",
  },
];

export default function OurValues() {
  return (
    <section className="border-y border-[#CCB499]/60 bg-[#FFFEFA] py-12 font-sans text-navy-900 sm:py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div className="flex flex-col items-start lg:pr-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-navy-800 sm:text-sm">
            Our Values
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            What We Stand For
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-navy-700 sm:text-base">
            Quality, craft and care in every diary, notebook and gift we make.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Get a Quote
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-2 lg:pl-6">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <article key={value.title}>
                <Icon aria-hidden="true" className={`h-7 w-7 ${value.accent}`} />
                <h3 className="mt-4 text-lg font-bold tracking-tight text-navy-950">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export { OurValues };



