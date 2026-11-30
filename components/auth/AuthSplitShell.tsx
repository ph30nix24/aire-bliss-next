"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

interface AuthSplitShellProps {
  imageSrc: string;
  imageAlt: string;
  imagePositionClass?: string;
  photoKicker?: string;
  photoQuote?: string;
  kicker?: string;
  headlineLead: string;
  headlineAccent: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Full-viewport 50/50 split-screen editorial frame for Aire Bliss auth routes.
 * Renders full-bleed atelier photography on desktop and a sharp hairline form stage on #0D0B09.
 */
export function AuthSplitShell({
  imageSrc,
  imageAlt,
  imagePositionClass = "object-center",
  photoKicker = "— ATELIER ACCESS",
  photoQuote = "A private wardrobe of small-batch Indian extraits.",
  kicker = "— MEMBER ACCESS",
  headlineLead,
  headlineAccent,
  subtitle,
  children,
  footer,
}: AuthSplitShellProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = stage.querySelectorAll("[data-auth-reveal]");
      if (!targets.length) return;
      gsap.from(targets, {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="grid min-h-svh w-full grid-cols-1 lg:grid-cols-2 bg-obsidian text-ivory">
      {/* Left Column: Full-bleed studio photography (hidden on mobile, sticky 100svh on desktop) */}
      <aside className="hidden lg:block relative min-h-svh lg:sticky lg:top-0 lg:h-svh overflow-hidden border-r border-ivory/12 bg-[#12100E]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="50vw"
          className={`object-cover ${imagePositionClass} select-none`}
        />

        {/* Editorial dark vignettes blending photograph into obsidian ground */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-obsidian/92 via-obsidian/25 to-obsidian/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-obsidian/30 via-transparent to-obsidian/55"
        />

        {/* Bottom-left minimal editorial caption */}
        <div className="relative z-10 flex h-full flex-col justify-end p-10 xl:p-14">
          <p className="text-[10px] font-sans uppercase tracking-[0.26em] text-champagne">
            {photoKicker}
          </p>
          <p className="mt-3 max-w-md font-serif italic text-[clamp(1.35rem,1.95vw,1.75rem)] leading-[1.3] text-ivory/95">
            &ldquo;{photoQuote}&rdquo;
          </p>
        </div>
      </aside>

      {/* Right Column: Editorial Form Stage */}
      <section
        ref={stageRef}
        className="flex min-h-svh flex-col justify-between bg-obsidian px-6 sm:px-10 lg:px-14 xl:px-20 py-7 sm:py-9"
      >
        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Aire Bliss emblem"
              width={28}
              height={28}
              className="h-7 w-7 object-contain transition-transform duration-500 group-hover:scale-105"
              priority
            />
            <span className="font-serif text-[21px] sm:text-[23px] font-medium tracking-[0.04em] text-ivory transition-colors duration-300 group-hover:text-champagne">
              Aire Bliss
            </span>
          </Link>

          <Link
            href="/"
            className="text-[11px] font-sans uppercase tracking-[0.2em] text-muted hover:text-ivory transition-colors duration-300 whitespace-nowrap"
          >
            ← BACK TO STORE
          </Link>
        </header>

        {/* Centered Architectural Form Container */}
        <div className="my-auto py-10 sm:py-12 max-w-md w-full mx-auto">
          <p
            data-auth-reveal
            className="text-[11px] font-sans uppercase tracking-[0.24em] text-champagne"
          >
            {kicker}
          </p>
          <h1
            data-auth-reveal
            className="mt-4 font-serif font-normal text-[clamp(2.35rem,4.1vw,3.35rem)] leading-[1.03] tracking-[-0.02em] text-ivory"
          >
            {headlineLead}{" "}
            <span className="italic text-champagne">{headlineAccent}</span>
          </h1>
          <p
            data-auth-reveal
            className="mt-4 text-sm font-light leading-relaxed text-muted"
          >
            {subtitle}
          </p>

          <div className="mt-9">{children}</div>

          {footer && (
            <div data-auth-reveal className="mt-8 border-t border-ivory/12 pt-6">
              {footer}
            </div>
          )}
        </div>

        {/* Minimal House Provenance Line */}
        <footer className="flex items-center justify-between border-t border-ivory/10 pt-5 text-[10px] font-sans uppercase tracking-[0.22em] text-muted/70">
          <span>AIRE BLISS · FINE FRAGRANCE HOUSE</span>
          <span className="hidden sm:inline">MUMBAI · KANNAUJ</span>
        </footer>
      </section>
    </main>
  );
}
