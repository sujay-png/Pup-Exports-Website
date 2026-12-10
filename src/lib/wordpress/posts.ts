import { wpFetch, wpFetchAllPages } from "./client";
import type { WPPost } from "./types";

export async function getAllBlogPosts(): Promise<WPPost[]> {
  return wpFetchAllPages<WPPost>(
    (page, perPage) =>
      `/wp-json/wp/v2/posts?_embed&status=publish&per_page=${perPage}&page=${page}`,
    { perPage: 15, auth: false, revalidate: 3600, tags: ["blog-posts"] }
  );
}

export async function getBlogPostBySlug(slug: string): Promise<WPPost | null> {
  const posts = await wpFetch<WPPost[]>(
    `/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed`,
    { auth: false, revalidate: 3600, tags: [`blog-${slug}`] }
  );
  return posts?.[0] || null;
}