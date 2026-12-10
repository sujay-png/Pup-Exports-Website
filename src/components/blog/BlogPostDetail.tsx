import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import type { WPPost } from "@/lib/wordpress/types";

function decodeTitle(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8211;/g, "–")
    .replace(/&#8217;/g, "’")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function BlogPostDetail({ post }: { post: WPPost }) {
  const imageSrc = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const imageAlt =
    post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
    decodeTitle(post.title.rendered);
  const categories =
    post._embedded?.["wp:term"]?.[0]?.filter((t) => t.taxonomy === "category") ||
    [];
  const authorName = post._embedded?.author?.[0]?.name || "PUP Exports";
  const title = decodeTitle(post.title.rendered);

  return (
    <article className="w-full bg-white text-[#4A413C]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#4A413C]/70"
        >
          <Link href="/" className="hover:text-[#714236] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#714236] transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#4A413C] line-clamp-1">
            {title}
          </span>
        </nav>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat.id}
                className="rounded-full border border-[#CCB499] bg-[#FAF6F1] px-3 py-1 text-xs font-semibold text-[#714236]"
              >
                {cat.name}
              </span>
            ))}
          </div>
        )}

        {/* Title & Meta */}
        <header className="space-y-4">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#4A413C] leading-tight">
            {title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#4A413C]/70">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#714236]" />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-[#714236]" />
              {authorName}
            </span>
          </div>
        </header>

        {/* Featured Image */}
        {imageSrc && (
          <div className="overflow-hidden rounded-xl border border-[#CCB499] bg-[#FAF6F1] shadow-xs">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full max-h-[480px] object-cover"
            />
          </div>
        )}

        {/* Full Article Body */}
        <div
          className="prose prose-sm sm:prose-base max-w-none text-[#4A413C]/90 leading-relaxed [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-[#4A413C] [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#4A413C] [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-4 [&_a]:text-[#714236] [&_a]:underline"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />

        {/* Back to Blog */}
        <div className="pt-8 border-t border-[#CCB499]/60">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-lg bg-[#191e38] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#111528] transition-colors shadow-xs"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Articles
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BlogPostDetail;
