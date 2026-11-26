"use client";

import Image from "next/image";
import Link from "next/link";
import type { BestSellerProduct } from "@/lib/fragrances";

interface BorderlessProductCardProps {
  item: BestSellerProduct;
  isAdded: boolean;
  onQuickAdd: (id: string) => void;
  variant?: "desktop" | "mobile";
  displayIndex?: string;
}

export function BorderlessProductCard({
  item,
  isAdded,
  onQuickAdd,
  variant = "desktop",
  displayIndex,
}: BorderlessProductCardProps) {
  const indexLabel = displayIndex ?? item.index;
  const isMobile = variant === "mobile";

  return (
    <article
      data-bestseller-col
      className={
        isMobile
          ? "group w-[74vw] max-w-[290px] shrink-0 snap-start flex flex-col"
          : "group flex flex-col"
      }
    >
      {/* Borderless Aspect-[3/4] Studio Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#12100E]">
        <Link
          href={`/product/${item.id}`}
          aria-label={`View ${item.name}`}
          className="block relative h-full w-full"
        >
          <Image
            src={item.image}
            alt={`${item.name} Eau de Parfum`}
            fill
            sizes={isMobile ? "74vw" : "(max-width: 1023px) 25vw, 330px"}
            className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />

          {/* Subtle Dark Top/Bottom Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B09]/75 via-transparent to-[#0D0B09]/45"
          />

          {/* Plain Top-Left Index (No Badge Background) */}
          <span className="pointer-events-none absolute top-3.5 left-4 z-10 text-[10px] font-sans uppercase tracking-[0.22em] text-[#F3EFE6]/85 tabular-nums">
            {indexLabel}
          </span>
        </Link>

        {/* Full-Width Ivory Quick Add Bar (Slide-Up on Desktop Hover / Visible on Mobile) */}
        <button
          type="button"
          onClick={() => onQuickAdd(item.id)}
          className={`absolute inset-x-0 bottom-0 z-20 rounded-none bg-[#F3EFE6] text-[10px] font-sans font-medium uppercase tracking-[0.22em] text-[#0D0B09] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#C8A96A] cursor-pointer ${
            isMobile
              ? "py-3"
              : "py-3.5 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
          }`}
        >
          {isAdded ? "ADDED TO BAG ✓" : `QUICK ADD — ₹${item.price}`}
        </button>
      </div>

      {/* Clean Metadata Below Image */}
      <Link href={`/product/${item.id}`} className="block pt-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3
            className={`font-serif font-normal leading-tight text-[#F3EFE6] transition-colors duration-300 group-hover:text-[#C8A96A] ${
              isMobile ? "text-xl" : "text-[22px] lg:text-2xl"
            }`}
          >
            {item.name}
          </h3>
          <span
            className={`font-serif text-[#F3EFE6] tabular-nums shrink-0 ${
              isMobile ? "text-base" : "text-lg"
            }`}
          >
            ₹{item.price}
          </span>
        </div>
        <p className="mt-1.5 text-[10px] font-sans uppercase tracking-[0.18em] text-[#9A9288] truncate">
          {item.notesLine}
        </p>
      </Link>
    </article>
  );
}
