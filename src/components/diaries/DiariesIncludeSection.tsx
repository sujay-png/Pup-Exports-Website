import React from "react";
import { diariesIncludeData } from "@/data/diaries";

export function DiariesIncludeSection() {
  const { title, items } = diariesIncludeData;

  return (
    <section className="w-full bg-[#FAF6F1] py-14 sm:py-20 border-b border-[#CCB499]/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <h2 className="text-center text-2xl sm:text-3xl font-extrabold tracking-tight text-[#4A413C]">
          {title}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10 sm:gap-x-12 sm:gap-y-12">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center">
                <img
                  src={item.icon}
                  alt={item.label}
                  className="h-full w-full object-contain [filter:hue-rotate(195deg)_saturate(0.55)]"
                />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-[#4A413C]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DiariesIncludeSection;
