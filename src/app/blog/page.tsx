import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllBlogPosts } from "@/lib/wordpress/posts";
import { BlogGrid } from "@/components/blog";

export const metadata: Metadata = {
  title: "Blog | PUP Exports Pvt Ltd",
  description:
    "Insights, manufacturing updates, and corporate gifting trends from PUP Exports Pvt Ltd.",
};

async function BlogContent() {
  const posts = await getAllBlogPosts();
  return <BlogGrid posts={posts} />;
}

export default function BlogPage() {
  return (
    <main className="min-h-screen w-full bg-white text-[#4A413C]">
      <Suspense fallback={<div className="max-w-7xl mx-auto p-12">Loading articles...</div>}>
        <BlogContent />
      </Suspense>
    </main>
  );
}