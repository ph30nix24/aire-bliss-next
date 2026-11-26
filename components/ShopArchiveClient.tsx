"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { Check, ChevronDown, Heart, SlidersHorizontal, X } from "lucide-react";
import {
  SHOP_ARCHIVE_PRODUCTS,
  type ArchiveAvailability,
  type ArchiveCategory,
  type ArchiveGender,
  type ArchiveOlfactoryNote,
} from "@/lib/fragrances";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

type SortOption = "featured" | "price-asc" | "price-desc";

const CATEGORY_TABS: ArchiveCategory[] = [
  "ALL",
  "PERFUMES",
  "ATTARS",
  "ROOM FRAGRANCES",
];

const GENDER_OPTIONS: ArchiveGender[] = ["Men", "Women", "Unisex"];
const NOTE_OPTIONS: ArchiveOlfactoryNote[] = [
  "Floral",
  "Woody",
  "Oriental",
  "Fresh",
  "Smoky",
];
const AVAILABILITY_OPTIONS: ArchiveAvailability[] = [
  "In Stock",
  "Out of Stock",
];

const SORT_LABELS: Record<SortOption, string> = {
  featured: "FEATURED",
  "price-asc": "PRICE: LOW TO HIGH",
  "price-desc": "PRICE: HIGH TO LOW",
};

const MIN_PRICE = 80;
const MAX_PRICE = 1500;

interface FilterState {
  genders: ArchiveGender[];
  notes: ArchiveOlfactoryNote[];
  maxPrice: number;
  availability: ArchiveAvailability[];
}

const DEFAULT_FILTERS: FilterState = {
  genders: [],
  notes: [],
  maxPrice: MAX_PRICE,
  availability: [],
};

