"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import gsap from "gsap";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { ProfileDetailsSection } from "@/components/account/ProfileDetailsSection";
import { OrderHistorySection } from "@/components/account/OrderHistorySection";
import { SavedAddressesSection } from "@/components/account/SavedAddressesSection";
import { SavedWardrobeSection } from "@/components/account/SavedWardrobeSection";
import {
  ACCOUNT_TABS,
  getFirstName,
  type AccountTabId,
} from "@/lib/account";

function resolveAccountTab(rawTab: string | null): AccountTabId {
  if (
    rawTab === "profile" ||
    rawTab === "orders" ||
    rawTab === "addresses" ||
    rawTab === "wishlist"
  ) {
    return rawTab;
  }
  return "profile";
}

export function AccountClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { memberProfile, signedInEmail, signedInName, signOut } =
    useAtelierStore();
  const { refreshScrollTrigger } = useSmoothScroll();

  const panelRef = useRef<HTMLDivElement>(null);

  const activeTab = resolveAccountTab(searchParams.get("tab"));
  const displayEmail = signedInEmail ?? memberProfile.email;
  const firstName = getFirstName(signedInName ?? memberProfile.fullName);

  // Smooth GSAP fade-in transition on tab change + ScrollTrigger recalibration
  useEffect(() => {
    const refreshTimer = window.setTimeout(() => {
      refreshScrollTrigger();
    }, 90);

    const panel = panelRef.current;
    if (!panel) {
      return () => window.clearTimeout(refreshTimer);
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      return () => window.clearTimeout(refreshTimer);
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power3.out",
          clearProps: "transform,opacity",
          overwrite: "auto",
        }
      );
    }, panelRef);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [activeTab, refreshScrollTrigger]);

  const handleSelectTab = (tabId: AccountTabId) => {
    if (tabId === activeTab) return;
    const targetUrl =
      tabId === "profile" ? "/account" : `/account?tab=${tabId}`;
    window.history.replaceState(null, "", targetUrl);
  };

  const handleSignOut = () => {
    signOut();
    router.push("/login");
  };

  return (
    <div className="bg-[#0D0B09] text-[#F3EFE6]">
      {/* 1. EDITORIAL ACCOUNT HEADER */}
      <header className="pt-32 pb-12 border-b border-[#F3EFE6]/10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
              — PRIVATE ATELIER · MEMBER ACCOUNT
            </p>
            <h1 className="mt-3 font-serif font-normal text-[clamp(2.35rem,4.4vw,3.8rem)] leading-[1.04] tracking-[-0.02em] text-[#F3EFE6]">
              Welcome,{" "}
              <span className="italic text-[#C8A96A]">{firstName}</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-6 md:pb-1">
            <span className="text-[11px] font-sans uppercase tracking-[0.18em] text-[#9A9288]">
              {displayEmail}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              className="border-b border-[#F3EFE6]/30 pb-0.5 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
            >
              SIGN OUT →
            </button>
          </div>
        </div>
      </header>

      {/* 2. TWO-COLUMN ARCHITECTURAL LAYOUT */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-8 pb-24 lg:py-16">
        <div className="flex flex-col lg:flex-row items-start">
          {/* Left Column: Sticky Desktop Nav / Horizontal Scrollable Mobile Tab Bar */}
          <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-28 lg:pr-8">
            <nav
              aria-label="Member account sections"
              className="overflow-x-auto no-scrollbar border-b border-[#F3EFE6]/10 pb-4 mb-10 lg:overflow-visible lg:border-b-0 lg:pb-0 lg:mb-0"
            >
              <div
                role="tablist"
                aria-orientation="vertical"
                className="flex lg:flex-col gap-7 lg:gap-5 min-w-max lg:min-w-0"
              >
                {ACCOUNT_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`account-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`account-panel-${tab.id}`}
                      onClick={() => handleSelectTab(tab.id)}
                      className={`text-left text-[10.5px] font-sans uppercase tracking-[0.16em] transition-colors duration-300 whitespace-nowrap cursor-pointer border-b-2 lg:border-b-0 lg:border-l-2 pb-2 lg:pb-0 lg:pl-4 ${
                        isActive
                          ? "border-[#C8A96A] text-[#C8A96A]"
                          : "border-transparent text-[#9A9288] hover:text-[#F3EFE6]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </nav>
          </aside>

          {/* Right Column: Active Editorial View */}
          <div className="flex-1 w-full min-w-0 lg:pl-16 lg:border-l border-[#F3EFE6]/10 min-h-[55vh]">
            <div
              ref={panelRef}
              key={activeTab}
              id={`account-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`account-tab-${activeTab}`}
            >
              {activeTab === "profile" && <ProfileDetailsSection />}
              {activeTab === "orders" && <OrderHistorySection />}
              {activeTab === "addresses" && <SavedAddressesSection />}
              {activeTab === "wishlist" && <SavedWardrobeSection />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
