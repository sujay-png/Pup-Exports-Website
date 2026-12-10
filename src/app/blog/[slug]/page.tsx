import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/lib/wordpress/posts";
import { BlogPostDetail } from "@/components/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  return {
    title: `${post?.title.rendered.replace(/<[^>]*>/g, "") || "Article"} | PUP Exports Pvt Ltd`,
  };
}

async function BlogPostContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();
  return <BlogPostDetail post={post} />;
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C]">
      <Suspense fallback={<div className="max-w-4xl mx-auto p-12">Loading post...</div>}>
        <BlogPostContent params={params} />
      </Suspense>
    </main>
  );
}