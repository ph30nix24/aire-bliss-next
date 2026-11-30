export type AccountTabId = "profile" | "orders" | "addresses" | "wishlist";

export type MemberGender = "Male" | "Female" | "Prefer not to say";

export interface MemberProfile {
  fullName: string;
  email: string;
  phone: string;
  gender: MemberGender;
}

export type AddressType = "Home" | "Work";

export interface SavedAddress {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
  type: AddressType;
  isDefault: boolean;
}

export type OrderStatus = "DELIVERED" | "IN TRANSIT";

export interface OrderItem {
  id: string;
  name: string;
  size: string;
  quantity: number;
  unitPrice: number;
  image: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  items: OrderItem[];
  shippingAddress: string;
  paymentMethod: string;
}

export const ACCOUNT_TABS: {
  id: AccountTabId;
  index: string;
  label: string;
}[] = [
  { id: "profile", index: "01", label: "01 · PROFILE DETAILS" },
  { id: "orders", index: "02", label: "02 · ORDER HISTORY" },
  { id: "addresses", index: "03", label: "03 · SAVED ADDRESSES" },
  { id: "wishlist", index: "04", label: "04 · SAVED WARDROBE (WISHLIST)" },
];

export const GENDER_OPTIONS: MemberGender[] = [
  "Male",
  "Female",
  "Prefer not to say",
];

export const ADDRESS_TYPE_OPTIONS: AddressType[] = ["Home", "Work"];

export const DEFAULT_MEMBER_PROFILE: MemberProfile = {
  fullName: "Anuj Mehta",
  email: "anuj@airebliss.in",
  phone: "+91 98204 51290",
  gender: "Male",
};

export const DEFAULT_SAVED_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-pali-hill",
    fullName: "Anuj Mehta",
    phone: "+91 98204 51290",
    street: "402 Sea Breeze Apartments, Pali Hill, Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    pinCode: "400050",
    type: "Home",
    isDefault: true,
  },
  {
    id: "addr-lower-parel",
    fullName: "Anuj Mehta",
    phone: "+91 98204 51290",
    street: "Studio 14, Raghuvanshi Mills Compound, Lower Parel",
    city: "Mumbai",
    state: "Maharashtra",
    pinCode: "400013",
    type: "Work",
    isDefault: false,
  },
];

export const DEFAULT_ORDERS: OrderRecord[] = [
  {
    id: "#AB-2048",
    date: "14 NOV 2026",
    status: "DELIVERED",
    total: 948,
    items: [
      {
        id: "oud-malaki",
        name: "Oud Malaki",
        size: "50 ML",
        quantity: 1,
        unitPrice: 449,
        image: "/best-sellers/oud_malaki.webp",
      },
      {
        id: "pink-chiffon",
        name: "Pink Chiffon",
        size: "50 ML",
        quantity: 1,
        unitPrice: 499,
        image: "/best-sellers/pink_cheffron.webp",
      },
    ],
    shippingAddress:
      "Anuj Mehta · 402 Sea Breeze Apartments, Pali Hill, Bandra West, Mumbai, Maharashtra 400050",
    paymentMethod: "UPI · anuj@okhdfcbank",
  },
  {
    id: "#AB-2114",
    date: "26 NOV 2026",
    status: "IN TRANSIT",
    total: 1199,
    items: [
      {
        id: "assam-reserve-oud",
        name: "Assam Reserve Oud",
        size: "30 ML",
        quantity: 1,
        unitPrice: 1199,
        image: "/featured_products/oud_malaki_mobile.webp",
      },
    ],
    shippingAddress:
      "Anuj Mehta · Studio 14, Raghuvanshi Mills Compound, Lower Parel, Mumbai, Maharashtra 400013",
    paymentMethod: "Credit Card · •••• 4821",
  },
  {
    id: "#AB-1972",
    date: "08 OCT 2026",
    status: "DELIVERED",
    total: 798,
    items: [
      {
        id: "whisky-smoke",
        name: "Whisky Smoke",
        size: "50 ML",
        quantity: 1,
        unitPrice: 449,
        image: "/best-sellers/whisky_smoke.webp",
      },
      {
        id: "lavender-luxe",
        name: "Lavender Luxe",
        size: "236 ML",
        quantity: 1,
        unitPrice: 349,
        image: "/review/fragrances.webp",
      },
    ],
    shippingAddress:
      "Anuj Mehta · 402 Sea Breeze Apartments, Pali Hill, Bandra West, Mumbai, Maharashtra 400050",
    paymentMethod: "Cash on Delivery",
  },
];

export const DEFAULT_WISHLIST_IDS: string[] = [
  "pink-chiffon",
  "oud-malaki",
  "white-oud",
];

export function getFirstName(fullName: string | null | undefined): string {
  const clean = (fullName ?? "").trim();
  if (!clean) return "Anuj";
  return clean.split(/\s+/)[0] || "Anuj";
}

export function deriveNameFromEmail(email: string): string {
  const localPart = email.split("@")[0]?.trim() ?? "";
  if (!localPart) return DEFAULT_MEMBER_PROFILE.fullName;
  if (email.trim().toLowerCase() === DEFAULT_MEMBER_PROFILE.email) {
    return DEFAULT_MEMBER_PROFILE.fullName;
  }
  const tokens = localPart
    .split(/[._-]+/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (tokens.length === 0) return DEFAULT_MEMBER_PROFILE.fullName;
  return tokens
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export function formatAddressSummary(address: SavedAddress): string {
  return `${address.fullName} · ${address.street}, ${address.city}, ${address.state} ${address.pinCode}`;
}
