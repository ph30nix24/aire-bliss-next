"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Search, Trash2, X } from "lucide-react";
import { FRAGRANCES, OLFACTORY_CHAPTERS } from "@/lib/fragrances";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export function AtelierDrawers() {
  const {
    activePanel,
    setActivePanel,
    bagItems,
    bagCount,
    bagSubtotal,
    updateBagQty,
    removeFromBag,
    wishlistIds,
    toggleWishlist,
    addToBag,
    setActiveChapter,
    setBestSellerFilter,
    signedInEmail,
    signIn,
    signOut,
  } = useAtelierStore();

  const { scrollTo } = useSmoothScroll();
  const [searchQuery, setSearchQuery] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [bagCheckedOut, setBagCheckedOut] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && activePanel) {
        setActivePanel(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePanel, setActivePanel]);

  if (!activePanel) return null;

  const filteredFragrances = FRAGRANCES.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.family.toLowerCase().includes(q) ||
      item.notes.top.toLowerCase().includes(q) ||
      item.notes.heart.toLowerCase().includes(q) ||
      item.notes.base.toLowerCase().includes(q)
    );
  });

  const wishlistedItems = FRAGRANCES.filter((item) =>
    wishlistIds.includes(item.id)
  );

  const handleSignInSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    signIn(emailInput);
    setEmailInput("");
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-[#0D0B09]/75 backdrop-blur-sm"
      onClick={() => setActivePanel(null)}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={
          activePanel === "bag"
            ? "Shopping Bag"
            : activePanel === "wishlist"
              ? "Saved Editions"
              : activePanel === "search"
                ? "Search Archive"
                : "Atelier Sign In"
        }
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="relative flex h-full w-full max-w-[460px] flex-col border-l border-[#F3EFE6]/12 bg-[#161310] text-[#F3EFE6] overflow-y-auto"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#F3EFE6]/12 px-7 py-6">
          <div>
            <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#C8A96A]">
              AIRE BLISS ATELIER
            </p>
            <h2 className="mt-1 font-serif text-2xl font-normal text-[#F3EFE6]">
              {activePanel === "bag" && `Selection Bag (${bagCount})`}
              {activePanel === "wishlist" &&
                `Saved Ledger (${wishlistedItems.length})`}
              {activePanel === "search" && "Search the Archive"}
              {activePanel === "signin" &&
                (signedInEmail ? "Private Client Desk" : "Atelier Member")}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setActivePanel(null)}
            aria-label="Close panel"
            className="p-2 border border-[#F3EFE6]/15 text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.35} />
          </button>
        </div>

        {/* BAG PANEL */}
        {activePanel === "bag" && (
          <div className="flex flex-1 flex-col justify-between p-7">
            {bagItems.length === 0 ? (
              <div className="my-auto py-12">
                <p className="font-serif text-2xl text-[#F3EFE6]">
                  Your selection is empty.
                </p>
                <p className="mt-3 text-sm font-light text-[#9A9288] leading-relaxed">
                  Explore our 25% Extrait de Parfum editions in the Scent Ledger
                  to begin your wardrobe.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActivePanel(null);
                    scrollTo("#shop", -20);
                  }}
                  className="mt-7 rounded-none bg-[#F3EFE6] px-6 py-3.5 text-[11px] font-sans uppercase tracking-[0.2em] text-[#0D0B09] hover:bg-[#C8A96A] transition-colors cursor-pointer"
                >
                  BROWSE SCENT LEDGER →
                </button>
              </div>
            ) : (
              <>
                <div className="divide-y divide-[#F3EFE6]/12 border-b border-[#F3EFE6]/12">
                  {bagItems.map(
                    ({ lineKey, fragrance, size, unitPrice, quantity }) => (
                      <div
                        key={lineKey}
                        className="flex gap-5 py-5 items-center"
                      >
                        <div className="relative h-24 w-20 shrink-0 border border-[#F3EFE6]/12 bg-[#0D0B09]">
                          <Image
                            src={fragrance.image}
                            alt={fragrance.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#9A9288]">
                            {fragrance.index} · {size}
                          </p>
                          <h3 className="mt-1 font-serif text-xl text-[#F3EFE6]">
                            <Link
                              href={`/product/${fragrance.id}`}
                              onClick={() => setActivePanel(null)}
                              className="hover:text-[#C8A96A] transition-colors"
                            >
                              {fragrance.name}
                            </Link>
                          </h3>
                          <p className="text-xs text-[#9A9288]">
                            {fragrance.family}
                          </p>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center border border-[#F3EFE6]/15">
                              <button
                                type="button"
                                onClick={() => updateBagQty(lineKey, -1)}
                                aria-label={`Decrease ${fragrance.name} quantity`}
                                className="px-2.5 py-1.5 text-[#F3EFE6] hover:text-[#C8A96A] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-3 text-[11px] font-sans tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateBagQty(lineKey, 1)}
                                aria-label={`Increase ${fragrance.name} quantity`}
                                className="px-2.5 py-1.5 text-[#F3EFE6] hover:text-[#C8A96A] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <div className="flex items-center gap-4">
                              <span className="font-serif text-lg tabular-nums">
                                ₹{unitPrice * quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeFromBag(lineKey)}
                                aria-label={`Remove ${fragrance.name}`}
                                className="text-[#9A9288] hover:text-[#F3EFE6] cursor-pointer"
                              >
                                <Trash2
                                  className="h-3.5 w-3.5"
                                  strokeWidth={1.35}
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>

                <div className="pt-7">
                  <div className="flex items-baseline justify-between border-b border-[#F3EFE6]/12 pb-4">
                    <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#9A9288]">
                      SUBTOTAL
                    </span>
                    <span className="font-serif text-2xl tabular-nums text-[#F3EFE6]">
                      ₹{bagSubtotal}
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] text-[#9A9288]">
                    Complimentary hand-wrapped packaging from our Indian atelier.
                  </p>
                  {bagCheckedOut ? (
                    <div className="mt-5 border border-[#C8A96A]/40 bg-[#0D0B09] p-4 text-xs leading-relaxed text-[#F3EFE6]">
                      Atelier dispatch reserved. A private concierge note has
                      been prepared for your order.
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setBagCheckedOut(true)}
                      className="mt-6 w-full rounded-none bg-[#F3EFE6] py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] hover:bg-[#C8A96A] transition-colors cursor-pointer"
                    >
                      PROCEED TO DISPATCH →
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* WISHLIST PANEL */}
        {activePanel === "wishlist" && (
          <div className="flex-1 p-7">
            {wishlistedItems.length === 0 ? (
              <div className="py-12">
                <p className="font-serif text-2xl text-[#F3EFE6]">
                  No editions bookmarked yet.
                </p>
                <p className="mt-3 text-sm font-light text-[#9A9288]">
                  Mark any scent in the ledger to keep its notes close.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#F3EFE6]/12">
                {wishlistedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-14 shrink-0 border border-[#F3EFE6]/12 bg-[#0D0B09]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl text-[#F3EFE6]">
                          {item.name}
                        </h3>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A9288]">
                          {item.family} · ₹{item.price}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => addToBag(item.id, true)}
                        className="border border-[#F3EFE6]/20 px-3 py-2 text-[10px] font-sans uppercase tracking-[0.2em] hover:bg-[#F3EFE6] hover:text-[#0D0B09] transition-colors cursor-pointer"
                      >
                        ADD TO BAG
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item.id)}
                        aria-label={`Remove ${item.name} from saved`}
                        className="p-2 text-[#9A9288] hover:text-[#F3EFE6] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SEARCH PANEL */}
        {activePanel === "search" && (
          <div className="flex-1 p-7">
            <div className="relative border-b border-[#F3EFE6]/25 pb-3 flex items-center gap-3">
              <Search className="h-4 w-4 text-[#9A9288]" strokeWidth={1.35} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by scent, botanical note, or family..."
                aria-label="Search scents"
                autoFocus
                className="w-full bg-transparent text-sm text-[#F3EFE6] placeholder:text-[#9A9288] focus:outline-none rounded-none"
              />
            </div>

            <div className="mt-6">
              <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288] mb-3">
                ARCHIVE EDITIONS ({filteredFragrances.length})
              </p>
              <div className="divide-y divide-[#F3EFE6]/12">
                {filteredFragrances.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-4 gap-4"
                  >
                    <div>
                      <p className="font-serif text-xl text-[#F3EFE6]">
                        <span className="text-xs font-sans text-[#9A9288] mr-3">
                          {item.index}
                        </span>
                        <Link
                          href={`/product/${item.id}`}
                          onClick={() => setActivePanel(null)}
                          className="hover:text-[#C8A96A] transition-colors"
                        >
                          {item.name}
                        </Link>
                      </p>
                      <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#9A9288]">
                        {item.family} · ₹{item.price}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToBag(item.id, true)}
                      className="border border-[#F3EFE6]/20 px-3.5 py-2 text-[10px] font-sans uppercase tracking-[0.2em] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
                    >
                      ADD TO BAG
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#F3EFE6]/12 pt-6">
              <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288] mb-3">
                OLFACTORY CHAPTERS
              </p>
              <div className="flex flex-col gap-2">
                {OLFACTORY_CHAPTERS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setActiveChapter(ch.id);
                      setBestSellerFilter(
                        ch.id === "for-her" ? "FLORAL" : "WOODY & OUD"
                      );
                      setActivePanel(null);
                      scrollTo("#shop", -20);
                    }}
                    className="flex items-center justify-between py-2 text-left text-[11px] font-sans uppercase tracking-[0.18em] text-[#F3EFE6] hover:text-[#C8A96A] cursor-pointer"
                  >
                    <span>{ch.title}</span>
                    <span>→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SIGN IN PANEL */}
        {activePanel === "signin" && (
          <div className="flex-1 p-7">
            {signedInEmail ? (
              <div className="py-6">
                <p className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#C8A96A]">
                  ACTIVE ATELIER PROFILE
                </p>
                <p className="mt-3 font-serif text-2xl text-[#F3EFE6]">
                  {signedInEmail}
                </p>
                <p className="mt-3 text-sm font-light text-[#9A9288] leading-relaxed">
                  Your private scent wardrobe and small-batch dispatch requests
                  are linked to this profile.
                </p>
                <button
                  type="button"
                  onClick={signOut}
                  className="mt-8 border border-[#F3EFE6]/20 px-6 py-3.5 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F3EFE6] hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  SIGN OUT
                </button>
              </div>
            ) : (
              <form onSubmit={handleSignInSubmit} className="py-4 space-y-6">
                <p className="text-sm font-light text-[#9A9288] leading-relaxed">
                  Enter your email to access private batch allocations, saved
                  formulations, and refill ledger history.
                </p>
                <div>
                  <label
                    htmlFor="atelier-email"
                    className="block text-[10px] font-sans uppercase tracking-[0.22em] text-[#9A9288]"
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="atelier-email"
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="client@airebliss.in"
                    className="mt-2 w-full rounded-none border-b border-[#F3EFE6]/25 bg-transparent py-3 text-sm text-[#F3EFE6] placeholder:text-[#9A9288]/60 focus:border-[#C8A96A] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-none bg-[#F3EFE6] py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#0D0B09] hover:bg-[#C8A96A] transition-colors cursor-pointer"
                >
                  ENTER ATELIER →
                </button>
              </form>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
