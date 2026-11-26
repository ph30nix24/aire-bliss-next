"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OLFACTORY_CHAPTERS, type BestSellerFilter, type CollectionChapterId } from "@/lib/fragrances";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_TO_FILTER: Record<Exclude<CollectionChapterId, "all">, BestSellerFilter> = {
  "for-him": "WOODY & OUD",
  "for-her": "FLORAL",
  home: "WOODY & OUD",
};

export function Collections() {
  const { setActiveChapter, setBestSellerFilter } = useAtelierStore();
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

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
          const panels = section.querySelectorAll("[data-chapter-panel]");
          gsap.from(panels, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          });
        },
        "(max-width: 767px)": () => {
          const panels = section.querySelectorAll("[data-chapter-panel]");
          gsap.from(panels, {
            y: 20,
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

  const handleExplore = (
    chapterId: Exclude<CollectionChapterId, "all">
  ) => {
    setActiveChapter(chapterId);
    setBestSellerFilter(CHAPTER_TO_FILTER[chapterId]);
    scrollTo("#shop", -20);
  };

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative w-full bg-[#0D0B09]"
    >
      {/* Editorial Band Header */}
      <div className="border-b border-[#F3EFE6]/12 px-6 sm:px-10 lg:px-14 py-14 sm:py-16">
        <div className="mx-auto max-w-[1440px] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
              03 / OLFACTORY CHAPTERS
            </p>
            <h2 className="mt-3 font-serif font-normal text-[clamp(2.3rem,4.5vw,3.85rem)] leading-[1.02] tracking-[-0.015em] text-[#F3EFE6]">
              Three Worlds of{" "}
              <span className="italic text-[#C8A96A]">Atmosphere</span>
            </h2>
          </div>

          <p className="max-w-[380px] text-xs sm:text-[13px] font-light leading-relaxed text-[#9A9288]">
            Hover each olfactory chapter to examine the composition, or enter
            the archive filtered to that wardrobe.
          </p>
        </div>
      </div>

      {/* 3-Column Vertical Split (85vh Desktop) */}
      <div
        onMouseLeave={() => setHoveredIdx(null)}
        className="flex flex-col md:flex-row w-full md:h-[85vh] md:min-h-[540px] md:max-h-[820px] border-b border-[#F3EFE6]/12"
      >
        {OLFACTORY_CHAPTERS.map((chapter, idx) => {
          const isHovered = hoveredIdx === idx;
          const hasHover = hoveredIdx !== null;

          const flexClass = isHovered
            ? "md:flex-[1.55]"
            : hasHover
              ? "md:flex-[0.725]"
              : "md:flex-[1]";

          return (
            <div
              key={chapter.id}
              data-chapter-panel
              onMouseEnter={() => setHoveredIdx(idx)}
              className={`group relative min-h-[420px] md:min-h-0 flex-1 ${flexClass} overflow-hidden border-b md:border-b-0 md:border-r last:border-b-0 last:md:border-r-0 border-[#F3EFE6]/12 transition-[flex] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]`}
            >
              {/* Background Image with Smooth Hover Scale */}
              <div
                className={`absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isHovered ? "scale-[1.06]" : "scale-100"
                }`}
              >
                <Image
                  src={chapter.image}
                  alt={chapter.title}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Architectural Vignette */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 bg-gradient-to-t from-[#0D0B09]/95 via-[#0D0B09]/70 to-[#0D0B09]/45 ${
                  hasHover && !isHovered ? "opacity-95" : "opacity-85"
                }`}
              />

              {/* Top Index Strip */}
              <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-9 lg:p-11">
                <div className="flex items-center justify-between border-b border-[#F3EFE6]/15 pb-4">
                  <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                    {chapter.kicker}
                  </span>
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6]/70">
                    {chapter.scentsCount}
                  </span>
                </div>

                {/* Bottom Content Block */}
                <div>
                  <h3 className="font-serif font-normal text-[clamp(1.65rem,2.4vw,2.35rem)] leading-[1.08] tracking-[0.01em] text-[#F3EFE6]">
                    {chapter.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-[13px] font-light text-[#F3EFE6]/75 max-w-[340px]">
                    {chapter.subtitle}
                  </p>

                  {/* Revealed Description + CTA on Desktop Hover / Always Visible on Mobile */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isHovered
                        ? "md:max-h-40 md:opacity-100 md:mt-5"
                        : "md:max-h-0 md:opacity-0 md:mt-0"
                    } mt-5 max-h-40 opacity-100`}
                  >
                    <p className="text-xs leading-relaxed text-[#9A9288] max-w-[340px]">
                      {chapter.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => handleExplore(chapter.id)}
                      className={`inline-flex items-center gap-3 border-b pb-1.5 text-[11px] font-sans uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                        isHovered
                          ? "border-[#C8A96A] text-[#C8A96A]"
                          : "border-[#F3EFE6]/45 text-[#F3EFE6] md:opacity-80 group-hover:opacity-100"
                      }`}
                    >
                      <span>EXPLORE CHAPTER →</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
