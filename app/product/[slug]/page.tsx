import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BEST_SELLERS_PRODUCTS,
  getProductDetail,
} from "@/lib/fragrances";
import { Navbar } from "@/components/Navbar";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { AtelierFooter } from "@/components/AtelierFooter";
import { AtelierDrawers } from "@/components/AtelierDrawers";

export function generateStaticParams() {
  return BEST_SELLERS_PRODUCTS.map((product) => ({
    slug: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductDetail(slug);
  if (!product) {
    return {
      title: "Edition Not Found | Aire Bliss",
    };
  }

  return {
    title: `${product.name} | Aire Bliss — Fine Fragrance House`,
    description: `${product.name} (${product.family}) — ${product.paragraphs[0]}`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductDetail(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = BEST_SELLERS_PRODUCTS.filter(
    (item) => item.id !== product.slug
  ).slice(0, 4);

  return (
    <div className="relative bg-[#0D0B09] text-[#F3EFE6]">
      <Navbar />

      <main className="relative z-10 bg-[#0D0B09]">
        <ProductDetailClient
          product={product}
          relatedProducts={relatedProducts}
        />
      </main>

      <AtelierFooter />

      <AtelierDrawers />
    </div>
  );
}
