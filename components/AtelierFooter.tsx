"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useAtelierStore } from "@/components/AtelierStoreProvider";

gsap.registerPlugin(ScrollTrigger);

export function AtelierPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    if (!section || !imageWrap) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 768px)": () => {
          const img = imageWrap.querySelector("img");
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.08, yPercent: -3 },
              {
                scale: 1,
                yPercent: 3,
                ease: "none",
                scrollTrigger: {
                  trigger: imageWrap,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              }
            );
          }

          const quoteItems = section.querySelectorAll("[data-atelier-reveal]");
          gsap.from(quoteItems, {
            y: 26,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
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
          const quoteItems = section.querySelectorAll("[data-atelier-reveal]");
          gsap.from(quoteItems, {
            y: 18,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#0D0B09] border-b border-[#F3EFE6]/12 py-24 sm:py-32 lg:py-40 px-6 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Columns: Pull-Quote & Provenance Specs */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p
                data-atelier-reveal
                className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]"
              >
                04 / THE ATELIER PHILOSOPHY
              </p>

              <blockquote
                data-atelier-reveal
                className="mt-7 font-serif font-normal text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.16] tracking-[-0.01em] text-[#F3EFE6]"
              >
                “Perfume is the quietest architecture we inhabit —{" "}
                <span className="italic text-[#C8A96A]">
                  small-batch Indian botanicals
                </span>{" "}
                macerated until smoke, petal, and amber speak as one.”
              </blockquote>

              <p
                data-atelier-reveal
                className="mt-7 text-[15px] font-light leading-relaxed text-[#9A9288]"
              >
                Born in India, every Aire Bliss flacon is compounded at 25%
                extrait oil concentration and rested for forty-two days in dark
                glass before bottling. No synthetics for noise; only dense,
                skin-true resonance from morning light through midnight.
              </p>
            </div>

            {/* Editorial Hairline Specification Ledger */}
            <div
              data-atelier-reveal
              className="mt-12 border-t border-[#F3EFE6]/12"
            >
              <div className="flex items-baseline justify-between border-b border-[#F3EFE6]/12 py-4">
                <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                  CONCENTRATION
                </span>
                <span className="font-serif text-lg text-[#F3EFE6]">
                  25% Extrait de Parfum
                </span>
              </div>
              <div className="flex items-baseline justify-between border-b border-[#F3EFE6]/12 py-4">
                <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                  MATURATION
                </span>
                <span className="font-serif text-lg text-[#F3EFE6]">
                  42-Day Cold Maceration
                </span>
              </div>
              <div className="flex items-baseline justify-between border-b border-[#F3EFE6]/12 py-4">
                <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
                  ORIGIN
                </span>
                <span className="font-serif text-lg text-[#C8A96A] italic">
                  Hand-Poured in India
                </span>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Asymmetric Editorial Still-Life Frame */}
          <div className="lg:col-span-7 lg:pt-6">
            <div
              ref={imageWrapRef}
              className="relative aspect-[16/9] sm:aspect-[2/1] w-full overflow-hidden rounded-none border border-[#F3EFE6]/12 bg-[#161310]"
            >
              <Image
                src="/brandValue.webp"
                alt="Aire Bliss luxury fragrance bottles arranged on dark marble"
                fill
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover object-center will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B09]/45 via-transparent to-transparent"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288]">
              <span>PLATE IV — THE COMPLETE ATELIER WARDROBE</span>
              <span>KANNAUJ BOTANICALS · MUMBAI COMPOUNDING</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AtelierFooter() {
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const router = useRouter();
  const { setActiveChapter, setBestSellerFilter } = useAtelierStore();

  const navigateTarget = (target: string, offset = -20) => {
    if (pathname !== "/") {
      router.push(target === "#hero" ? "/" : `/${target}`);
      return;
    }
    scrollTo(target, offset);
  };
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Trigger relative to the preceding <main> so sticky positioning does not skew measurements
    const revealTrigger = footer.previousElementSibling ?? footer;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        "(min-width: 1024px)": () => {
          gsap.fromTo(
            wordmark,
            { yPercent: 22, opacity: 0.35 },
            {
              yPercent: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: revealTrigger,
                start: "bottom bottom",
                end: () => `+=${footer.offsetHeight}`,
                scrub: 1,
              },
            }
          );
        },
        "(max-width: 1023px)": () => {
          gsap.set(wordmark, { yPercent: 0, opacity: 1 });
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-0 w-full bg-[#161310] text-[#F3EFE6] border-t border-[#F3EFE6]/12 [@media(min-width:1024px)_and_(min-height:680px)]:sticky [@media(min-width:1024px)_and_(min-height:680px)]:bottom-0"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-14 sm:pt-16 pb-6">
        {/* Upper Editorial Navigation & Newsletter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#F3EFE6]/12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Aire Bliss emblem"
                width={26}
                height={26}
                className="h-6 w-6 object-contain"
              />
              <span className="font-serif text-xl tracking-[0.04em] text-[#F3EFE6]">
                Aire Bliss
              </span>
            </div>
            <p className="mt-4 max-w-[300px] text-xs font-light leading-relaxed text-[#9A9288]">
              A contemporary Indian fine fragrance house dedicated to high-oil
              extrait formulations with unmistakable permanence.
            </p>
            <p className="mt-5 text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
              MUMBAI · KANNAUJ · NEW DELHI
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5 text-[11px] font-sans uppercase tracking-[0.18em]">
              <li>
                <button
                  type="button"
                  onClick={() => navigateTarget("#hero", 0)}
                  className="text-[#F3EFE6]/80 hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  HOME
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTarget("#shop", -20)}
                  className="text-[#F3EFE6]/80 hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  SHOP LEDGER
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTarget("#collections", -20)}
                  className="text-[#F3EFE6]/80 hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  COLLECTIONS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTarget("#about", -20)}
                  className="text-[#F3EFE6]/80 hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  ABOUT ATELIER
                </button>
              </li>
            </ul>
          </div>

          {/* Chapters Column */}
          <div className="md:col-span-2">
            <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
              CHAPTERS
            </p>
            <ul className="mt-4 space-y-2.5 text-[11px] font-sans uppercase tracking-[0.18em]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveChapter("for-him");
                    setBestSellerFilter("WOODY & OUD");
                    navigateTarget("#shop", -20);
                  }}
                  className="text-[#F3EFE6]/80 hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  NOIR &amp; OUD
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveChapter("for-her");
                    setBestSellerFilter("FLORAL");
                    navigateTarget("#shop", -20);
                  }}
                  className="text-[#F3EFE6]/80 hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  FLORAL &amp; SILK
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveChapter("home");
                    setBestSellerFilter("WOODY & OUD");
                    navigateTarget("#shop", -20);
                  }}
                  className="text-[#F3EFE6]/80 hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  ROOM FRAGRANCE
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTarget("#signature-story", 0)}
                  className="text-[#F3EFE6]/80 hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  DISCOVERY SET
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Hairline Input Column */}
          <div className="md:col-span-4">
            <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
              ATELIER DISPATCH
            </p>
            <p className="mt-3 text-xs font-light leading-relaxed text-[#9A9288]">
              Private notes on seasonal harvest batches and numbered atelier
              editions.
            </p>

            {subscribed ? (
              <div className="mt-5 border-b border-[#C8A96A] pb-3 text-xs text-[#C8A96A]">
                Your address has been inscribed in the dispatch ledger.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex items-center border-b border-[#F3EFE6]/25 focus-within:border-[#C8A96A] transition-colors"
              >
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for Atelier Dispatch
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER EMAIL ADDRESS"
                  className="w-full rounded-none bg-transparent py-3 text-[11px] font-sans uppercase tracking-[0.18em] text-[#F3EFE6] placeholder:text-[#9A9288]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 pl-4 py-3 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  JOIN →
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Oversized Editorial Serif Wordmark */}
        <div className="overflow-hidden pt-6 sm:pt-8 pb-4">
          <div
            ref={wordmarkRef}
            aria-hidden="true"
            className="font-serif font-normal uppercase text-center text-[clamp(3.2rem,14.2vw,13.5rem)] leading-[0.84] tracking-[-0.025em] text-[#F3EFE6]/92 select-none whitespace-nowrap"
          >
            AIRE BLISS
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#F3EFE6]/12 pt-5 text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]">
          <span>© 2026 AIRE BLISS · FINE FRAGRANCE HOUSE</span>
          <span>CRAFTED IN INDIA · 25% EXTRAIT · CRUELTY FREE</span>
        </div>
      </div>
    </footer>
  );
}
