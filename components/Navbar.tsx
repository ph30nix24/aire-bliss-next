"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useAtelierStore } from "@/components/AtelierStoreProvider";

type NavSectionId = "hero" | "shop" | "collections" | "about";

const NAV_ITEMS: { id: NavSectionId; label: string; target: string }[] = [
  { id: "hero", label: "HOME", target: "#hero" },
  { id: "shop", label: "SHOP", target: "#shop" },
  { id: "collections", label: "COLLECTIONS", target: "#collections" },
  { id: "about", label: "ABOUT", target: "#about" },
];

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const router = useRouter();
  const {
    bagCount,
    wishlistIds,
    signedInEmail,
    setActivePanel,
    activePanel,
  } = useAtelierStore();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const effectiveActiveSection: NavSectionId | null =
    pathname === "/shop" || pathname.startsWith("/product")
      ? "shop"
      : pathname === "/"
        ? activeSection
        : null;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections: NavSectionId[] = ["hero", "shop", "collections", "about"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id as NavSectionId;
            if (sections.includes(id)) {
              setActiveSection(id);
            }
          }
        });
      },
      {
        rootMargin: "-40% 0px -45% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = (id: NavSectionId, target: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    if (id === "shop" && pathname !== "/") {
      router.push("/shop");
      return;
    }
    if (pathname !== "/") {
      router.push(id === "hero" ? "/" : `/${target}`);
      return;
    }
    scrollTo(target, id === "hero" || id === "shop" ? 0 : -20);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
          scrolled || mobileMenuOpen
            ? "bg-obsidian/80 backdrop-blur-md border-b border-ivory/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-360 items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Left: Emblem + Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick("hero", "#hero")}
            className="flex shrink-0 items-center gap-2.5 sm:gap-3 text-left cursor-pointer group"
            aria-label="Aire Bliss — Return to top"
          >
            <Image
              src="/logo.png"
              alt="Aire Bliss crest"
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 object-contain transition-transform duration-500 group-hover:scale-105"
            />
            <span className="whitespace-nowrap font-serif text-[21px] sm:text-[24px] font-normal tracking-[0.04em] text-ivory leading-none">
              Aire Bliss
            </span>
          </button>

          {/* Center: Editorial Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-9 lg:gap-12"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = effectiveActiveSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id, item.target)}
                  className={`relative py-1 text-[11px] font-sans uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "text-ivory"
                      : "text-muted hover:text-ivory"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-1px bg-champagne transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right: Utility Actions */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() =>
                setActivePanel(activePanel === "search" ? null : "search")
              }
              aria-label="Search fragrances"
              aria-expanded={activePanel === "search"}
              className="p-2 text-ivory/85 hover:text-champagne transition-colors duration-300 cursor-pointer"
            >
              <Search className="h-4.25 w-4.25" strokeWidth={1.35} />
            </button>

            <button
              type="button"
              onClick={() =>
                setActivePanel(activePanel === "wishlist" ? null : "wishlist")
              }
              aria-label={`Saved fragrances (${wishlistIds.length})`}
              aria-expanded={activePanel === "wishlist"}
              className="relative p-2 text-ivory/85 hover:text-champagne transition-colors duration-300 cursor-pointer"
            >
              <Heart className="h-4.25 w-4.25" strokeWidth={1.35} />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-none bg-champagne px-0.5 text-[9px] font-medium leading-none text-obsidian tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                setActivePanel(activePanel === "bag" ? null : "bag")
              }
              aria-label={`Shopping bag (${bagCount} items)`}
              aria-expanded={activePanel === "bag"}
              className="flex items-center gap-1.5 p-2 text-ivory/85 hover:text-champagne transition-colors duration-300 cursor-pointer"
            >
              <ShoppingBag className="h-4.25 w-4.25" strokeWidth={1.35} />
              <span
                className={`flex h-4 min-w-4 items-center justify-center rounded-none px-1 text-[9px] font-medium leading-none tabular-nums transition-colors ${
                  bagCount > 0
                    ? "bg-champagne text-obsidian"
                    : "border border-ivory/25 bg-obsidian text-ivory"
                }`}
              >
                {bagCount}
              </span>
            </button>

            {signedInEmail ? (
              <button
                type="button"
                onClick={() =>
                  setActivePanel(activePanel === "signin" ? null : "signin")
                }
                className="hidden sm:inline-block border-l border-ivory/12 pl-5 text-[11px] font-sans uppercase tracking-[0.2em] text-champagne hover:text-ivory transition-colors duration-300 cursor-pointer"
              >
                ATELIER
              </button>
            ) : pathname === "/account" ? (
              <Link
                href="/account"
                className="hidden sm:inline-block border-l border-ivory/12 pl-5 text-[11px] font-sans uppercase tracking-[0.2em] text-champagne hover:text-ivory transition-colors duration-300"
              >
                ATELIER
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-block border-l border-ivory/12 pl-5 text-[11px] font-sans uppercase tracking-[0.2em] text-ivory/90 hover:text-champagne transition-colors duration-300"
              >
                SIGN IN
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="p-2 text-ivory md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.35} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.35} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Editorial Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-ivory/12 bg-obsidian px-6 py-8">
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isActive = effectiveActiveSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id, item.target)}
                    className={`flex items-center justify-between border-b border-ivory/12 py-4 text-left text-[11px] font-sans uppercase tracking-[0.22em] cursor-pointer ${
                      isActive ? "text-champagne" : "text-ivory"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-serif italic text-sm text-muted">
                      →
                    </span>
                  </button>
                );
              })}
              {signedInEmail ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActivePanel("signin");
                  }}
                  className="flex items-center justify-between pt-5 text-left text-[11px] font-sans uppercase tracking-[0.22em] text-champagne hover:text-ivory cursor-pointer"
                >
                  <span>ATELIER MEMBER</span>
                  <span>→</span>
                </button>
              ) : pathname === "/account" ? (
                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between pt-5 text-left text-[11px] font-sans uppercase tracking-[0.22em] text-champagne hover:text-ivory"
                >
                  <span>ATELIER MEMBER</span>
                  <span>→</span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between pt-5 text-left text-[11px] font-sans uppercase tracking-[0.22em] text-muted hover:text-ivory"
                >
                  <span>SIGN IN</span>
                  <span>→</span>
                </Link>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