export function ShopArchiveClient() {
  const { addToBag, wishlistIds, toggleWishlist } = useAtelierStore();
  const { refreshScrollTrigger } = useSmoothScroll();

  const gridRef = useRef<HTMLDivElement>(null);
  const sortMenuRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>("ALL");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [sortOpen, setSortOpen] = useState(false);

  const [appliedFilters, setAppliedFilters] =
    useState<FilterState>(DEFAULT_FILTERS);
  const [draftFilters, setDraftFilters] =
    useState<FilterState>(DEFAULT_FILTERS);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const activeFilterCount = useMemo(() => {
    return (
      appliedFilters.genders.length +
      appliedFilters.notes.length +
      appliedFilters.availability.length +
      (appliedFilters.maxPrice < MAX_PRICE ? 1 : 0)
    );
  }, [appliedFilters]);

  const filteredProducts = useMemo(() => {
    const matches = SHOP_ARCHIVE_PRODUCTS.filter((item) => {
      if (activeCategory !== "ALL" && item.category !== activeCategory) {
        return false;
      }
      if (
        appliedFilters.genders.length > 0 &&
        !appliedFilters.genders.includes(item.gender)
      ) {
        return false;
      }
      if (
        appliedFilters.notes.length > 0 &&
        !appliedFilters.notes.some((note) =>
          item.olfactoryNotes.includes(note)
        )
      ) {
        return false;
      }
      if (item.price > appliedFilters.maxPrice) {
        return false;
      }
      if (appliedFilters.availability.length > 0) {
        const label: ArchiveAvailability = item.inStock
          ? "In Stock"
          : "Out of Stock";
        if (!appliedFilters.availability.includes(label)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...matches];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return sorted;
  }, [activeCategory, appliedFilters, sortBy]);

  // Smooth GSAP stagger transition whenever the filtered/sorted grid updates
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const timer = window.setTimeout(() => {
      refreshScrollTrigger();
    }, 80);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll("[data-archive-card]");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "transform,opacity",
            overwrite: "auto",
          }
        );
      }
    }, gridRef);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [activeCategory, appliedFilters, sortBy, refreshScrollTrigger]);

  // Close sort menu on outside click & Escape
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        sortMenuRef.current &&
        !sortMenuRef.current.contains(e.target as Node)
      ) {
        setSortOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSortOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const openFilterDrawer = () => {
    setDraftFilters(appliedFilters);
    setDrawerOpen(true);
  };

  const toggleDraftGender = (gender: ArchiveGender) => {
    setDraftFilters((prev) => ({
      ...prev,
      genders: prev.genders.includes(gender)
        ? prev.genders.filter((g) => g !== gender)
        : [...prev.genders, gender],
    }));
  };

  const toggleDraftNote = (note: ArchiveOlfactoryNote) => {
    setDraftFilters((prev) => ({
      ...prev,
      notes: prev.notes.includes(note)
        ? prev.notes.filter((n) => n !== note)
        : [...prev.notes, note],
    }));
  };

  const toggleDraftAvailability = (status: ArchiveAvailability) => {
    setDraftFilters((prev) => ({
      ...prev,
      availability: prev.availability.includes(status)
        ? prev.availability.filter((s) => s !== status)
        : [...prev.availability, status],
    }));
  };

  const handleApplyFilters = () => {
    setAppliedFilters(draftFilters);
    setDrawerOpen(false);
  };

  const handleClearAll = () => {
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setActiveCategory("ALL");
  };

  const handleQuickAdd = (id: string, price: number) => {
    addToBag(id, true, { unitPrice: price });
    setJustAddedId(id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === id ? null : curr));
    }, 1500);
  };

  const hasActiveChips = activeFilterCount > 0 || activeCategory !== "ALL";

  return (
    <div className="bg-[#0D0B09] text-[#F3EFE6]">
      {/* 1. EDITORIAL ARCHIVE HEADER (45vh) */}
      <section
        aria-label="Collection Archive Header"
        className="relative w-full h-[45svh] min-h-[360px] max-h-[520px] overflow-hidden bg-[#0D0B09] flex items-end"
      >
        {/* Desktop Background */}
        <div className="hidden md:block absolute inset-0">
          <Image
            src="/shop/shopBg.webp"
            alt="Aire Bliss luxury fragrance collection"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Mobile Background */}
        <div className="block md:hidden absolute inset-0">
          <Image
            src="/shop/shopMobBg.webp"
            alt="Aire Bliss luxury fragrance collection"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Deep #0D0B09 Vignettes Melting Into Page Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0B09]/92 via-[#0D0B09]/65 to-[#0D0B09]/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0D0B09]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0D0B09] via-[#0D0B09]/55 to-transparent"
        />

        {/* Editorial Header Copy */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-10 sm:pb-12 pt-24">
          <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
            — THE ARCHIVE · FULL WARDROBE
          </p>
          <h1 className="mt-3 font-serif font-normal text-[clamp(2.5rem,5vw,4.4rem)] leading-[1.02] tracking-[-0.02em] text-[#F3EFE6]">
            The Complete{" "}
            <span className="italic text-[#C8A96A]">Collection</span>
          </h1>
          <p className="mt-4 max-w-[560px] text-sm sm:text-[15px] font-light leading-relaxed text-[#F3EFE6]/78">
            Discover the olfactory masterpieces of the Aire Bliss atelier—small-batch
            extraits, attars, and room fragrances.
          </p>
        </div>
      </section>

      {/* 2. STICKY HORIZONTAL FILTER BAR */}
      <div className="sticky top-[72px] z-30 bg-[#0D0B09]/90 backdrop-blur-md border-y border-[#F3EFE6]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-4 pb-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Left: Text-Only Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab)}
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

          {/* Right: Filters Drawer Trigger, Product Count & Sort Dropdown */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4 sm:gap-6">
            <button
              type="button"
              onClick={openFilterDrawer}
              aria-expanded={drawerOpen}
              className="flex items-center gap-2 rounded-none border border-[#F3EFE6]/20 px-4 py-2 text-[10px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.35} />
              <span>
                {activeFilterCount > 0
                  ? `FILTERS (${activeFilterCount})`
                  : "FILTERS"}
              </span>
            </button>

            <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288] tabular-nums">
              SHOWING {String(filteredProducts.length).padStart(2, "0")}{" "}
              {filteredProducts.length === 1 ? "EDITION" : "EDITIONS"}
            </span>

            {/* Custom Architectural Sort Dropdown */}
            <div ref={sortMenuRef} className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={sortOpen}
                onClick={() => setSortOpen((prev) => !prev)}
                className="flex items-center gap-2 border-b border-[#F3EFE6]/25 pb-1 text-[10px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
              >
                <span>SORT BY: {SORT_LABELS[sortBy]}</span>
                <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.35} />
              </button>

              {sortOpen && (
                <div
                  role="listbox"
                  aria-label="Sort products"
                  className="absolute right-0 mt-2 w-52 rounded-none border border-[#F3EFE6]/15 bg-[#12100E] z-40"
                >
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      role="option"
                      aria-selected={sortBy === option}
                      onClick={() => {
                        setSortBy(option);
                        setSortOpen(false);
                      }}
                      className={`block w-full px-4 py-3 text-left text-[10px] font-sans uppercase tracking-[0.2em] border-b last:border-b-0 border-[#F3EFE6]/10 transition-colors cursor-pointer ${
                        sortBy === option
                          ? "bg-[#161310] text-[#C8A96A]"
                          : "text-[#F3EFE6]/85 hover:bg-[#161310] hover:text-[#F3EFE6]"
                      }`}
                    >
                      {SORT_LABELS[option]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ACTIVE FILTER STRIP */}
      {hasActiveChips && (
        <div className="border-b border-[#F3EFE6]/10 bg-[#0D0B09]">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-3.5 flex flex-wrap items-center gap-2.5">
            {activeCategory !== "ALL" && (
              <button
                type="button"
                onClick={() => setActiveCategory("ALL")}
                className="inline-flex items-center gap-2 rounded-none border border-[#F3EFE6]/20 px-3 py-1.5 text-[10px] font-sans uppercase tracking-[0.18em] text-[#F3EFE6] hover:border-[#C8A96A] cursor-pointer"
              >
                <span>{activeCategory}</span>
                <span aria-hidden="true">×</span>
              </button>
            )}

            {appliedFilters.genders.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() =>
                  setAppliedFilters((prev) => ({
                    ...prev,
                    genders: prev.genders.filter((x) => x !== g),
                  }))
                }
                className="inline-flex items-center gap-2 rounded-none border border-[#F3EFE6]/20 px-3 py-1.5 text-[10px] font-sans uppercase tracking-[0.18em] text-[#F3EFE6] hover:border-[#C8A96A] cursor-pointer"
              >
                <span>{g.toUpperCase()}</span>
                <span aria-hidden="true">×</span>
              </button>
            ))}

            {appliedFilters.notes.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() =>
                  setAppliedFilters((prev) => ({
                    ...prev,
                    notes: prev.notes.filter((x) => x !== n),
                  }))
                }
                className="inline-flex items-center gap-2 rounded-none border border-[#F3EFE6]/20 px-3 py-1.5 text-[10px] font-sans uppercase tracking-[0.18em] text-[#F3EFE6] hover:border-[#C8A96A] cursor-pointer"
              >
                <span>{n.toUpperCase()}</span>
                <span aria-hidden="true">×</span>
              </button>
            ))}

            {appliedFilters.maxPrice < MAX_PRICE && (
              <button
                type="button"
                onClick={() =>
                  setAppliedFilters((prev) => ({
                    ...prev,
                    maxPrice: MAX_PRICE,
                  }))
                }
                className="inline-flex items-center gap-2 rounded-none border border-[#F3EFE6]/20 px-3 py-1.5 text-[10px] font-sans uppercase tracking-[0.18em] text-[#F3EFE6] hover:border-[#C8A96A] cursor-pointer"
              >
                <span>UP TO ₹{appliedFilters.maxPrice}</span>
                <span aria-hidden="true">×</span>
              </button>
            )}

            {appliedFilters.availability.map((av) => (
              <button
                key={av}
                type="button"
                onClick={() =>
                  setAppliedFilters((prev) => ({
                    ...prev,
                    availability: prev.availability.filter((x) => x !== av),
                  }))
                }
                className="inline-flex items-center gap-2 rounded-none border border-[#F3EFE6]/20 px-3 py-1.5 text-[10px] font-sans uppercase tracking-[0.18em] text-[#F3EFE6] hover:border-[#C8A96A] cursor-pointer"
              >
                <span>{av.toUpperCase()}</span>
                <span aria-hidden="true">×</span>
              </button>
            ))}

            <button
              type="button"
              onClick={handleClearAll}
              className="ml-2 border-b border-[#C8A96A]/60 pb-0.5 text-[10px] font-sans uppercase tracking-[0.2em] text-[#C8A96A] hover:text-[#F3EFE6] hover:border-[#F3EFE6] cursor-pointer"
            >
              CLEAR ALL
            </button>
          </div>
        </div>
      )}

      {/* 3. FULL-WIDTH 4-COLUMN BORDERLESS PRODUCT GRID */}
      <section
        aria-label="Archive Products"
        className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-24 border-b border-[#F3EFE6]/12"
      >
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
              ARCHIVE FILTER RESULT
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-normal text-[#F3EFE6]">
              No fragrances match your selection
            </h2>
            <p className="mt-3 text-sm font-light text-[#9A9288]">
              Adjust your olfactory notes, availability, or price ceiling to
              explore the full wardrobe.
            </p>
            <button
              type="button"
              onClick={handleClearAll}
              className="mt-8 rounded-none bg-[#F3EFE6] px-7 py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] hover:bg-[#C8A96A] transition-colors cursor-pointer"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14"
          >
            {filteredProducts.map((item, idx) => {
              const isAdded = justAddedId === item.id;
              const isWishlisted = wishlistIds.includes(item.id);
              const displayIdx = String(idx + 1).padStart(2, "0");

              return (
                <article
                  key={item.id}
                  data-archive-card
                  className="group flex flex-col"
                >
                  {/* Borderless Aspect-[3/4] Studio Photo */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#12100E]">
                    <Link
                      href={`/product/${item.id}`}
                      aria-label={`View ${item.name}`}
                      className="block relative h-full w-full"
                    >
                      <Image
                        src={item.image}
                        alt={`${item.name} — ${item.category}`}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                        className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B09]/75 via-transparent to-[#0D0B09]/45"
                      />

                      {/* Subtle Top-Left Index */}
                      <span className="pointer-events-none absolute top-3.5 left-4 z-10 text-[10px] font-sans uppercase tracking-[0.22em] text-[#F3EFE6]/85 tabular-nums">
                        {displayIdx}
                      </span>
                    </Link>

                    {/* Minimal Monochrome Wishlist Icon (Top-Right, Soft Hover Reveal) */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item.id)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${item.name} from wishlist`
                          : `Save ${item.name} to wishlist`
                      }
                      className={`absolute top-3 right-3 z-20 p-2 transition-opacity duration-300 cursor-pointer ${
                        isWishlisted
                          ? "opacity-100 text-[#C8A96A]"
                          : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100 text-[#F3EFE6]/85 hover:text-[#F3EFE6]"
                      }`}
                    >
                      <Heart
                        className="h-4 w-4"
                        strokeWidth={1.35}
                        style={
                          isWishlisted ? { fill: "currentColor" } : undefined
                        }
                      />
                    </button>

                    {/* Slide-Up Flush Ivory Quick Add Bar */}
                    {item.inStock ? (
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item.id, item.price)}
                        className="absolute inset-x-0 bottom-0 z-20 rounded-none bg-[#F3EFE6] py-3.5 text-[10px] font-sans font-medium uppercase tracking-[0.22em] text-[#0D0B09] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 hover:bg-[#C8A96A] cursor-pointer"
                      >
                        {isAdded
                          ? "ADDED TO BAG ✓"
                          : `QUICK ADD — ₹${item.price}`}
                      </button>
                    ) : (
                      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-[#F3EFE6]/12 bg-[#161310]/95 py-3 text-center text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                        OUT OF STOCK
                      </div>
                    )}
                  </div>

                  {/* Clean Metadata Below */}
                  <Link href={`/product/${item.id}`} className="block pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h2 className="font-serif text-[22px] font-normal leading-tight text-[#F3EFE6] transition-colors duration-300 group-hover:text-[#C8A96A]">
                        {item.name}
                      </h2>
                      <div className="flex items-baseline gap-2 shrink-0 tabular-nums">
                        <span className="font-serif text-lg text-[#F3EFE6]">
                          ₹{item.price}
                        </span>
                        <span className="font-serif text-sm text-[#9A9288] line-through">
                          ₹{item.compareAtPrice}
                        </span>
                      </div>
                    </div>
                    <p className="mt-1.5 text-[10px] font-sans uppercase tracking-[0.18em] text-[#9A9288] truncate">
                      {item.notesLine}
                    </p>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* SLIDE-OVER FILTER DRAWER (Portaled above main & navbar stacking contexts) */}
      {drawerOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex justify-end bg-[#0D0B09]/75 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Filter collection"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative flex h-full w-full max-w-md flex-col justify-between border-l border-[#F3EFE6]/10 bg-[#12100E] text-[#F3EFE6] overflow-y-auto"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#F3EFE6]/10 px-7 py-6">
                <div>
                  <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                    ATELIER ARCHIVE
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-normal text-[#F3EFE6]">
                    Refine Wardrobe
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close filter drawer"
                  className="p-2 border border-[#F3EFE6]/15 text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.35} />
                </button>
              </div>

              {/* Hairline-Separated Filter Groups */}
              <div className="divide-y divide-[#F3EFE6]/10 px-7">
                {/* 1. Gender */}
                <div className="py-6">
                  <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                    GENDER
                  </p>
                  <div className="mt-4 space-y-3">
                    {GENDER_OPTIONS.map((gender) => {
                      const checked = draftFilters.genders.includes(gender);
                      return (
                        <button
                          key={gender}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleDraftGender(gender)}
                          className="flex w-full items-center gap-3.5 text-left text-xs font-sans uppercase tracking-[0.18em] text-[#F3EFE6] hover:text-[#C8A96A] transition-colors cursor-pointer"
                        >
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-none border transition-colors ${
                              checked
                                ? "border-[#C8A96A] bg-[#C8A96A] text-[#0D0B09]"
                                : "border-[#F3EFE6]/30 bg-transparent"
                            }`}
                          >
                            {checked && (
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            )}
                          </span>
                          <span>{gender}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Olfactory Notes */}
                <div className="py-6">
                  <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                    OLFACTORY NOTES
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {NOTE_OPTIONS.map((note) => {
                      const active = draftFilters.notes.includes(note);
                      return (
                        <button
                          key={note}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleDraftNote(note)}
                          className={`rounded-none border px-3.5 py-2 text-[10px] font-sans uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                            active
                              ? "border-[#C8A96A] bg-[#161310] text-[#F3EFE6]"
                              : "border-[#F3EFE6]/15 bg-transparent text-[#9A9288] hover:border-[#F3EFE6]/35 hover:text-[#F3EFE6]"
                          }`}
                        >
                          {note}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Price Range */}
                <div className="py-6">
                  <div className="flex items-baseline justify-between">
                    <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                      PRICE RANGE
                    </p>
                    <p className="font-serif text-lg text-[#F3EFE6] tabular-nums">
                      ₹{MIN_PRICE} — ₹{draftFilters.maxPrice.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="mt-5">
                    <label htmlFor="archive-price-range" className="sr-only">
                      Maximum price in rupees
                    </label>
                    <input
                      id="archive-price-range"
                      type="range"
                      min={MIN_PRICE}
                      max={MAX_PRICE}
                      step={10}
                      value={draftFilters.maxPrice}
                      onChange={(e) =>
                        setDraftFilters((prev) => ({
                          ...prev,
                          maxPrice: Number(e.target.value),
                        }))
                      }
                      className="atelier-range"
                    />
                    <div className="mt-2 flex justify-between text-[10px] font-sans uppercase tracking-[0.18em] text-[#9A9288] tabular-nums">
                      <span>₹{MIN_PRICE}</span>
                      <span>₹1,500</span>
                    </div>
                  </div>
                </div>

                {/* 4. Availability */}
                <div className="py-6">
                  <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                    AVAILABILITY
                  </p>
                  <div className="mt-4 space-y-3">
                    {AVAILABILITY_OPTIONS.map((status) => {
                      const checked =
                        draftFilters.availability.includes(status);
                      return (
                        <button
                          key={status}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleDraftAvailability(status)}
                          className="flex w-full items-center gap-3.5 text-left text-xs font-sans uppercase tracking-[0.18em] text-[#F3EFE6] hover:text-[#C8A96A] transition-colors cursor-pointer"
                        >
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-none border transition-colors ${
                              checked
                                ? "border-[#C8A96A] bg-[#C8A96A] text-[#0D0B09]"
                                : "border-[#F3EFE6]/30 bg-transparent"
                            }`}
                          >
                            {checked && (
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            )}
                          </span>
                          <span>{status}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Drawer Footer */}
            <div className="sticky bottom-0 flex items-center justify-between gap-5 border-t border-[#F3EFE6]/10 bg-[#12100E] px-7 py-5">
              <button
                type="button"
                onClick={handleClearAll}
                className="border-b border-transparent pb-0.5 text-[11px] font-sans uppercase tracking-[0.2em] text-[#9A9288] hover:border-[#F3EFE6]/50 hover:text-[#F3EFE6] transition-colors cursor-pointer"
              >
                CLEAR ALL
              </button>
              <button
                type="button"
                onClick={handleApplyFilters}
                className="flex-1 rounded-none bg-[#F3EFE6] py-3.5 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] hover:bg-[#C8A96A] transition-colors cursor-pointer"
              >
                APPLY FILTERS
              </button>
            </div>
          </aside>
        </div>,
          document.body
        )}
    </div>
  );
}
