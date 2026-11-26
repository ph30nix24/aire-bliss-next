"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BEST_SELLERS_PRODUCTS,
  type BestSellerFilter,
} from "@/lib/fragrances";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { BorderlessProductCard } from "@/components/BorderlessProductCard";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_TABS: BestSellerFilter[] = [
  "ALL",
  "FLORAL",
  "WOODY & OUD",
  "SMOKY",
];

export function BestSellersShowcase() {
  const { addToBag, bestSellerFilter, setBestSellerFilter } =
    useAtelierStore();
  const { refreshScrollTrigger } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement>(null);
  const mobileRailRef = useRef<HTMLDivElement>(null);

  const [page, setPage] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (bestSellerFilter === "ALL") return BEST_SELLERS_PRODUCTS;
    return BEST_SELLERS_PRODUCTS.filter(
      (item) => item.category === bestSellerFilter
    );
  }, [bestSellerFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / 4));
  const safePage = Math.min(page, totalPages - 1);

  const desktopProducts = useMemo(() => {
    if (showAll || bestSellerFilter !== "ALL") return filteredProducts;
    const start = safePage * 4;
    return filteredProducts.slice(start, start + 4);
  }, [filteredProducts, safePage, showAll, bestSellerFilter]);

  // Keep downstream ScrollTrigger pins accurate when section height changes
  useEffect(() => {
    const id = window.setTimeout(() => {
      refreshScrollTrigger();
    }, 60);
    return () => window.clearTimeout(id);
  }, [bestSellerFilter, showAll, safePage, refreshScrollTrigger]);

  // GSAP ScrollTrigger stagger-reveal on viewport enter
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": () => {
          const cards = section.querySelectorAll("[data-bestseller-col]");
          gsap.from(cards, {
            y: 40,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              once: true,
            },
          });
        },
        "(max-width: 767px)": () => {
          const cards = section.querySelectorAll("[data-bestseller-col]");
          gsap.from(cards, {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleFilterChange = (tab: BestSellerFilter) => {
    setBestSellerFilter(tab);
    setPage(0);
    if (tab !== "ALL") {
      setShowAll(false);
    }
    mobileRailRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  const handleToggleShopAll = () => {
    if (showAll && bestSellerFilter === "ALL") {
      setShowAll(false);
      setPage(0);
    } else {
      setBestSellerFilter("ALL");
      setShowAll(true);
      setPage(0);
    }
  };

  const scrollMobileByCard = (direction: -1 | 1) => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const firstCard = rail.firstElementChild as HTMLElement | null;
    const stride = (firstCard?.offsetWidth ?? 280) + 20;
    const currentIdx = Math.round(rail.scrollLeft / stride);
    const nextIdx = Math.max(
      0,
      Math.min(filteredProducts.length - 1, currentIdx + direction)
    );
    rail.scrollTo({ left: nextIdx * stride, behavior: "smooth" });
  };

  const handlePrev = () => {
    if (mobileRailRef.current && window.innerWidth < 768) {
      scrollMobileByCard(-1);
      return;
    }
    setShowAll(false);
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    if (mobileRailRef.current && window.innerWidth < 768) {
      scrollMobileByCard(1);
      return;
    }
    setShowAll(false);
    setPage((prev) => (prev + 1) % totalPages);
  };

  const handleQuickAdd = (id: string) => {
    addToBag(id, true);
    setJustAddedId(id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="shop"
      ref={sectionRef}
      aria-label="Best Sellers"
      className="relative w-full bg-[#0D0B09] py-24 sm:py-32 lg:py-36 px-6 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* 1. Editorial Header Row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between pb-12 sm:pb-14">
          <div>
            <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
              — MOST LOVED · 50 ML EXTRAIT
            </p>
            <h2 className="mt-4 font-serif font-normal text-[clamp(2.5rem,4.8vw,4.35rem)] leading-[1.0] tracking-[-0.015em] text-[#F3EFE6]">
              Best <span className="italic text-[#C8A96A]">Sellers</span>
            </h2>
          </div>

          {/* Right: Minimal Text-Only Category Filters + SHOP ALL */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-x-7 gap-y-4">
            <div
              role="tablist"
              aria-label="Filter best sellers by olfactory family"
              className="flex flex-wrap items-center gap-x-6 sm:gap-x-7 gap-y-3"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = bestSellerFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(tab)}
                    className={`relative pb-1.5 text-[11px] font-sans uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? "text-[#F3EFE6]"
                        : "text-[#9A9288] hover:text-[#F3EFE6]"
                    }`}
                  >
                    {tab}
                    <span
                      className={`absolute left-0 bottom-0 h-[1px] bg-[#C8A96A] transition-all duration-300 ${
                        isActive ? "w-full opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-5">
              {/* Minimal Carousel Arrows */}
              {!showAll && totalPages > 1 && (
                <div className="hidden md:flex items-center gap-2 text-sm text-[#9A9288]">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous fragrances"
                    className="px-2 py-1 hover:text-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    ←
                  </button>
                  <span className="text-[10px] font-sans tracking-[0.2em] tabular-nums text-[#9A9288]">
                    0{safePage + 1}/0{totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next fragrances"
                    className="px-2 py-1 hover:text-[#F3EFE6] transition-colors cursor-pointer"
                  >
                    →
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleToggleShopAll}
                className="border-b border-[#F3EFE6]/45 pb-1 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] transition-colors duration-300 hover:border-[#C8A96A] hover:text-[#C8A96A] cursor-pointer"
              >
                {showAll && bestSellerFilter === "ALL"
                  ? "SHOW CURATED 4"
                  : "SHOP ALL →"}
              </button>
            </div>
          </div>
        </div>

        {/* 2. Desktop: 4-Column Borderless Product Grid */}
        <div className="hidden md:grid grid-cols-4 gap-x-6 lg:gap-x-8 gap-y-14">
          {desktopProducts.map((item) => (
            <BorderlessProductCard
              key={item.id}
              item={item}
              isAdded={justAddedId === item.id}
              onQuickAdd={handleQuickAdd}
              variant="desktop"
            />
          ))}
        </div>

        {/* Mobile: Horizontal Swipe Strip */}
        <div className="md:hidden">
          <div
            ref={mobileRailRef}
            className="flex overflow-x-auto snap-x snap-mandatory gap-5 -mx-6 px-6 no-scrollbar"
          >
            {filteredProducts.map((item) => (
              <BorderlessProductCard
                key={item.id}
                item={item}
                isAdded={justAddedId === item.id}
                onQuickAdd={handleQuickAdd}
                variant="mobile"
              />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288]">
            <span>SWIPE TO BROWSE ({filteredProducts.length})</span>
            <div className="flex items-center gap-3 text-sm text-[#F3EFE6]">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Scroll fragrances left"
                className="px-2 py-1 cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Scroll fragrances right"
                className="px-2 py-1 cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
