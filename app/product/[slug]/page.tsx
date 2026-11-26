import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SHOP_ARCHIVE_PRODUCTS,
  getProductDetail,
} from "@/lib/fragrances";
import { Navbar } from "@/components/Navbar";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { AtelierFooter } from "@/components/AtelierFooter";
import { AtelierDrawers } from "@/components/AtelierDrawers";

export function generateStaticParams() {
  return SHOP_ARCHIVE_PRODUCTS.map((product) => ({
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

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductDetail(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = SHOP_ARCHIVE_PRODUCTS.slice(0, 8)
    .filter((item) => item.id !== product.slug)
    .slice(0, 4)
    .map((item) => ({
      id: item.id,
      index: item.index,
      name: item.name,
      category: "WOODY & OUD" as const,
      notesLine: item.notesLine,
      price: item.price,
      image: item.image,
    }));

  return (
    <ProductDetailClient
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="relative bg-[#0D0B09] text-[#F3EFE6]">
      <Navbar />

      <main className="relative z-10 bg-[#0D0B09]">
        <Suspense
          fallback={<div className="min-h-[100svh] w-full bg-[#0D0B09]" />}
        >
          <ProductDetailContent params={params} />
        </Suspense>
      </main>

      <AtelierFooter />

      <AtelierDrawers />
    </div>
  );
}
