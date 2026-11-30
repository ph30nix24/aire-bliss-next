"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  FRAGRANCES,
  type BestSellerFilter,
  type CollectionChapterId,
  type FragranceItem,
} from "@/lib/fragrances";
import {
  DEFAULT_MEMBER_PROFILE,
  DEFAULT_ORDERS,
  DEFAULT_SAVED_ADDRESSES,
  DEFAULT_WISHLIST_IDS,
  deriveNameFromEmail,
  formatAddressSummary,
  type MemberProfile,
  type OrderRecord,
  type SavedAddress,
} from "@/lib/account";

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

export type AddressInput = Omit<SavedAddress, "id">;

interface PersistedAtelierState {
  bagItems: BagLineItem[];
  wishlistIds: string[];
  signedInEmail: string | null;
  signedInName: string | null;
  memberProfile: MemberProfile;
  addresses: SavedAddress[];
  orders: OrderRecord[];
}

const STORAGE_KEY = "aire-bliss-atelier-v1";

const SERVER_SNAPSHOT: PersistedAtelierState = {
  bagItems: [],
  wishlistIds: DEFAULT_WISHLIST_IDS,
  signedInEmail: null,
  signedInName: null,
  memberProfile: DEFAULT_MEMBER_PROFILE,
  addresses: DEFAULT_SAVED_ADDRESSES,
  orders: DEFAULT_ORDERS,
};

let clientSnapshot: PersistedAtelierState | null = null;
const listeners = new Set<() => void>();

function loadInitialClientSnapshot(): PersistedAtelierState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SERVER_SNAPSHOT;
    const parsed = JSON.parse(raw) as Partial<PersistedAtelierState>;
    if (!parsed || typeof parsed !== "object") return SERVER_SNAPSHOT;

    return {
      bagItems: Array.isArray(parsed.bagItems) ? parsed.bagItems : [],
      wishlistIds: Array.isArray(parsed.wishlistIds)
        ? parsed.wishlistIds
        : DEFAULT_WISHLIST_IDS,
      signedInEmail:
        typeof parsed.signedInEmail === "string" ? parsed.signedInEmail : null,
      signedInName:
        typeof parsed.signedInName === "string" ? parsed.signedInName : null,
      memberProfile:
        parsed.memberProfile && typeof parsed.memberProfile === "object"
          ? {
              ...DEFAULT_MEMBER_PROFILE,
              ...parsed.memberProfile,
            }
          : DEFAULT_MEMBER_PROFILE,
      addresses: Array.isArray(parsed.addresses)
        ? parsed.addresses
        : DEFAULT_SAVED_ADDRESSES,
      orders: Array.isArray(parsed.orders) ? parsed.orders : DEFAULT_ORDERS,
    };
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function getClientSnapshot(): PersistedAtelierState {
  if (!clientSnapshot) {
    clientSnapshot = loadInitialClientSnapshot();
  }
  return clientSnapshot;
}

function getServerSnapshot(): PersistedAtelierState {
  return SERVER_SNAPSHOT;
}

