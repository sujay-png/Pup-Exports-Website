"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface DiaryCardItem {
  id: number;
  slug: string;
  name: string;
  imageSrc: string;
  imageAlt: string;
}

const INITIAL_VISIBLE_COUNT = 9;

export function FeaturedDiariesGrid({ items }: { items: DiaryCardItem[] }) {
  const [showAll, setShowAll] = useState(false);

  if (items.length === 0) return null;

  const visibleItems = showAll ? items : items.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = items.length > INITIAL_VISIBLE_COUNT;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item) => (
          <Link
            key={item.id}
            href={`/product/${item.slug}`}
            className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#CCB499] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#714236]"
          >
            <div className="relative flex h-56 w-full items-center justify-center bg-white p-5">
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="border-t border-[#CCB499]/60 bg-[#FAF6F1] px-4 py-3 text-center">
              <span className="text-sm font-semibold text-[#4A413C] group-hover:text-[#714236] transition-colors line-clamp-1">
                {item.name}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-lg border border-[#CCB499] bg-[#FAF6F1] px-5 py-2 text-xs sm:text-sm font-semibold text-[#4A413C] hover:border-[#714236] hover:text-[#714236] transition-colors cursor-pointer"
          >
            {showAll
              ? "Show Fewer Diaries"
              : `Show All ${items.length} Diaries`}
          </button>
        </div>
      )}
    </div>
  );
}

export default FeaturedDiariesGrid;
