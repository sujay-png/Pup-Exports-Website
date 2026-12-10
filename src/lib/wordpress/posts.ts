import { wpFetch } from "./client";
import type { WPPost } from "./types";

export async function getAllBlogPosts(): Promise<WPPost[]> {
  const all: WPPost[] = [];
  let page = 1;
  const perPage = 15;

  while (true) {
    const batch = await wpFetch<WPPost[]>(
      `/wp-json/wp/v2/posts?_embed&status=publish&per_page=${perPage}&page=${page}`,
      { auth: false, revalidate: 3600, tags: ["blog-posts"] }
    );
    if (!batch || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < perPage) break;
    page += 1;
  }

  return all;
}

export async function getBlogPostBySlug(slug: string): Promise<WPPost | null> {
  const posts = await wpFetch<WPPost[]>(
    `/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed`,
    { auth: false, revalidate: 3600, tags: [`blog-${slug}`] }
  );
  return posts?.[0] || null;
}