function subscribeStore(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function mutatePersistedStore(
  updater: (prev: PersistedAtelierState) => PersistedAtelierState
) {
  const prev = getClientSnapshot();
  const next = updater(prev);
  if (next === prev) return;
  clientSnapshot = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private-mode failures
    }
  }
  listeners.forEach((listener) => listener());
}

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
  signedInName: string | null;
  pendingVerificationEmail: string | null;
  pendingVerificationName: string | null;
  memberProfile: MemberProfile;
  addresses: SavedAddress[];
  orders: OrderRecord[];
  setActivePanel: (panel: ActivePanel) => void;
  setActiveChapter: (chapter: CollectionChapterId) => void;
  setBestSellerFilter: (filter: BestSellerFilter) => void;
  setPendingVerification: (email: string | null, name?: string | null) => void;
  addToBag: (id: string, openDrawer?: boolean, options?: AddToBagOptions) => void;
  updateBagQty: (lineKey: string, delta: number) => void;
  removeFromBag: (lineKey: string) => void;
  toggleWishlist: (id: string) => void;
  moveWishlistToBag: (id: string) => void;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  updateMemberProfile: (profile: MemberProfile) => void;
  addAddress: (input: AddressInput) => void;
  updateAddress: (id: string, input: AddressInput) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  placeOrderFromBag: () => void;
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
  const state = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot
  );

  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [activeChapter, setActiveChapter] =
    useState<CollectionChapterId>("all");
  const [bestSellerFilter, setBestSellerFilter] =
    useState<BestSellerFilter>("ALL");
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState<
    string | null
  >(null);
  const [pendingVerificationName, setPendingVerificationName] = useState<
    string | null
  >(null);

  const setPendingVerification = useCallback(
    (email: string | null, name?: string | null) => {
      setPendingVerificationEmail(email ? email.trim() : null);
      setPendingVerificationName(name ? name.trim() : null);
    },
    []
  );

  const addToBag = useCallback(
    (id: string, openDrawer = true, options?: AddToBagOptions) => {
      const fragrance = FRAGRANCES.find((item) => item.id === id);
      if (!fragrance) return;

      const size = options?.size ?? fragrance.volume;
      const unitPrice = options?.unitPrice ?? fragrance.price;
      const qtyToAdd = Math.max(1, options?.quantity ?? 1);
      const lineKey = `${id}:${size}`;

      mutatePersistedStore((prev) => {
        const existing = prev.bagItems.find((line) => line.lineKey === lineKey);
        const nextBag = existing
          ? prev.bagItems.map((line) =>
              line.lineKey === lineKey
                ? { ...line, quantity: line.quantity + qtyToAdd }
                : line
            )
          : [
              ...prev.bagItems,
              { lineKey, fragrance, size, unitPrice, quantity: qtyToAdd },
            ];
        return { ...prev, bagItems: nextBag };
      });

      setLastAddedName(fragrance.name);
      if (openDrawer) {
        setActivePanel("bag");
      }
    },
    []
  );

  const updateBagQty = useCallback((lineKey: string, delta: number) => {
    mutatePersistedStore((prev) => ({
      ...prev,
      bagItems: prev.bagItems
        .map((line) =>
          line.lineKey === lineKey
            ? { ...line, quantity: line.quantity + delta }
            : line
        )
        .filter((line) => line.quantity > 0),
    }));
  }, []);

  const removeFromBag = useCallback((lineKey: string) => {
    mutatePersistedStore((prev) => ({
      ...prev,
      bagItems: prev.bagItems.filter((line) => line.lineKey !== lineKey),
    }));
  }, []);

  const toggleWishlist = useCallback((id: string) => {
    mutatePersistedStore((prev) => ({
      ...prev,
      wishlistIds: prev.wishlistIds.includes(id)
        ? prev.wishlistIds.filter((item) => item !== id)
        : [...prev.wishlistIds, id],
    }));
  }, []);

  const moveWishlistToBag = useCallback((id: string) => {
    const fragrance = FRAGRANCES.find((item) => item.id === id);
    if (!fragrance) return;

    const lineKey = `${id}:${fragrance.volume}`;
    mutatePersistedStore((prev) => {
      const existing = prev.bagItems.find((line) => line.lineKey === lineKey);
      const nextBag = existing
        ? prev.bagItems.map((line) =>
            line.lineKey === lineKey
              ? { ...line, quantity: line.quantity + 1 }
              : line
          )
        : [
            ...prev.bagItems,
            {
              lineKey,
              fragrance,
              size: fragrance.volume,
              unitPrice: fragrance.price,
              quantity: 1,
            },
          ];

      return {
        ...prev,
        bagItems: nextBag,
        wishlistIds: prev.wishlistIds.filter((item) => item !== id),
      };
    });

    setLastAddedName(fragrance.name);
    setActivePanel("bag");
  }, []);

  const signIn = useCallback((email: string, name?: string) => {
    const trimmedEmail = email.trim();
    const resolvedName =
      name && name.trim()
        ? name.trim()
        : deriveNameFromEmail(trimmedEmail);

    mutatePersistedStore((prev) => ({
      ...prev,
      signedInEmail: trimmedEmail,
      signedInName: resolvedName,
      memberProfile: {
        ...prev.memberProfile,
        email: trimmedEmail,
        fullName: resolvedName,
      },
    }));

    setPendingVerificationEmail(null);
    setPendingVerificationName(null);
  }, []);

  const signOut = useCallback(() => {
    mutatePersistedStore((prev) => ({
      ...prev,
      signedInEmail: null,
      signedInName: null,
    }));
  }, []);

  const updateMemberProfile = useCallback((profile: MemberProfile) => {
    const cleanedProfile: MemberProfile = {
      fullName: profile.fullName.trim(),
      email: profile.email.trim(),
      phone: profile.phone.trim(),
      gender: profile.gender,
    };

    mutatePersistedStore((prev) => ({
      ...prev,
      memberProfile: cleanedProfile,
      signedInEmail: prev.signedInEmail ? cleanedProfile.email : null,
      signedInName: prev.signedInEmail ? cleanedProfile.fullName : null,
    }));
  }, []);

  const addAddress = useCallback((input: AddressInput) => {
    const id = `addr-${Date.now()}`;
    mutatePersistedStore((prev) => {
      const shouldBeDefault = input.isDefault || prev.addresses.length === 0;
      const base = shouldBeDefault
        ? prev.addresses.map((addr) => ({ ...addr, isDefault: false }))
        : prev.addresses;

      return {
        ...prev,
        addresses: [
          ...base,
          {
            ...input,
            id,
            isDefault: shouldBeDefault,
          },
        ],
      };
    });
  }, []);

  const updateAddress = useCallback((id: string, input: AddressInput) => {
    mutatePersistedStore((prev) => {
      const base = input.isDefault
        ? prev.addresses.map((addr) => ({ ...addr, isDefault: false }))
        : prev.addresses;

      const updated = base.map((addr) =>
        addr.id === id ? { ...input, id } : addr
      );

      const hasDefault = updated.some((addr) => addr.isDefault);
      if (!hasDefault && updated.length > 0) {
        updated[0] = { ...updated[0], isDefault: true };
      }

      return { ...prev, addresses: updated };
    });
  }, []);

  const removeAddress = useCallback((id: string) => {
    mutatePersistedStore((prev) => {
      const remaining = prev.addresses.filter((addr) => addr.id !== id);
      if (
        remaining.length > 0 &&
        !remaining.some((addr) => addr.isDefault)
      ) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return { ...prev, addresses: remaining };
    });
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    mutatePersistedStore((prev) => ({
      ...prev,
      addresses: prev.addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      })),
    }));
  }, []);

  const placeOrderFromBag = useCallback(() => {
    mutatePersistedStore((prev) => {
      if (prev.bagItems.length === 0) return prev;
      const total = prev.bagItems.reduce(
        (sum, line) => sum + line.unitPrice * line.quantity,
        0
      );
      const defaultAddr =
        prev.addresses.find((addr) => addr.isDefault) ?? prev.addresses[0];
      const nextNumber = 2115 + prev.orders.length;
      const now = new Date();
      const formattedDate = now
        .toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
        .toUpperCase();

      const newOrder: OrderRecord = {
        id: `#AB-${nextNumber}`,
        date: formattedDate,
        status: "IN TRANSIT",
        total,
        items: prev.bagItems.map((line) => ({
          id: line.fragrance.id,
          name: line.fragrance.name,
          size: line.size,
          quantity: line.quantity,
          unitPrice: line.unitPrice,
          image: line.fragrance.image,
        })),
        shippingAddress: defaultAddr
          ? formatAddressSummary(defaultAddr)
          : `${prev.memberProfile.fullName} · Mumbai, Maharashtra`,
        paymentMethod: "Atelier Concierge Dispatch",
      };

      return {
        ...prev,
        orders: [newOrder, ...prev.orders],
        bagItems: [],
      };
    });
  }, []);

  const bagCount = useMemo(
    () => state.bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [state.bagItems]
  );

  const bagSubtotal = useMemo(
    () =>
      state.bagItems.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      ),
    [state.bagItems]
  );

  const value = useMemo(
    () => ({
      bagItems: state.bagItems,
      bagCount,
      bagSubtotal,
      wishlistIds: state.wishlistIds,
      activePanel,
      activeChapter,
      bestSellerFilter,
      lastAddedName,
      signedInEmail: state.signedInEmail,
      signedInName: state.signedInName,
      pendingVerificationEmail,
      pendingVerificationName,
      memberProfile: state.memberProfile,
      addresses: state.addresses,
      orders: state.orders,
      setActivePanel,
      setActiveChapter,
      setBestSellerFilter,
      setPendingVerification,
      addToBag,
      updateBagQty,
      removeFromBag,
      toggleWishlist,
      moveWishlistToBag,
      signIn,
      signOut,
      updateMemberProfile,
      addAddress,
      updateAddress,
      removeAddress,
      setDefaultAddress,
      placeOrderFromBag,
    }),
    [
      state.bagItems,
      bagCount,
      bagSubtotal,
      state.wishlistIds,
      activePanel,
      activeChapter,
      bestSellerFilter,
      lastAddedName,
      state.signedInEmail,
      state.signedInName,
      pendingVerificationEmail,
      pendingVerificationName,
      state.memberProfile,
      state.addresses,
      state.orders,
      setPendingVerification,
      addToBag,
      updateBagQty,
      removeFromBag,
      toggleWishlist,
      moveWishlistToBag,
      signIn,
      signOut,
      updateMemberProfile,
      addAddress,
      updateAddress,
      removeAddress,
      setDefaultAddress,
      placeOrderFromBag,
    ]
  );

  return (
    <AtelierStoreContext.Provider value={value}>
      {children}
    </AtelierStoreContext.Provider>
  );
}
