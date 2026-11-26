"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const mobileMediaRef = useRef<HTMLDivElement>(null);
  const scrollOverlayRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    const scrollOverlay = scrollOverlayRef.current;
    if (!section || !copy || !scrollOverlay) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const copyItems = copy.querySelectorAll("[data-hero-reveal]");
      gsap.from(copyItems, {
        y: 26,
        opacity: 0,
        duration: 1.05,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      const createExitTimeline = (mediaTarget: HTMLElement | null) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        if (mediaTarget) {
          tl.fromTo(
            mediaTarget,
            { yPercent: 0, scale: 1 },
            { yPercent: 18, scale: 1.08, ease: "none", duration: 1 },
            0
          );
        }

        tl.fromTo(
          copy,
          { y: 0, opacity: 1 },
          { y: -40, opacity: 0, ease: "none", duration: 0.8 },
          0
        );

        tl.fromTo(
          scrollOverlay,
          { opacity: 0 },
          { opacity: 0.65, ease: "none", duration: 1 },
          0
        );
      };

      ScrollTrigger.matchMedia({
        "(min-width: 768px)": () => createExitTimeline(videoRef.current),
        "(max-width: 767px)": () => createExitTimeline(mobileMediaRef.current),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggleMute = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
  };

  const handleTogglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[640px] overflow-hidden bg-[#0D0B09]"
    >
      {/* Full-Bleed Background Media Wrapper (zero borders/padding) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Desktop Full-Bleed Video */}
        <video
          ref={videoRef}
          className="hidden md:block w-full h-full object-cover object-center will-change-transform"
          src="/hero/brand-campaign.mp4"
          poster="/hero/brand-poster.webp"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Mobile Fallback Visual */}
        <div
          ref={mobileMediaRef}
          className="block md:hidden relative w-full h-full will-change-transform"
        >
          <Image
            src="/hero/mobile.webp"
            alt="Aire Bliss luxury fragrance bottles"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Left-to-Right Dark Gradient Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0B09]/95 via-[#0D0B09]/70 via-55% to-transparent"
        />

        {/* Top Navbar Readability Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#0D0B09]/60 to-transparent"
        />

        {/* Bottom Fade into Obsidian Canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0D0B09] via-[#0D0B09]/35 to-transparent"
        />

        {/* Scroll Exit #0D0B09 Melt Overlay */}
        <div
          ref={scrollOverlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0D0B09] opacity-0 will-change-[opacity]"
        />
      </div>

      {/* Editorial Copy Block */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end md:justify-center px-6 sm:px-10 lg:px-14 pb-24 pt-28 md:pb-0">
        <div ref={copyRef} className="max-w-[660px]">
          <p
            data-hero-reveal
            className="mb-5 text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]"
          >
            — CRAFTED IN INDIA · FINE FRAGRANCE HOUSE
          </p>

          <h1
            data-hero-reveal
            className="font-serif font-normal text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[1.02] tracking-[-0.025em] text-[#F3EFE6]"
          >
            A fragrance that feels like{" "}
            <span className="italic text-[#C8A96A]">you.</span>
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-[490px] text-[15px] sm:text-base font-light leading-relaxed text-[#F3EFE6]/80"
          >
            A modern Eau de Parfum crafted with hand-harvested botanicals and
            warm amber notes, made to linger from dawn until night.
          </p>

          <p
            data-hero-reveal
            className="mt-6 text-[11px] font-sans uppercase tracking-[0.2em] text-[#9A9288] whitespace-pre-wrap"
          >
            {"SOLAR BERGAMOT  ·  DAMASK ROSE  ·  SMOKED AMBER"}
          </p>

          <div
            data-hero-reveal
            className="mt-9 flex flex-wrap items-center gap-7 sm:gap-9"
          >
            <button
              type="button"
              onClick={() => scrollTo("#collections", -20)}
              className="rounded-none bg-[#F3EFE6] px-7 py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] transition-colors duration-300 hover:bg-[#C8A96A] cursor-pointer"
            >
              EXPLORE COLLECTIONS →
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#signature-story", 0)}
              className="border-b border-[#F3EFE6]/50 pb-1 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] transition-colors duration-300 hover:border-[#C8A96A] hover:text-[#C8A96A] cursor-pointer"
            >
              DISCOVERY SET
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-Right Floating Video Controls (Desktop) */}
      <div className="hidden md:flex items-center gap-2 absolute bottom-8 right-10 lg:right-14 z-20">
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? "Unmute campaign film" : "Mute campaign film"}
          className="flex items-center gap-2 rounded-none border border-[#F3EFE6]/20 bg-[#0D0B09]/65 backdrop-blur-sm px-3.5 py-2 text-[10px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] transition-colors duration-300 hover:border-[#C8A96A] hover:text-[#C8A96A] cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5" strokeWidth={1.35} />
          ) : (
            <Volume2 className="h-3.5 w-3.5" strokeWidth={1.35} />
          )}
          <span>{isMuted ? "SOUND OFF" : "SOUND ON"}</span>
        </button>

        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? "Pause campaign film" : "Play campaign film"}
          className="flex items-center gap-2 rounded-none border border-[#F3EFE6]/20 bg-[#0D0B09]/65 backdrop-blur-sm px-3.5 py-2 text-[10px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] transition-colors duration-300 hover:border-[#C8A96A] hover:text-[#C8A96A] cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" strokeWidth={1.35} />
          ) : (
            <Play className="h-3.5 w-3.5" strokeWidth={1.35} />
          )}
          <span>{isPlaying ? "PAUSE" : "PLAY"}</span>
        </button>
      </div>
    </section>
  );
}
