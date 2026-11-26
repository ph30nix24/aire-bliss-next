"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SIGNATURE_STORIES } from "@/lib/fragrances";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function SignatureStory() {
  const { addToBag } = useAtelierStore();
  const { scrollTo } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": () => {
          const img0 = imageRefs.current[0];
          const img1 = imageRefs.current[1];
          const img2 = imageRefs.current[2];
          const bar = progressBarRef.current;

          if (!img0 || !img1 || !img2 || !bar) return;

          // Ensure initial clip states before scroll starts
          gsap.set(img0, { clipPath: "inset(0% 0% 0% 0%)", scale: 1 });
          gsap.set(img1, { clipPath: "inset(100% 0% 0% 0%)", scale: 1.07 });
          gsap.set(img2, { clipPath: "inset(100% 0% 0% 0%)", scale: 1.07 });
          gsap.set(bar, { scaleY: 0.333 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinEl,
              start: "top top",
              end: "+=200%",
              pin: true,
              scrub: prefersReducedMotion ? false : 1,
              anticipatePin: 1,
              onUpdate: (self) => {
                const p = self.progress;
                const nextIdx = p < 0.33 ? 0 : p < 0.67 ? 1 : 2;
                setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
              },
            },
          });

          scrollTriggerRef.current = tl.scrollTrigger ?? null;

          // Vertical progress track across the 300vh pinned window
          tl.to(bar, { scaleY: 1, ease: "none", duration: 1 }, 0);

          // First wipe: Pink Chiffon -> Oud Malaki
          tl.to(
            img1,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              ease: "power2.inOut",
              duration: 0.34,
            },
            0.22
          );

          // Second wipe: Oud Malaki -> White Oud
          tl.to(
            img2,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              scale: 1,
              ease: "power2.inOut",
              duration: 0.34,
            },
            0.58
          );
        },
        "(max-width: 767px)": () => {
          // Mobile degrades cleanly to static vertical editorial spreads
          scrollTriggerRef.current = null;
        },
      });
    }, sectionRef);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleJumpToChapter = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (!st) {
      setActiveIndex(idx);
      return;
    }
    const targetProgress = idx === 0 ? 0.02 : idx === 1 ? 0.5 : 0.94;
    const targetScroll = st.start + (st.end - st.start) * targetProgress;
    scrollTo(targetScroll);
  };

  const handleAdd = (id: string) => {
    addToBag(id, true);
    setAddedId(id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === id ? null : curr));
    }, 1500);
  };

  const activeStory = SIGNATURE_STORIES[activeIndex] ?? SIGNATURE_STORIES[0];

  return (
    <section
      id="signature-story"
      ref={sectionRef}
      className="relative w-full border-t border-[#F3EFE6]/12 bg-[#0D0B09]"
    >
      {/* DESKTOP: Pinned 50/50 Split Showcase (300vh total scroll span) */}
      <div
        ref={pinRef}
        className="hidden md:grid grid-cols-2 h-[100svh] w-full overflow-hidden border-b border-[#F3EFE6]/12"
      >
        {/* Left 50%: Full-Height Clip-Path Image Stack */}
        <div className="relative h-full w-full overflow-hidden border-r border-[#F3EFE6]/12 bg-[#161310]">
          {SIGNATURE_STORIES.map((story, idx) => (
            <div
              key={story.id}
              ref={(el) => {
                imageRefs.current[idx] = el;
              }}
              className="absolute inset-0 h-full w-full will-change-transform"
              style={{
                zIndex: idx + 1,
                clipPath:
                  idx === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
              }}
            >
              <Image
                src={story.featuredImage}
                alt={`${story.name} — ${story.subtitle}`}
                fill
                sizes="50vw"
                className="object-cover object-[62%_center]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B09]/70 via-transparent to-[#0D0B09]/25"
              />
              <div className="absolute bottom-8 left-10 z-10">
                <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                  EDITION {story.index} / 03
                </p>
                <p className="mt-1 font-serif italic text-2xl text-[#F3EFE6]">
                  {story.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right 50%: Synced Fragrance Narrative + Vertical Progress Bar */}
        <div className="relative flex h-full w-full items-center bg-[#0D0B09] px-10 lg:px-16 xl:px-20">
          <div className="flex w-full items-stretch gap-10 lg:gap-12">
            {/* Vertical Progress Track & Interactive Chapter Index */}
            <div className="flex flex-col items-center justify-between py-2 shrink-0">
              <div className="flex flex-col gap-3">
                {SIGNATURE_STORIES.map((story, idx) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => handleJumpToChapter(idx)}
                    aria-label={`View ${story.name}`}
                    className={`text-[10px] font-sans tracking-[0.22em] transition-colors cursor-pointer ${
                      activeIndex === idx
                        ? "text-[#C8A96A]"
                        : "text-[#9A9288] hover:text-[#F3EFE6]"
                    }`}
                  >
                    {story.index}
                  </button>
                ))}
              </div>

              <div className="relative my-6 w-[1px] flex-1 min-h-[120px] bg-[#F3EFE6]/12 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="absolute inset-x-0 top-0 h-full w-full origin-top bg-[#C8A96A] will-change-transform"
                />
              </div>

              <span className="text-[10px] font-sans tracking-[0.2em] text-[#9A9288] [writing-mode:vertical-rl] rotate-180">
                SIGNATURE STUDY
              </span>
            </div>

            {/* Active Story Copy */}
            <div className="flex-1 flex flex-col justify-between py-4 max-w-[520px]">
              <div>
                <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                  02 / PINNED SHOWCASE — {activeStory.subtitle}
                </p>

                <h2 className="mt-4 font-serif font-normal text-[clamp(2.6rem,4.5vw,4.2rem)] leading-[1.0] tracking-[-0.015em] text-[#F3EFE6]">
                  {activeStory.name}
                </h2>

                <p className="mt-2 text-[11px] font-sans uppercase tracking-[0.2em] text-[#9A9288]">
                  {activeStory.family} · {activeStory.volume}
                </p>

                <p className="mt-6 text-[15px] font-light leading-relaxed text-[#F3EFE6]/82 min-h-[78px]">
                  {activeStory.story}
                </p>
              </div>

              {/* Olfactory Pyramid Hairline Ledger */}
              <div className="my-8 border-t border-[#F3EFE6]/12">
                <div className="grid grid-cols-12 border-b border-[#F3EFE6]/12 py-3.5 items-baseline">
                  <span className="col-span-3 text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                    TOP
                  </span>
                  <span className="col-span-9 text-xs sm:text-[13px] font-light text-[#F3EFE6]/90">
                    {activeStory.notes.top}
                  </span>
                </div>
                <div className="grid grid-cols-12 border-b border-[#F3EFE6]/12 py-3.5 items-baseline">
                  <span className="col-span-3 text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                    HEART
                  </span>
                  <span className="col-span-9 text-xs sm:text-[13px] font-light text-[#F3EFE6]/90">
                    {activeStory.notes.heart}
                  </span>
                </div>
                <div className="grid grid-cols-12 border-b border-[#F3EFE6]/12 py-3.5 items-baseline">
                  <span className="col-span-3 text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                    BASE
                  </span>
                  <span className="col-span-9 text-xs sm:text-[13px] font-light text-[#F3EFE6]/90">
                    {activeStory.notes.base}
                  </span>
                </div>
              </div>

              {/* Action Row */}
              <div className="flex items-center justify-between gap-6">
                <div>
                  <span className="block text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288]">
                    EXTRAIT EDITION
                  </span>
                  <span className="font-serif text-2xl text-[#F3EFE6] tabular-nums">
                    ₹{activeStory.price}
                  </span>
                </div>

                <div className="flex items-center gap-5">
                  <Link
                    href={`/product/${activeStory.id}`}
                    className="border-b border-[#F3EFE6]/45 pb-1 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors duration-300"
                  >
                    VIEW EDITION
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleAdd(activeStory.id)}
                    className="rounded-none bg-[#F3EFE6] px-7 py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] hover:bg-[#C8A96A] transition-colors duration-300 cursor-pointer"
                  >
                    {addedId === activeStory.id
                      ? "ADDED TO BAG ✓"
                      : "ADD TO BAG →"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE: Clean Vertical Editorial Stack (< 768px) */}
      <div className="md:hidden divide-y divide-[#F3EFE6]/12 border-b border-[#F3EFE6]/12">
        <div className="px-6 py-12">
          <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
            02 / PINNED SHOWCASE
          </p>
          <h2 className="mt-3 font-serif font-normal text-4xl leading-tight text-[#F3EFE6]">
            Signature{" "}
            <span className="italic text-[#C8A96A]">Triptych</span>
          </h2>
        </div>

        {SIGNATURE_STORIES.map((story) => (
          <article key={story.id} className="bg-[#0D0B09]">
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#F3EFE6]/12 bg-[#161310]">
              <Image
                src={story.featuredImage}
                alt={story.name}
                fill
                sizes="100vw"
                className="object-cover object-[62%_center]"
              />
            </div>

            <div className="px-6 py-9">
              <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
                {story.index} · {story.subtitle}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#F3EFE6]">
                {story.name}
              </h3>
              <p className="mt-1 text-[11px] font-sans uppercase tracking-[0.18em] text-[#9A9288]">
                {story.family} · {story.volume}
              </p>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#F3EFE6]/80">
                {story.story}
              </p>

              <div className="mt-6 border-t border-[#F3EFE6]/12 text-xs">
                <div className="flex justify-between gap-4 border-b border-[#F3EFE6]/12 py-3">
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C8A96A] shrink-0">
                    TOP
                  </span>
                  <span className="text-right text-[#F3EFE6]/85">
                    {story.notes.top}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#F3EFE6]/12 py-3">
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C8A96A] shrink-0">
                    HEART
                  </span>
                  <span className="text-right text-[#F3EFE6]/85">
                    {story.notes.heart}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#F3EFE6]/12 py-3">
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C8A96A] shrink-0">
                    BASE
                  </span>
                  <span className="text-right text-[#F3EFE6]/85">
                    {story.notes.base}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4">
                <span className="font-serif text-2xl text-[#F3EFE6] tabular-nums">
                  ₹{story.price}
                </span>
                <div className="flex items-center gap-4">
                  <Link
                    href={`/product/${story.id}`}
                    className="border-b border-[#F3EFE6]/45 pb-1 text-[10px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6]"
                  >
                    DETAILS
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleAdd(story.id)}
                    className="rounded-none bg-[#F3EFE6] px-6 py-3.5 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] cursor-pointer"
                  >
                    {addedId === story.id ? "ADDED ✓" : "ADD TO BAG"}
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
