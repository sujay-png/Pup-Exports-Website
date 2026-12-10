import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  getAllProductCategories,
  getAllProductsByCategorySlug,
} from "@/lib/wordpress/products";
import { CategoryArchiveClient } from "@/components/product";
import type { WCCategoryNode } from "@/lib/wordpress/types";

interface CategoryPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

function buildBreadcrumbTrail(
  current: WCCategoryNode,
  categories: WCCategoryNode[]
): WCCategoryNode[] {
  const byId = new Map(categories.map((c) => [c.id, c]));
  const trail: WCCategoryNode[] = [];
  let cursor: WCCategoryNode | undefined = current;
  const seen = new Set<number>();
  while (cursor && !seen.has(cursor.id)) {
    seen.add(cursor.id);
    trail.unshift(cursor);
    cursor = cursor.parent ? byId.get(cursor.parent) : undefined;
  }
  return trail;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const targetSlug = slug[slug.length - 1];
  const categories = await getAllProductCategories();
  const matched = categories.find(
    (c) => c.slug.toLowerCase() === targetSlug.toLowerCase()
  );

  return {
    title: `${matched?.name || "Product Category"} | PUP Exports Pvt Ltd`,
    description:
      matched?.description ||
      "Explore custom corporate diaries, notebooks, and executive gifts manufactured by PUP Exports.",
  };
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const targetSlug = slug[slug.length - 1];

  const [categories, products] = await Promise.all([
    getAllProductCategories(),
    getAllProductsByCategorySlug(targetSlug),
  ]);

  const currentCategory = categories.find(
    (c) => c.slug.toLowerCase() === targetSlug.toLowerCase()
  );

  if (!currentCategory) {
    notFound();
  }

  const breadcrumbTrail = buildBreadcrumbTrail(currentCategory, categories);

  return (
    <CategoryArchiveClient
      key={currentCategory.id}
      currentCategory={currentCategory}
      breadcrumbTrail={breadcrumbTrail}
      categories={categories}
      products={products}
    />
  );
}

export default function ProductCategoryPage({ params }: CategoryPageProps) {
  return (
    <main className="min-h-screen w-full bg-[#FAF6F1] text-[#4A413C]">
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3 h-96 rounded-lg border border-[#CCB499]/50 bg-white animate-pulse" />
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-72 rounded-lg border border-[#CCB499]/50 bg-white animate-pulse"
                />
              ))}
            </div>
          </div>
        }
      >
        <CategoryContent params={params} />
      </Suspense>
    </main>
  );
}
