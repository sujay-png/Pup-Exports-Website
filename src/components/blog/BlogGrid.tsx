"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Search, User } from "lucide-react";
import type { WPPost } from "@/lib/wordpress/types";

const PLACEHOLDER_IMAGE = "/images/about/woocommerce-placeholder.png";

function decodeHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8211;/g, "–")
    .replace(/&#8217;/g, "’")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&hellip;/g, "...")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function BlogGrid({ posts }: { posts: WPPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const post of posts) {
      const terms = post._embedded?.["wp:term"]?.[0] || [];
      for (const term of terms) {
        if (term.taxonomy === "category") {
          map.set(term.slug, term.name);
        }
      }
    }
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (selectedCategory !== "all") {
        const terms = post._embedded?.["wp:term"]?.[0] || [];
        if (!terms.some((t) => t.slug === selectedCategory)) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const title = decodeHtml(post.title.rendered).toLowerCase();
        const excerpt = decodeHtml(post.excerpt.rendered).toLowerCase();
        if (!title.includes(q) && !excerpt.includes(q)) return false;
      }
      return true;
    });
  }, [posts, selectedCategory, searchQuery]);

  return (
    <div className="w-full bg-white text-[#4A413C]">
      {/* Header Banner */}
      <section className="w-full bg-[#FAF6F1] border-b border-[#CCB499]/60 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#714236]">
            PUP Exports Journal
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#4A413C]">
            Insights, Guides &amp; Corporate Gifting Trends
          </h1>
          <p className="text-xs sm:text-sm text-[#4A413C]/80 max-w-2xl leading-relaxed">
            Explore manufacturing stories, bespoke branding tips, and seasonal
            gifting ideas from our team.
          </p>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#CCB499]/50 pb-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-[#191e38] text-white"
                  : "border border-[#CCB499] bg-[#FAF6F1] text-[#4A413C] hover:border-[#714236]"
              }`}
            >
              All ({posts.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? "bg-[#191e38] text-white"
                    : "border border-[#CCB499] bg-[#FAF6F1] text-[#4A413C] hover:border-[#714236]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="h-4 w-4 text-[#4A413C]/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-md border border-[#CCB499] bg-[#FAF6F1]/50 pl-9 pr-3 py-2 text-xs sm:text-sm text-[#4A413C] placeholder:text-[#4A413C]/50 focus:border-[#714236] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="rounded-xl border border-[#CCB499]/70 bg-[#FAF6F1] p-12 text-center text-sm text-[#4A413C]/75">
            No blog articles found.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPosts.map((post) => {
              const imageSrc =
                post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
                PLACEHOLDER_IMAGE;
              const imageAlt =
                post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
                decodeHtml(post.title.rendered);
              const categoryName =
                post._embedded?.["wp:term"]?.[0]?.[0]?.name || "Journal";
              const authorName =
                post._embedded?.author?.[0]?.name || "PUP Exports";
              const title = decodeHtml(post.title.rendered);
              const excerpt = decodeHtml(post.excerpt.rendered);

              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#CCB499] bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-[#714236]"
                >
                  <div>
                    <div className="relative h-52 w-full overflow-hidden bg-[#FAF6F1] border-b border-[#CCB499]/50">
                      <img
                        src={imageSrc}
                        alt={imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#714236] border border-[#CCB499]/80">
                        {categoryName}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-4 text-[11px] text-[#4A413C]/65">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-[#714236]" />
                          {formatDate(post.date)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <User className="h-3 w-3 text-[#714236]" />
                          {authorName}
                        </span>
                      </div>

                      <h2 className="text-base sm:text-lg font-extrabold text-[#4A413C] group-hover:text-[#714236] transition-colors line-clamp-2 leading-snug">
                        {title}
                      </h2>

                      {excerpt && (
                        <p className="text-xs sm:text-sm text-[#4A413C]/80 line-clamp-3 leading-relaxed">
                          {excerpt}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#CCB499]/40 bg-[#FAF6F1] flex items-center justify-between text-xs font-bold text-[#191e38] group-hover:text-[#714236] transition-colors">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default BlogGrid;
