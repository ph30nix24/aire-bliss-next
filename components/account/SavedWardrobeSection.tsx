"use client";

import Image from "next/image";
import Link from "next/link";
import { FRAGRANCES, SHOP_ARCHIVE_PRODUCTS } from "@/lib/fragrances";
import { useAtelierStore } from "@/components/AtelierStoreProvider";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export function SavedWardrobeSection() {
  const { wishlistIds, toggleWishlist, moveWishlistToBag } = useAtelierStore();
  const { refreshScrollTrigger } = useSmoothScroll();

  const savedFragrances = FRAGRANCES.filter((item) =>
    wishlistIds.includes(item.id)
  );

  const handleRemove = (id: string) => {
    toggleWishlist(id);
    window.setTimeout(() => refreshScrollTrigger(), 80);
  };

  const handleMoveToBag = (id: string) => {
    moveWishlistToBag(id);
    window.setTimeout(() => refreshScrollTrigger(), 80);
  };

  return (
    <section aria-labelledby="account-wishlist-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-sans uppercase tracking-[0.24em] text-champagne">
            04 / CURATED EDITIONS
          </p>
          <h2
            id="account-wishlist-heading"
            className="mt-2 font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-ivory"
          >
            Saved Wardrobe
          </h2>
          <p className="mt-2.5 text-sm font-light leading-relaxed text-muted">
            Private extraits and atmospheric compositions reserved for your
            collection.
          </p>
        </div>

        <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-muted tabular-nums shrink-0">
          {String(savedFragrances.length).padStart(2, "0")}{" "}
          {savedFragrances.length === 1 ? "EDITION" : "EDITIONS"}
        </span>
      </div>

      {savedFragrances.length === 0 ? (
        <div className="mt-10 border-y border-ivory/12 py-20">
          <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-champagne">
            WARDROBE EMPTY
          </p>
          <h3 className="mt-3 font-serif text-3xl font-normal text-ivory">
            Your wardrobe is currently empty
          </h3>
          <p className="mt-2.5 max-w-md text-sm font-light leading-relaxed text-muted">
            Bookmark any Eau de Parfum, attar, or home mist across our archive
            to keep its notes close.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-block rounded-none bg-ivory px-7 py-4 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-obsidian hover:bg-champagne transition-colors"
          >
            DISCOVER SCENTS →
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
          {savedFragrances.map((item, idx) => {
            const archiveMatch = SHOP_ARCHIVE_PRODUCTS.find(
              (entry) => entry.id === item.id
            );
            const notesLine =
              archiveMatch?.notesLine ?? item.family.toUpperCase();
            const displayIndex = String(idx + 1).padStart(2, "0");

            return (
              <article key={item.id} className="group flex flex-col">
                {/* Borderless Aspect-[3/4] Studio Frame */}
                <div className="relative aspect-3/4 w-full overflow-hidden rounded-none bg-[#12100E]">
                  <Link
                    href={`/product/${item.id}`}
                    aria-label={`View ${item.name}`}
                    className="block relative h-full w-full"
                  >
                    <Image
                      src={item.image}
                      alt={`${item.name} Eau de Parfum`}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 28vw"
                      className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />

                    {/* Subtle Dark Top/Bottom Gradient */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-obsidian/75 via-transparent to-obsidian/45"
                    />

                    {/* Plain Top-Left Index */}
                    <span className="pointer-events-none absolute top-3.5 left-4 z-10 text-[10px] font-sans uppercase tracking-[0.22em] text-ivory/85 tabular-nums">
                      {displayIndex}
                    </span>
                  </Link>

                  {/* Subtle Top-Right × REMOVE Link */}
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    aria-label={`Remove ${item.name} from saved wardrobe`}
                    className="absolute top-3.5 right-4 z-20 text-[10px] font-sans uppercase tracking-[0.2em] text-ivory/85 hover:text-champagne transition-colors cursor-pointer"
                  >
                    × REMOVE
                  </button>

                  {/* Slide-Up Flush Ivory MOVE TO BAG Bar */}
                  <button
                    type="button"
                    onClick={() => handleMoveToBag(item.id)}
                    className="absolute inset-x-0 bottom-0 z-20 rounded-none bg-ivory py-3.5 text-[10px] font-sans font-medium uppercase tracking-[0.22em] text-obsidian transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 hover:bg-champagne cursor-pointer"
                  >
                    MOVE TO BAG — ₹{item.price}
                  </button>
                </div>

                {/* Clean Metadata Below Image */}
                <Link href={`/product/${item.id}`} className="block pt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-[22px] font-normal leading-tight text-ivory transition-colors duration-300 group-hover:text-champagne">
                      {item.name}
                    </h3>
                    <span className="font-serif text-lg text-ivory tabular-nums shrink-0">
                      ₹{item.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[10px] font-sans uppercase tracking-[0.18em] text-muted truncate">
                    {notesLine}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
