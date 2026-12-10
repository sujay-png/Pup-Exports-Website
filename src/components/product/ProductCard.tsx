"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";

export interface ProductCardProps {
  slug: string;
  name: string;
  category: string;
  image: string;
  href?: string;
  className?: string;
}

export default function ProductCard({
  slug,
  name,
  category,
  image,
  href,
  className = "",
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const targetHref = href || `/product/${slug}`;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite((prev) => !prev);
  };

  return (
    <Link
      href={targetHref}
      className={`group relative bg-white rounded-2xl border border-slate-200/80 p-3 sm:p-4 flex flex-col justify-start hover:shadow-lg hover:border-slate-300 transition-all duration-300 cursor-pointer ${className}`}
    >
      {/* Product Image Box */}
      <div className="relative aspect-square w-full rounded-xl bg-[#f4f5f7] flex items-center justify-center overflow-hidden mb-3.5 group-hover:bg-[#eef0f3] transition-colors">
        <div className="relative w-full h-full p-3 sm:p-4 flex items-center justify-center">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-2 sm:p-3 transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Floating Wishlist Heart Icon */}
        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center shadow-xs border border-slate-200/60 hover:scale-110 active:scale-95 transition-all z-10 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite
                ? "fill-rose-500 text-rose-500"
                : "text-slate-400 hover:text-slate-600"
            }`}
          />
        </button>
      </div>

      {/* Product Details: Category & Title */}
      <div className="flex flex-col">
        {/* Category */}
        <span className="text-xs font-normal text-slate-400 mb-1 tracking-tight">
          {category}
        </span>

        {/* Title */}
        <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight line-clamp-1 group-hover:text-navy-950 transition-colors">
          {name}
        </h3>
      </div>
    </Link>
  );
}
