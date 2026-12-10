import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getProductVariations,
  getProductsByCategorySlug,
  extractCustomProductTabs,
  extractPriceTiers,
} from "@/lib/wordpress/products";
import { ProductDetails } from "@/components/product";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | PUP Exports Pvt Ltd",
      description:
        "Custom corporate diaries, notebooks, and executive gifts manufactured by PUP Exports.",
    };
  }

  const description =
    stripHtml(product.short_description || product.description) ||
    "Custom corporate diaries and executive products manufactured by PUP Exports.";

  return {
    title: `${product.name} | PUP Exports Pvt Ltd`,
    description: description.slice(0, 160),
  };
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const primaryCategorySlug = product.categories?.[0]?.slug || "diaries";

  const [variations, categoryProducts] = await Promise.all([
    product.type === "variable"
      ? getProductVariations(product.id)
      : Promise.resolve([]),
    getProductsByCategorySlug(primaryCategorySlug, 5),
  ]);

  const relatedProducts = categoryProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const customTabs = extractCustomProductTabs(product);
  const priceTiers = extractPriceTiers(product);

  return (
    <ProductDetails
      product={product}
      variations={variations}
      customTabs={customTabs}
      priceTiers={priceTiers}
      relatedProducts={relatedProducts}
    />
  );
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <main className="min-h-screen w-full bg-white text-[#4A413C]">
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 h-96 rounded-lg border border-[#CCB499]/50 bg-[#FAF6F1] animate-pulse" />
            <div className="lg:col-span-6 space-y-4">
              <div className="h-8 w-3/4 rounded bg-[#FAF6F1] animate-pulse" />
              <div className="h-24 w-full rounded bg-[#FAF6F1] animate-pulse" />
              <div className="h-40 w-full rounded bg-[#FAF6F1] animate-pulse" />
            </div>
          </div>
        }
      >
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}
