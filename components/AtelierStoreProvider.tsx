"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  FRAGRANCES,
  type BestSellerFilter,
  type CollectionChapterId,
  type FragranceItem,
} from "@/lib/fragrances";

export interface BagLineItem {
  lineKey: string;
  fragrance: FragranceItem;
  size: string;
  unitPrice: number;
  quantity: number;
}

export interface AddToBagOptions {
  size?: string;
  unitPrice?: number;
  quantity?: number;
}

export type ActivePanel = "bag" | "wishlist" | "search" | "signin" | null;

interface AtelierStoreContextValue {
  bagItems: BagLineItem[];
  bagCount: number;
  bagSubtotal: number;
  wishlistIds: string[];
  activePanel: ActivePanel;
  activeChapter: CollectionChapterId;
  bestSellerFilter: BestSellerFilter;
  lastAddedName: string | null;
  signedInEmail: string | null;
  setActivePanel: (panel: ActivePanel) => void;
  setActiveChapter: (chapter: CollectionChapterId) => void;
  setBestSellerFilter: (filter: BestSellerFilter) => void;
  addToBag: (id: string, openDrawer?: boolean, options?: AddToBagOptions) => void;
  updateBagQty: (lineKey: string, delta: number) => void;
  removeFromBag: (lineKey: string) => void;
  toggleWishlist: (id: string) => void;
  signIn: (email: string) => void;
  signOut: () => void;
}

const AtelierStoreContext = createContext<AtelierStoreContextValue | null>(
  null
);

export function useAtelierStore() {
  const ctx = useContext(AtelierStoreContext);
  if (!ctx) {
    throw new Error("useAtelierStore must be used within AtelierStoreProvider");
  }
  return ctx;
}

export function AtelierStoreProvider({ children }: { children: ReactNode }) {
  const [bagItems, setBagItems] = useState<BagLineItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [activeChapter, setActiveChapter] =
    useState<CollectionChapterId>("all");
  const [bestSellerFilter, setBestSellerFilter] =
    useState<BestSellerFilter>("ALL");
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  const addToBag = useCallback(
    (id: string, openDrawer = true, options?: AddToBagOptions) => {
      const fragrance = FRAGRANCES.find((item) => item.id === id);
      if (!fragrance) return;

      const size = options?.size ?? fragrance.volume;
      const unitPrice = options?.unitPrice ?? fragrance.price;
      const qtyToAdd = Math.max(1, options?.quantity ?? 1);
      const lineKey = `${id}:${size}`;

      setBagItems((prev) => {
        const existing = prev.find((line) => line.lineKey === lineKey);
        if (existing) {
          return prev.map((line) =>
            line.lineKey === lineKey
              ? { ...line, quantity: line.quantity + qtyToAdd }
              : line
          );
        }
        return [
          ...prev,
          { lineKey, fragrance, size, unitPrice, quantity: qtyToAdd },
        ];
      });

      setLastAddedName(fragrance.name);
      if (openDrawer) {
        setActivePanel("bag");
      }
    },
    []
  );

  const updateBagQty = useCallback((lineKey: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((line) =>
          line.lineKey === lineKey
            ? { ...line, quantity: line.quantity + delta }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const removeFromBag = useCallback((lineKey: string) => {
    setBagItems((prev) => prev.filter((line) => line.lineKey !== lineKey));
  }, []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const signIn = useCallback((email: string) => {
    setSignedInEmail(email.trim());
  }, []);

  const signOut = useCallback(() => {
    setSignedInEmail(null);
  }, []);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const bagSubtotal = useMemo(
    () =>
      bagItems.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      ),
    [bagItems]
  );

  const value = useMemo(
    () => ({
      bagItems,
      bagCount,
      bagSubtotal,
      wishlistIds,
      activePanel,
      activeChapter,
      bestSellerFilter,
      lastAddedName,
      signedInEmail,
      setActivePanel,
      setActiveChapter,
      setBestSellerFilter,
      addToBag,
      updateBagQty,
      removeFromBag,
      toggleWishlist,
      signIn,
      signOut,
    }),
    [
      bagItems,
      bagCount,
      bagSubtotal,
      wishlistIds,
      activePanel,
      activeChapter,
      bestSellerFilter,
      lastAddedName,
      signedInEmail,
      addToBag,
      updateBagQty,
      removeFromBag,
      toggleWishlist,
      signIn,
      signOut,
    ]
  );

  return (
    <AtelierStoreContext.Provider value={value}>
      {children}
    </AtelierStoreContext.Provider>
  );
}
