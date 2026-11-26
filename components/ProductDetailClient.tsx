"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Minus, Plus } from "lucide-react";
import type { BestSellerProduct, ProductDetailData } from "@/lib/fragrances";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { BorderlessProductCard } from "@/components/BorderlessProductCard";

gsap.registerPlugin(ScrollTrigger);

interface ProductDetailClientProps {
  product: ProductDetailData;
  relatedProducts: BestSellerProduct[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToBag, wishlistIds, toggleWishlist } = useAtelierStore();
  const { refreshScrollTrigger } = useSmoothScroll();

  const rootRef = useRef<HTMLDivElement>(null);
  const aboutParallaxRef = useRef<HTMLDivElement>(null);
  const mobileGalleryRef = useRef<HTMLDivElement>(null);

  // Default to 50 ML (₹449 / strikethrough ₹499)
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);
  const [mobileSlide, setMobileSlide] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [relatedAddedId, setRelatedAddedId] = useState<string | null>(null);

  const activeSize =
    product.sizes[selectedSizeIdx] ?? product.sizes[product.sizes.length - 1];
  const isWishlisted = wishlistIds.includes(product.slug);

  useEffect(() => {
    const refreshId = window.setTimeout(() => {
      refreshScrollTrigger();
    }, 100);
    return () => window.clearTimeout(refreshId);
  }, [refreshScrollTrigger]);

  // GSAP ScrollTrigger parallax on Section 2 atmospheric photograph + stagger reveals
  useEffect(() => {
    const root = rootRef.current;
    const parallaxEl = aboutParallaxRef.current;
    if (!root || !parallaxEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const applyParallax = () => {
        gsap.fromTo(
          parallaxEl,
          { yPercent: -6, scale: 1.14 },
          {
            yPercent: 6,
            scale: 1.14,
            ease: "none",
            scrollTrigger: {
              trigger: parallaxEl.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      };

      ScrollTrigger.matchMedia({
        "(min-width: 768px)": () => {
          applyParallax();
          const relatedCols = root.querySelectorAll("[data-bestseller-col]");
          if (relatedCols.length > 0) {
            gsap.from(relatedCols, {
              y: 36,
              opacity: 0,
              duration: 0.85,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: relatedCols[0].parentElement,
                start: "top 82%",
                once: true,
              },
            });
          }
        },
        "(max-width: 767px)": () => {
          applyParallax();
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleMobileGalleryScroll = () => {
    const rail = mobileGalleryRef.current;
    if (!rail) return;
    const firstSlide = rail.firstElementChild as HTMLElement | null;
    const stride = (firstSlide?.offsetWidth ?? rail.clientWidth) + 16;
    const idx = Math.round(rail.scrollLeft / stride);
    setMobileSlide(Math.max(0, Math.min(product.gallery.length - 1, idx)));
  };

  const scrollMobileGalleryTo = (idx: number) => {
    const rail = mobileGalleryRef.current;
    if (!rail) return;
    const clamped = Math.max(0, Math.min(product.gallery.length - 1, idx));
    const firstSlide = rail.firstElementChild as HTMLElement | null;
    const stride = (firstSlide?.offsetWidth ?? rail.clientWidth) + 16;
    rail.scrollTo({ left: clamped * stride, behavior: "smooth" });
    setMobileSlide(clamped);
  };

  const handleAddCurrentProduct = () => {
    addToBag(product.slug, true, {
      size: activeSize.label,
      unitPrice: activeSize.price,
      quantity,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleQuickAddRelated = (id: string) => {
    addToBag(id, true);
    setRelatedAddedId(id);
    window.setTimeout(() => {
      setRelatedAddedId((curr) => (curr === id ? null : curr));
    }, 1500);
  };

  const nameTokens = product.name.split(" ");
  const firstWord = nameTokens[0] ?? product.name;
  const remainingWords = nameTokens.slice(1).join(" ");

  const accordions = [
    {
      title: "01 · OLFACTORY NOTES",
      content: (
        <div className="space-y-3 text-xs leading-relaxed">
          <div className="grid grid-cols-12 gap-3">
            <span className="col-span-3 text-[10px] font-sans uppercase tracking-[0.2em] text-[#C8A96A]">
              TOP
            </span>
            <span className="col-span-9 text-[#F3EFE6]/85">
              {product.notes.top}
            </span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <span className="col-span-3 text-[10px] font-sans uppercase tracking-[0.2em] text-[#C8A96A]">
              HEART
            </span>
            <span className="col-span-9 text-[#F3EFE6]/85">
              {product.notes.heart}
            </span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <span className="col-span-3 text-[10px] font-sans uppercase tracking-[0.2em] text-[#C8A96A]">
              BASE
            </span>
            <span className="col-span-9 text-[#F3EFE6]/85">
              {product.notes.base}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: "02 · SHIPPING & DELIVERY",
      content: (
        <p className="text-xs sm:text-[13px] font-light leading-relaxed text-[#F3EFE6]/75">
          Complimentary insured shipping across India on orders over ₹999.
          Each flacon is hand-packed and dispatched within 24 hours from our
          atelier in protective obsidian sleeves.
        </p>
      ),
    },
    {
      title: "03 · LONGEVITY & CRAFT",
      content: (
        <p className="text-xs sm:text-[13px] font-light leading-relaxed text-[#F3EFE6]/75">
          Compounded at 25% Extrait de Parfum oil concentration and cold-macerated
          for 42 days in small Indian batches for 12+ hour skin longevity.
          Backed by 100% secure encrypted checkout.
        </p>
      ),
    },
  ];

  return (
    <div ref={rootRef} className="bg-[#0D0B09] text-[#F3EFE6]">
      {/* 1. STICKY EDITORIAL PRODUCT HERO (55 / 45 SPLIT) */}
      <section
        aria-label={`${product.name} showcase`}
        className="w-full border-b border-[#F3EFE6]/12 pt-28 pb-20 lg:pt-32 lg:pb-28 px-6 sm:px-10 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px] flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          {/* LEFT COLUMN (55%): Vertical Editorial Gallery (Desktop) / Swipe Carousel (Mobile) */}
          <div className="w-full lg:w-[55%]">
            {/* Desktop Vertical Stack */}
            <div className="hidden md:flex flex-col gap-4">
              {product.gallery.map((src, idx) => (
                <div
                  key={`${product.slug}-gal-${idx}`}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-none bg-[#161310]"
                >
                  <Image
                    src={src}
                    alt={`${product.name} studio photograph ${idx + 1}`}
                    fill
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    sizes="(max-width: 1023px) 100vw, 55vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B09]/35 via-transparent to-transparent"
                  />
                  <span className="pointer-events-none absolute top-4 left-4 text-[10px] font-sans uppercase tracking-[0.22em] text-[#F3EFE6]/75 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
              ))}
            </div>

            {/* Mobile Horizontal Swipe Carousel */}
            <div className="md:hidden">
              <div
                ref={mobileGalleryRef}
                onScroll={handleMobileGalleryScroll}
                className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-6 px-6 no-scrollbar"
              >
                {product.gallery.map((src, idx) => (
                  <div
                    key={`${product.slug}-mob-${idx}`}
                    className="relative aspect-[4/5] w-[88vw] shrink-0 snap-center overflow-hidden rounded-none bg-[#161310]"
                  >
                    <Image
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      loading={idx === 0 ? "eager" : "lazy"}
                      sizes="88vw"
                      className="object-cover object-center"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                <span className="tabular-nums">
                  0{mobileSlide + 1} / 0{product.gallery.length}
                </span>
                <div className="flex items-center gap-3 text-sm text-[#F3EFE6]">
                  <button
                    type="button"
                    onClick={() => scrollMobileGalleryTo(mobileSlide - 1)}
                    aria-label="Previous product photograph"
                    className="px-2 py-1 cursor-pointer"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollMobileGalleryTo(mobileSlide + 1)}
                    aria-label="Next product photograph"
                    className="px-2 py-1 cursor-pointer"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (45%): Sticky Purchase Panel */}
          <div className="w-full lg:w-[45%] lg:sticky lg:top-28 lg:self-start">
            {/* Breadcrumb Kicker */}
            <nav
              aria-label="Breadcrumb"
              className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.22em] text-[#9A9288] flex flex-wrap items-center gap-2"
            >
              <Link href="/" className="hover:text-[#F3EFE6] transition-colors">
                HOME
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/#shop"
                className="hover:text-[#F3EFE6] transition-colors"
              >
                SHOP
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#C8A96A]">{product.family}</span>
            </nav>

            {/* Title */}
            <h1 className="mt-5 font-serif font-normal text-[clamp(2.6rem,4.5vw,4.2rem)] leading-[1.02] tracking-[-0.02em] text-[#F3EFE6]">
              {firstWord}{" "}
              {remainingWords && (
                <span className="italic text-[#C8A96A]">{remainingWords}</span>
              )}
            </h1>

            {/* Tracked Metadata Line (No Stars) */}
            <p className="mt-3 text-[11px] font-sans uppercase tracking-[0.2em] text-[#9A9288]">
              BY AIRE BLISS · {product.rating} / 5.0 ({product.reviewCount} REVIEWS)
            </p>

            {/* Price Line */}
            <div className="mt-7 flex flex-wrap items-baseline gap-4 border-b border-[#F3EFE6]/12 pb-7">
              <span className="font-serif text-3xl sm:text-[34px] text-[#F3EFE6] tabular-nums">
                ₹{activeSize.price}
              </span>
              <span className="font-serif text-lg text-[#9A9288] line-through tabular-nums">
                ₹{activeSize.compareAtPrice}
              </span>
              <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288]">
                INCLUSIVE OF ALL TAXES
              </span>
            </div>

            {/* Size Selector */}
            <div className="mt-7">
              <div className="flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                <span>SELECT VOLUME</span>
                <span className="text-[#C8A96A]">25% EXTRAIT DE PARFUM</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {product.sizes.map((sizeObj, idx) => {
                  const isActive = idx === selectedSizeIdx;
                  return (
                    <button
                      key={sizeObj.label}
                      type="button"
                      onClick={() => setSelectedSizeIdx(idx)}
                      className={`rounded-none border py-3.5 px-4 text-[11px] font-sans uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer flex items-center justify-between ${
                        isActive
                          ? "border-[#C8A96A] bg-[#161310] text-[#F3EFE6]"
                          : "border-[#F3EFE6]/15 bg-transparent text-[#9A9288] hover:border-[#F3EFE6]/35 hover:text-[#F3EFE6]"
                      }`}
                    >
                      <span>{sizeObj.label}</span>
                      <span className="font-serif text-sm tabular-nums">
                        ₹{sizeObj.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Row: Quantity Stepper + Full-Width Ivory CTA + Wishlist */}
            <div className="mt-7 flex items-stretch gap-3">
              <div className="flex items-center border border-[#F3EFE6]/20 rounded-none bg-transparent shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 h-full text-[#F3EFE6] hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={1.35} />
                </button>
                <span className="px-2.5 text-[11px] font-sans tabular-nums text-[#F3EFE6] min-w-[26px] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="px-3.5 h-full text-[#F3EFE6] hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={1.35} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddCurrentProduct}
                className="flex-1 rounded-none bg-[#F3EFE6] px-6 py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] transition-colors duration-300 hover:bg-[#C8A96A] cursor-pointer"
              >
                {addedFeedback
                  ? "ADDED TO BAG ✓"
                  : `ADD TO BAG — ₹${activeSize.price * quantity}`}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.slug)}
                aria-label={
                  isWishlisted
                    ? `Remove ${product.name} from wishlist`
                    : `Save ${product.name} to wishlist`
                }
                className="rounded-none border border-[#F3EFE6]/20 px-4 flex items-center justify-center text-[#F3EFE6] hover:border-[#C8A96A] transition-colors cursor-pointer"
              >
                <Heart
                  className="h-4 w-4"
                  strokeWidth={1.35}
                  style={
                    isWishlisted
                      ? { fill: "#C8A96A", color: "#C8A96A" }
                      : undefined
                  }
                />
              </button>
            </div>

            {/* Minimal Hairline Accordions */}
            <div className="mt-10 border-t border-[#F3EFE6]/12">
              {accordions.map((item, idx) => {
                const isOpen = openAccordion === idx;
                return (
                  <div
                    key={item.title}
                    className="border-b border-[#F3EFE6]/12"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenAccordion((curr) => (curr === idx ? null : idx))
                      }
                      className="flex w-full items-center justify-between py-4 text-left text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:text-[#C8A96A] transition-colors cursor-pointer"
                    >
                      <span>{item.title}</span>
                      <span className="text-sm font-light text-[#9A9288]">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && <div className="pb-5 pt-1">{item.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. "ABOUT THIS FRAGRANCE" EDITORIAL SPREAD */}
      <section
        aria-label="About this fragrance"
        className="w-full border-b border-[#F3EFE6]/12 py-24 sm:py-28 px-6 sm:px-10 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left 50% (6 Cols) */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
              — THE COMPOSITION
            </p>
            <h2 className="mt-4 font-serif font-normal text-[clamp(2.4rem,4.2vw,3.85rem)] leading-[1.04] tracking-[-0.015em] text-[#F3EFE6]">
              About This{" "}
              <span className="italic text-[#C8A96A]">Fragrance</span>
            </h2>

            <div className="mt-8 space-y-5 max-w-[540px] text-[15px] font-light leading-relaxed text-[#F3EFE6]/75">
              {product.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Clean Horizontal Hairline Metadata Strip */}
            <div className="mt-10 pt-5 border-t border-[#F3EFE6]/12 text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.2em] text-[#9A9288] whitespace-pre-wrap">
              {`FAMILY: ${product.family}  ·  ACCORD: ${product.accord}  ·  OCCASION: ${product.occasion}`}
            </div>
          </div>

          {/* Right 50% (6 Cols): Atmospheric Photograph with Subtle GSAP Parallax */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none bg-[#161310]">
              <div
                ref={aboutParallaxRef}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src={product.aboutImage}
                  alt={`${product.name} editorial still life`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B09]/45 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL CLIENT IMPRESSIONS (3-COLUMN VERTICAL HAIRLINE GRID) */}
      <section
        aria-label="Client Impressions"
        className="w-full border-b border-[#F3EFE6]/12 py-24 sm:py-28 px-6 sm:px-10 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="pb-12 sm:pb-16">
            <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
              — CLIENT IMPRESSIONS
            </p>
            <h2 className="mt-4 font-serif font-normal text-[clamp(2.3rem,4.2vw,3.75rem)] leading-[1.04] tracking-[-0.015em] text-[#F3EFE6]">
              Worn &amp;{" "}
              <span className="italic text-[#C8A96A]">Remembered</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#F3EFE6]/10 border-t border-[#F3EFE6]/10 pt-4">
            {product.impressions.map((imp, idx) => (
              <blockquote
                key={`${imp.author}-${idx}`}
                className="py-8 md:py-6 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
              >
                <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                  {imp.rating} · VERIFIED EDITION
                </p>

                <p className="my-7 font-serif italic text-[clamp(1.35rem,1.9vw,1.65rem)] leading-[1.35] text-[#F3EFE6]/90">
                  “{imp.quote}”
                </p>

                <footer>
                  <p className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6]">
                    {imp.author.toUpperCase()}
                  </p>
                  <p className="mt-1 text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288]">
                    {imp.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "YOU MAY ALSO LIKE" (REUSES BEST SELLERS STYLE) */}
      <section
        aria-label="You May Also Like"
        className="w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-14 border-b border-[#F3EFE6]/12"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 sm:pb-14">
            <div>
              <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                — CURATED PAIRINGS
              </p>
              <h2 className="mt-4 font-serif font-normal text-[clamp(2.3rem,4.2vw,3.75rem)] leading-[1.04] tracking-[-0.015em] text-[#F3EFE6]">
                You May Also{" "}
                <span className="italic text-[#C8A96A]">Like</span>
              </h2>
            </div>

            <Link
              href="/#shop"
              className="self-start sm:self-auto border-b border-[#F3EFE6]/45 pb-1 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors"
            >
              SHOP ALL →
            </Link>
          </div>

          {/* Desktop 4-Column Borderless Grid */}
          <div className="hidden md:grid grid-cols-4 gap-x-6 lg:gap-x-8 gap-y-12">
            {relatedProducts.map((item, idx) => (
              <BorderlessProductCard
                key={item.id}
                item={item}
                displayIndex={`0${idx + 1}`}
                isAdded={relatedAddedId === item.id}
                onQuickAdd={handleQuickAddRelated}
                variant="desktop"
              />
            ))}
          </div>

          {/* Mobile Horizontal Swipe Strip */}
          <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-5 -mx-6 px-6 no-scrollbar">
            {relatedProducts.map((item, idx) => (
              <BorderlessProductCard
                key={item.id}
                item={item}
                displayIndex={`0${idx + 1}`}
                isAdded={relatedAddedId === item.id}
                onQuickAdd={handleQuickAddRelated}
                variant="mobile"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
