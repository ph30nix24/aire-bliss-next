"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TICKER_PHRASES = [
  "25% EXTRAIT DE PARFUM",
  "SMALL-BATCH CRAFTED IN INDIA",
  "12+ HOUR LONGEVITY",
  "CRUELTY FREE",
];

function TickerGroup({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center"
    >
      {Array.from({ length: 3 }).map((_, repIdx) => (
        <div key={repIdx} className="flex shrink-0 items-center">
          {TICKER_PHRASES.map((phrase, idx) => (
            <span
              key={`${repIdx}-${idx}`}
              className="flex items-center whitespace-nowrap text-[11px] font-sans uppercase tracking-[0.22em] text-[#F3EFE6]/85"
            >
              <span className="px-6 sm:px-8">{phrase}</span>
              <span className="text-[#C8A96A]" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        all: () => {
          tweenRef.current = gsap.to(track, {
            xPercent: -50,
            duration: 34,
            ease: "none",
            repeat: -1,
          });
        },
      });
    }, containerRef);

    return () => {
      tweenRef.current = null;
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Atelier standards"
      onMouseEnter={() => tweenRef.current?.timeScale(0.35)}
      onMouseLeave={() => tweenRef.current?.timeScale(1)}
      className="relative w-full overflow-hidden border-y border-[#F3EFE6]/12 bg-[#0D0B09] py-4 sm:py-5"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center will-change-transform"
      >
        <TickerGroup />
        <TickerGroup ariaHidden />
      </div>
    </section>
  );
}
