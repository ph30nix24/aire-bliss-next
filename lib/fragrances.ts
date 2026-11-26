export type CollectionChapterId = "all" | "for-him" | "for-her" | "home";
export type BestSellerFilter = "ALL" | "FLORAL" | "WOODY & OUD" | "SMOKY";

export interface BestSellerProduct {
  id: string;
  index: string;
  name: string;
  category: Exclude<BestSellerFilter, "ALL">;
  notesLine: string;
  price: number;
  image: string;
}

export const BEST_SELLERS_PRODUCTS: BestSellerProduct[] = [
  {
    id: "pink-chiffon",
    index: "01",
    name: "Pink Chiffon",
    category: "FLORAL",
    notesLine: "PINK PEONY · BERGAMOT · MUSK",
    price: 499,
    image: "/best-sellers/pink_cheffron.webp",
  },
  {
    id: "oud-malaki",
    index: "02",
    name: "Oud Malaki",
    category: "WOODY & OUD",
    notesLine: "AGED OUD · SMOKED ROSE · AMBER",
    price: 499,
    image: "/best-sellers/oud_malaki.webp",
  },
  {
    id: "white-oud",
    index: "03",
    name: "White Oud",
    category: "WOODY & OUD",
    notesLine: "WHITE OUD · CASHMERE MUSK · CEDAR",
    price: 499,
    image: "/best-sellers/white_oud.webp",
  },
  {
    id: "whisky-smoke",
    index: "04",
    name: "Whisky Smoke",
    category: "SMOKY",
    notesLine: "BOURBON ACCORD · TOBACCO · VANILLA",
    price: 499,
    image: "/best-sellers/whisky_smoke.webp",
  },
  {
    id: "vip-men",
    index: "05",
    name: "VIP Men",
    category: "SMOKY",
    notesLine: "CAVIAR PEPPER · KINGWOOD · AMBER",
    price: 499,
    image: "/best-sellers/vip_men.webp",
  },
  {
    id: "tam-dao",
    index: "06",
    name: "Tam Dao",
    category: "WOODY & OUD",
    notesLine: "MYSORE SANDALWOOD · CYPRESS · CEDAR",
    price: 499,
    image: "/best-sellers/tamdao.webp",
  },
  {
    id: "bleu-de-chanel",
    index: "07",
    name: "Bleu de Chanel",
    category: "WOODY & OUD",
    notesLine: "CALABRIAN LEMON · INCENSE · VETIVER",
    price: 499,
    image: "/best-sellers/Bleu_de_chanel.webp",
  },
  {
    id: "gucci-flora",
    index: "08",
    name: "Gucci Flora",
    category: "FLORAL",
    notesLine: "DEWY PEONY · OSMANTHUS · PATCHOULI",
    price: 499,
    image: "/best-sellers/gucci_flora.webp",
  },
];

export interface FragranceItem {
  id: string;
  index: string;
  name: string;
  family: string;
  price: number;
  volume: string;
  chapter: Exclude<CollectionChapterId, "all">;
  image: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  story: string;
}

export interface BestSellerShowcaseItem {
  id: string;
  index: string;
  name: string;
  watermark: string;
  image: string;
  themeBg: string;
  accent: string;
  tagline: string;
  notesLine: string;
  price: number;
  volume: string;
  description: string;
  craftNote: string;
  chapter: Exclude<CollectionChapterId, "all">;
}

export interface SignatureShowcaseItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  family: string;
  price: number;
  volume: string;
  featuredImage: string;
  ledgerImage: string;
  story: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
}

export interface OlfactoryChapter {
  id: Exclude<CollectionChapterId, "all">;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  scentsCount: string;
  showcaseIndex: number;
}

export const BEST_SELLERS_SHOWCASE: BestSellerShowcaseItem[] = [
  {
    id: "pink-chiffon",
    index: "01",
    name: "Pink Chiffon",
    watermark: "PINK CHIFFON",
    image: "/best-sellers/pink_cheffron.webp",
    themeBg: "#1F0E12",
    accent: "#E3A5B0",
    tagline: "Soft Petals, Lingering Musk",
    notesLine: "Pink Peony · Bergamot · Wild Red Berries",
    price: 499,
    volume: "50 ML EXTRAIT",
    description:
      "Sheer orchard berries and pink peony woven over warm skin musk — airy, luminous, and unmistakably intimate.",
    craftNote:
      "Compounded at 25% extrait concentration so delicate blossom notes settle into creamy sandalwood from dawn until dusk.",
    chapter: "for-her",
  },
  {
    id: "oud-malaki",
    index: "02",
    name: "Oud Malaki",
    watermark: "OUD MALAKI",
    image: "/best-sellers/oud_malaki.webp",
    themeBg: "#16110C",
    accent: "#C8A96A",
    tagline: "Royal Agarwood, Nightfall",
    notesLine: "Aged Oud · Smoked Rose · Amber Resin",
    price: 499,
    volume: "50 ML EXTRAIT",
    description:
      "Deep Assam agarwood meets smoked Damascus rose and molten amber — structured for commanding evening presence.",
    craftNote:
      "Cold-macerated for forty-two days in dark glass so resinous woods and warm spice unfold with architectural poise.",
    chapter: "for-him",
  },
  {
    id: "white-oud",
    index: "03",
    name: "White Oud",
    watermark: "WHITE OUD",
    image: "/best-sellers/white_oud.webp",
    themeBg: "#141413",
    accent: "#E8DFD1",
    tagline: "Pure Woods, Quiet Luxury",
    notesLine: "White Oud · Cashmere Musk · Soft Cedar",
    price: 499,
    volume: "50 ML EXTRAIT",
    description:
      "A serene study in pale woods and cashmere musk — dry, tailored, and crafted for understated clarity.",
    craftNote:
      "Filtered through bleached agarwood heartwood and dry atlas cedar to leave a clean, mineral veil across skin.",
    chapter: "home",
  },
  {
    id: "whisky-smoke",
    index: "04",
    name: "Whisky Smoke",
    watermark: "WHISKY SMOKE",
    image: "/best-sellers/whisky_smoke.webp",
    themeBg: "#120E0B",
    accent: "#C27D4B",
    tagline: "Aged Oak, Warm Spice",
    notesLine: "Bourbon Accord · Roasted Tobacco · Vanilla",
    price: 499,
    volume: "50 ML EXTRAIT",
    description:
      "Barrel-aged bourbon notes curling through toasted tobacco leaf and dark vanilla — warm, nocturnal, and unhurried.",
    craftNote:
      "Blended with charred oak extracts and spiced benzoin tears to echo candlelit rooms and tailored wool.",
    chapter: "for-him",
  },
];

export const FRAGRANCES: FragranceItem[] = [
  {
    id: "pink-chiffon",
    index: "01",
    name: "Pink Chiffon",
    family: "Floral & Fruity",
    price: 499,
    volume: "50 ML",
    chapter: "for-her",
    image: "/best-sellers/pink_cheffron.webp",
    notes: {
      top: "Wild Red Berries, Bergamot Mist, Crushed Pear",
      heart: "Pink Peony, Damask Rose, Silk Jasmine",
      base: "Whipped Sandalwood, White Amber, Lingering Musk",
    },
    story:
      "Translucent blush petals suspended over sun-warmed sandalwood — light as raw silk against evening skin.",
  },
  {
    id: "oud-malaki",
    index: "02",
    name: "Oud Malaki",
    family: "Woody & Oriental",
    price: 499,
    volume: "50 ML",
    chapter: "for-him",
    image: "/best-sellers/oud_malaki.webp",
    notes: {
      top: "Kashmiri Saffron, Black Cardamom, Grapefruit Peel",
      heart: "Aged Oud, Smoked Rose, Roasted Leather",
      base: "Aged Patchouli, Labdanum Resin, Amber Resin",
    },
    story:
      "Royal Assam oud tempered with spiced saffron and smoked rose — resonant, architectural, and commanding.",
  },
  {
    id: "white-oud",
    index: "03",
    name: "White Oud",
    family: "Warm & Musky",
    price: 499,
    volume: "50 ML",
    chapter: "home",
    image: "/best-sellers/white_oud.webp",
    notes: {
      top: "Neroli Blossom, Pink Pepper, Crisp Artemisia",
      heart: "White Oud, Orris Butter, Cashmere Musk",
      base: "Mineral Ambergris, Soft Cedar, Skin Musk",
    },
    story:
      "A luminous study in quietude — pure white woods folded into cashmere musk and dry cedar.",
  },
  {
    id: "whisky-smoke",
    index: "04",
    name: "Whisky Smoke",
    family: "Smoky & Intense",
    price: 499,
    volume: "50 ML",
    chapter: "for-him",
    image: "/best-sellers/whisky_smoke.webp",
    notes: {
      top: "Bourbon Accord, Cinnamon Bark, Roasted Clove",
      heart: "Aged Oak Cask, Roasted Tobacco, Black Vanilla",
      base: "Guaiac Smoke, Benzoin Tears, Warm Spice",
    },
    story:
      "Barrel-aged warmth and curling hearth smoke — tailored for candlelit rooms and wool overcoats after midnight.",
  },
  {
    id: "tam-dao",
    index: "05",
    name: "Tam Dao",
    family: "Sandalwood & Cedar",
    price: 499,
    volume: "50 ML",
    chapter: "home",
    image: "/best-sellers/tamdao.webp",
    notes: {
      top: "Italian Cypress, Green Myrtle, Crushed Coriander",
      heart: "Mysore Sandalwood, Atlas Cedarwood, Rosewood",
      base: "White Amber, Warm Spices, Dry Papyrus",
    },
    story:
      "Sacred temple timber after monsoon rain — creamy Mysore sandalwood anchored by dry, meditative cedar.",
  },
  {
    id: "bleu-de-chanel",
    index: "06",
    name: "Bleu de Chanel",
    family: "Woody Aromatic",
    price: 499,
    volume: "50 ML",
    chapter: "for-him",
    image: "/best-sellers/Bleu_de_chanel.webp",
    notes: {
      top: "Calabrian Lemon, Mint Leaf, Pink Peppercorn",
      heart: "Ginger Root, Nutmeg, Iso E Cedar",
      base: "Incense Smoke, Haitian Vetiver, Tonka Bean",
    },
    story:
      "Sharp citrus cut over mineral incense and crisp cedarwood — effortless clarity from morning light to dusk.",
  },
  {
    id: "gucci-flora",
    index: "07",
    name: "Gucci Flora",
    family: "Fresh Floral",
    price: 499,
    volume: "50 ML",
    chapter: "for-her",
    image: "/best-sellers/gucci_flora.webp",
    notes: {
      top: "Mandarin Zest, Dewy Peony, Pear Blossom",
      heart: "Osmanthus Petal, Turkish Rose, White Gardenia",
      base: "Golden Patchouli, Brown Sugar, Sheer Sandalwood",
    },
    story:
      "A sunlit botanical conservatory in full bloom — dewy peony and osmanthus lifted by warm golden patchouli.",
  },
  {
    id: "vip-men",
    index: "08",
    name: "VIP Men",
    family: "Spiced Amber",
    price: 499,
    volume: "50 ML",
    chapter: "for-him",
    image: "/best-sellers/vip_men.webp",
    notes: {
      top: "Frozen Lime, Caviar Pepper, Chilled Ginger",
      heart: "Spiced Vodka Accord, Crushed Mint, Violet Leaf",
      base: "Kingwood Timber, Warm Amber, Suede Musk",
    },
    story:
      "Electric spice colliding with velvet amber and dark suede — nocturnal radiance built for late-hour presence.",
  },
  {
    id: "bliss-flora-reserve",
    index: "09",
    name: "Bliss Flora Reserve",
    family: "Floral Attar",
    price: 699,
    volume: "30 ML",
    chapter: "for-her",
    image: "/review/bliss_flora.webp",
    notes: {
      top: "Red Poppy, Blood Mandarin, Saffron Mist",
      heart: "Damask Rose, Crimson Peony, Velvet Iris",
      base: "Mysore Sandalwood, Labdanum, White Musk",
    },
    story:
      "A concentrated floral attar distilled in copper vessels with crimson poppy petals and aged Mysore sandalwood.",
  },
  {
    id: "assam-reserve-oud",
    index: "10",
    name: "Assam Reserve Oud",
    family: "Pure Wood Attar",
    price: 1199,
    volume: "30 ML",
    chapter: "for-him",
    image: "/featured_products/oud_malaki_mobile.webp",
    notes: {
      top: "Aged Saffron, Black Cardamom, Clove Bud",
      heart: "Wild Assam Agarwood, Smoked Leather, Myrrh",
      base: "Labdanum Resin, Dark Patchouli, Ambergris",
    },
    story:
      "Numbered single-harvest agarwood attar aged in stoneware before small-batch bottling.",
  },
  {
    id: "dream-flower",
    index: "11",
    name: "Dream Flower",
    family: "Room Fragrance",
    price: 299,
    volume: "236 ML",
    chapter: "home",
    image: "/collection/room_fragrance.webp",
    notes: {
      top: "Midnight Blossom, Dewy Bergamot, Neroli",
      heart: "Garden Jasmine, Ylang Petal, Soft Orris",
      base: "Warm Sandalwood, Cedar Mist, Clean Musk",
    },
    story:
      "An atmospheric room mist composed to drape interiors in sunlit botanical warmth from morning to dusk.",
  },
  {
    id: "lavender-luxe",
    index: "12",
    name: "Lavender Luxe",
    family: "Room Fragrance",
    price: 349,
    volume: "236 ML",
    chapter: "home",
    image: "/review/fragrances.webp",
    notes: {
      top: "High-Altitude Lavender, Eucalyptus, Bergamot",
      heart: "White Peony, Clary Sage, Chamomile",
      base: "Atlas Cedarwood, Dry Vetiver, Linen Musk",
    },
    story:
      "Calm botanical linen and room fragrance blending wild mountain lavender with crisp white cedar.",
  },
];

export const SIGNATURE_STORIES: SignatureShowcaseItem[] = [
  {
    id: "pink-chiffon",
    index: "01",
    name: "Pink Chiffon",
    subtitle: "THE SILK FLORAL",
    family: "Floral & Fruity",
    price: 499,
    volume: "50 ML EXTRAIT",
    featuredImage: "/featured_products/pink-chiffon-featured.webp",
    ledgerImage: "/best-sellers/pink_cheffron.webp",
    story:
      "Distilled from dawn-picked Damask rose petals and wild orchard pear, Pink Chiffon unfolds like sheer organza over warm Indian sandalwood.",
    notes: {
      top: "Solar Bergamot · Wild Red Berries · Crushed Pear",
      heart: "Pink Peony · Damask Rose · Silk Jasmine",
      base: "Mysore Sandalwood · White Amber · Lingering Musk",
    },
  },
  {
    id: "oud-malaki",
    index: "02",
    name: "Oud Malaki",
    subtitle: "THE ROYAL RESIN",
    family: "Woody & Oriental",
    price: 499,
    volume: "50 ML EXTRAIT",
    featuredImage: "/featured_products/oud_malaki-featured.webp",
    ledgerImage: "/best-sellers/oud_malaki.webp",
    story:
      "Macerated for forty-two days with Kashmiri saffron threads and smoked agarwood heartwood, Oud Malaki commands stillness without ever raising its voice.",
    notes: {
      top: "Kashmiri Saffron · Black Cardamom · Bitter Grapefruit",
      heart: "Aged Oud · Smoked Rose · Saddle Leather",
      base: "Aged Patchouli · Labdanum · Amber Resin",
    },
  },
  {
    id: "white-oud",
    index: "03",
    name: "White Oud",
    subtitle: "THE MINERAL VEIL",
    family: "Warm & Musky",
    price: 499,
    volume: "50 ML EXTRAIT",
    featuredImage: "/featured_products/white-oud-featured.webp",
    ledgerImage: "/best-sellers/white_oud.webp",
    story:
      "An intimate counterpoint to dark woods — crisp neroli and powdery orris butter wrap translucent white oud in clean, enduring warmth.",
    notes: {
      top: "Neroli Blossom · Pink Peppercorn · Artemisia",
      heart: "White Oud · Orris Butter · Cashmere Musk",
      base: "Mineral Ambergris · Soft Cedar · Clean Musk",
    },
  },
];

export const OLFACTORY_CHAPTERS: OlfactoryChapter[] = [
  {
    id: "for-him",
    kicker: "CHAPTER I",
    title: "FOR HIM — NOIR & OUD",
    subtitle: "Smoked Resins, Spiced Woods & Nocturnal Tailoring",
    description:
      "Dense agarwood, charred oak, and mineral amber structured with architectural clarity.",
    image: "/collection/mens_collection.webp",
    scentsCount: "04 EDITIONS",
    showcaseIndex: 1,
  },
  {
    id: "for-her",
    kicker: "CHAPTER II",
    title: "FOR HER — FLORAL & SILK",
    subtitle: "Damask Rose, Dewy Peony & Luminous Skin Woods",
    description:
      "Hand-harvested blossoms balanced against creamy sandalwood and sunlit fruit.",
    image: "/collection/womens_collection.webp",
    scentsCount: "02 EDITIONS",
    showcaseIndex: 0,
  },
  {
    id: "home",
    kicker: "CHAPTER III",
    title: "HOME — ROOM FRAGRANCE",
    subtitle: "Sacred Timber, Linen Mist & Atmospheric Rituals",
    description:
      "Quiet botanical compositions designed to anchor living spaces from morning till night.",
    image: "/collection/room_fragrance.webp",
    scentsCount: "02 EDITIONS",
    showcaseIndex: 2,
  },
];

export interface ClientImpression {
  rating: string;
  quote: string;
  author: string;
  location: string;
}

export interface ProductDetailData {
  slug: string;
  index: string;
  name: string;
  family: string;
  accord: string;
  occasion: string;
  rating: string;
  reviewCount: number;
  sizes: {
    label: "30 ML" | "50 ML";
    price: number;
    compareAtPrice: number;
  }[];
  gallery: [string, string, string];
  aboutImage: string;
  paragraphs: [string, string, string];
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  impressions: [ClientImpression, ClientImpression, ClientImpression];
}

export const PRODUCT_DETAILS: Record<string, ProductDetailData> = {
  "oud-malaki": {
    slug: "oud-malaki",
    index: "02",
    name: "Oud Malaki",
    family: "WOODY & ORIENTAL",
    accord: "AGED OUD",
    occasion: "EVENING",
    rating: "4.7",
    reviewCount: 128,
    sizes: [
      { label: "30 ML", price: 349, compareAtPrice: 399 },
      { label: "50 ML", price: 449, compareAtPrice: 499 },
    ],
    gallery: [
      "/best-sellers/oud_malaki.webp",
      "/featured_products/oud_malaki-featured.webp",
      "/review/oud_malaki.webp",
    ],
    aboutImage: "/featured_products/featured_oud_malaki.webp",
    paragraphs: [
      "Oud Malaki opens with a disciplined warmth — crushed Kashmiri saffron and bitter grapefruit peel lifting an immediate veil of smoke before deeper Assam agarwood takes command.",
      "Across forty-two days of cold maceration in dark glass, roasted saddle leather and smoked Damask rose are folded directly into raw oud resin, smoothing harsh edges into quiet, architectural poise.",
      "On skin, the dry-down lingers well past midnight: molten amber resin, aged patchouli leaf, and warm temple timber that cling closer to wool and evening tailoring with every hour.",
    ],
    notes: {
      top: "Kashmiri Saffron · Black Cardamom · Bitter Grapefruit",
      heart: "Aged Assam Oud · Smoked Damask Rose · Saddle Leather",
      base: "Molten Amber Resin · Aged Patchouli · Labdanum",
    },
    impressions: [
      {
        rating: "5.0 / 5.0",
        quote:
          "Pink Chiffon is effortless during the day, yet Oud Malaki owns the evening — rich smoked rose over warm resin with remarkable restraint.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "Whisky Smoke first brought me to the atelier, and Oud Malaki has stayed in my rotation since — deep agarwood that never turns loud.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
      {
        rating: "5.0 / 5.0",
        quote:
          "Carries the quiet composure of heirloom Kannauj attars filtered through a clean modern flacon.",
        author: "Aarav Deshmukh",
        location: "NEW DELHI, INDIA",
      },
    ],
  },
  "pink-chiffon": {
    slug: "pink-chiffon",
    index: "01",
    name: "Pink Chiffon",
    family: "FLORAL & FRUITY",
    accord: "SILK PEONY",
    occasion: "DAY TO DUSK",
    rating: "4.8",
    reviewCount: 146,
    sizes: [
      { label: "30 ML", price: 349, compareAtPrice: 399 },
      { label: "50 ML", price: 449, compareAtPrice: 499 },
    ],
    gallery: [
      "/best-sellers/pink_cheffron.webp",
      "/featured_products/pink-chiffon-featured.webp",
      "/review/pink_chiffon.webp",
    ],
    aboutImage: "/featured_products/featured_pink_cheffron.webp",
    paragraphs: [
      "Pink Chiffon was conceived as a study in sunlit translucence — capturing the fleeting moment when cold morning bergamot meets freshly opened orchard pear and wild red berries.",
      "At its heart, dewy pink peony and hand-picked Damask rose petals soften into translucent jasmine, never syrupy, suspended like raw silk fabric over warm skin.",
      "Macerated with creamy Indian sandalwood and clean white musk, its trail stays intimate and luminous from dawn meetings through candlelit dinners.",
    ],
    notes: {
      top: "Solar Bergamot · Wild Red Berries · Crushed Pear",
      heart: "Pink Peony · Damask Rose · Silk Jasmine",
      base: "Mysore Sandalwood · White Amber · Lingering Musk",
    },
    impressions: [
      {
        rating: "5.0 / 5.0",
        quote:
          "Pink Chiffon feels like silk warming on sunlit skin — airy bergamot at dawn, yet the sandalwood musk stays well into midnight.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "Finally a floral extrait without cloying sugar. Crisp peony and rose petals grounded by quiet wood.",
        author: "Meera Nair",
        location: "KOCHI, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "Bought Pink Chiffon alongside Whisky Smoke for evening contrast — the pairing creates an unforgettable trail.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
    ],
  },
  "white-oud": {
    slug: "white-oud",
    index: "03",
    name: "White Oud",
    family: "WARM & MUSKY",
    accord: "PALE AGARWOOD",
    occasion: "ALL DAY",
    rating: "4.8",
    reviewCount: 112,
    sizes: [
      { label: "30 ML", price: 349, compareAtPrice: 399 },
      { label: "50 ML", price: 449, compareAtPrice: 499 },
    ],
    gallery: [
      "/best-sellers/white_oud.webp",
      "/featured_products/white-oud-featured.webp",
      "/review/white_oud.webp",
    ],
    aboutImage: "/featured_products/featured_white_oud.webp",
    paragraphs: [
      "White Oud turns traditional agarwood inward, stripping away heavy smoke to reveal bleached mineral timber, crisp neroli blossom, and silver pink peppercorn.",
      "As the top notes settle, cool orris butter and cashmere wood weave around clean white oud, wrapping the wearer in crisp architectural linen warmth.",
      "Anchored by dry atlas cedar and mineral ambergris, it becomes an effortless second skin suited for warm coastal afternoons and quiet interiors alike.",
    ],
    notes: {
      top: "Neroli Blossom · Pink Peppercorn · Crisp Artemisia",
      heart: "White Oud · Orris Butter · Cashmere Musk",
      base: "Mineral Ambergris · Soft Cedar · Clean Skin Musk",
    },
    impressions: [
      {
        rating: "5.0 / 5.0",
        quote:
          "Quiet luxury in a bottle. White Oud wears like crisp ivory linen over cedarwood — calm, clean, and unmistakably refined.",
        author: "Kabir Malhotra",
        location: "CHANDIGARH, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "My subtle counterpart to Pink Chiffon — every time I wear White Oud into the studio someone asks what scent fills the room.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "The mineral cashmere dry-down lasts past twelve hours even in humid coastal weather.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
    ],
  },
  "whisky-smoke": {
    slug: "whisky-smoke",
    index: "04",
    name: "Whisky Smoke",
    family: "SMOKY & INTENSE",
    accord: "CHARRED OAK",
    occasion: "NOCTURNAL",
    rating: "4.9",
    reviewCount: 154,
    sizes: [
      { label: "30 ML", price: 349, compareAtPrice: 399 },
      { label: "50 ML", price: 449, compareAtPrice: 499 },
    ],
    gallery: [
      "/best-sellers/whisky_smoke.webp",
      "/review/whisky_smoke.webp",
      "/shop/shopBg.webp",
    ],
    aboutImage: "/review/whisky_smoke.webp",
    paragraphs: [
      "Whisky Smoke evokes aged oak casks and unhurried late hours — opening with warm peated bourbon accord, toasted cinnamon bark, and roasted clove bud.",
      "Beneath the spiced opening sits cured tobacco leaf and charred barrel wood, balanced with a measured trace of dark vanilla bean to keep the smoke velvety rather than acrid.",
      "As night deepens, guaiac wood smoke and amber benzoin tears settle deeply into cashmere and wool, leaving an unmistakable trail of quiet warmth.",
    ],
    notes: {
      top: "Bourbon Accord · Cinnamon Bark · Roasted Clove",
      heart: "Charred Oak Cask · Roasted Tobacco · Black Vanilla",
      base: "Guaiac Smoke · Benzoin Tears · Cedar Resin",
    },
    impressions: [
      {
        rating: "5.0 / 5.0",
        quote:
          "Whisky Smoke balances charred oak and warm tobacco with surgical restraint. It smells like an heirloom study at midnight.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "Dark vanilla softens the bourbon smoke into something deeply wearable across winter evenings.",
        author: "Vikramaditya Sen",
        location: "KOLKATA, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "Paired with Pink Chiffon for our travel wardrobe — two entirely distinct moods crafted with equal poise.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
    ],
  },
  "vip-men": {
    slug: "vip-men",
    index: "05",
    name: "VIP Men",
    family: "SPICED AMBER",
    accord: "KINGWOOD & PEPPER",
    occasion: "LATE NIGHT",
    rating: "4.7",
    reviewCount: 94,
    sizes: [
      { label: "30 ML", price: 349, compareAtPrice: 399 },
      { label: "50 ML", price: 449, compareAtPrice: 499 },
    ],
    gallery: [
      "/best-sellers/vip_men.webp",
      "/collection/mens_collection.webp",
      "/hero/mobile.webp",
    ],
    aboutImage: "/collection/mens_collection.webp",
    paragraphs: [
      "VIP Men opens with electric clarity — frozen lime zest, caviar black pepper, and chilled ginger cutting briskly across evening air.",
      "Through the heart, crushed mint leaf and violet accord temper an aromatic vodka note, giving crisp structure before warm woods emerge.",
      "Deep kingwood timber, molten amber, and brushed suede anchor the base with long-wearing polish tailored for late-hour gatherings.",
    ],
    notes: {
      top: "Frozen Lime · Caviar Pepper · Chilled Ginger",
      heart: "Spiced Vodka Accord · Crushed Mint · Violet Leaf",
      base: "Kingwood Timber · Warm Amber · Suede Musk",
    },
    impressions: [
      {
        rating: "4.9 / 5.0",
        quote:
          "Crisp chilled spice upfront that settles into warm suede amber without overpowering a closed room.",
        author: "Siddharth Kapoor",
        location: "MUMBAI, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "Projects effortlessly for hours while staying sharp and tailored rather than sweet.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "Sleek glass flacon and unmistakable amber warmth made for celebratory nights.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
    ],
  },
  "tam-dao": {
    slug: "tam-dao",
    index: "06",
    name: "Tam Dao",
    family: "SANDALWOOD & CEDAR",
    accord: "MYSORE TIMBER",
    occasion: "MEDITATIVE",
    rating: "4.9",
    reviewCount: 118,
    sizes: [
      { label: "30 ML", price: 349, compareAtPrice: 399 },
      { label: "50 ML", price: 449, compareAtPrice: 499 },
    ],
    gallery: [
      "/best-sellers/tamdao.webp",
      "/collection/room_fragrance.webp",
      "/brandValue.webp",
    ],
    aboutImage: "/brandValue.webp",
    paragraphs: [
      "Tam Dao captures wet monsoon mist rising off temple timber — opening with green Italian cypress, wild myrtle, and crushed coriander seed.",
      "At its center, creamy Mysore sandalwood and dry Atlas cedarwood interlace into an unhurried, meditative timber accord free of sweetness.",
      "White amber and dry papyrus carry the fragrance softly through quiet mornings, studio hours, and contemplative evenings.",
    ],
    notes: {
      top: "Italian Cypress · Green Myrtle · Crushed Coriander",
      heart: "Mysore Sandalwood · Atlas Cedarwood · Rosewood",
      base: "White Amber · Warm Spices · Dry Papyrus",
    },
    impressions: [
      {
        rating: "5.0 / 5.0",
        quote:
          "Authentic creamy sandalwood and dry cedarwood — wears like calm timber architecture on skin.",
        author: "Ananya Iyer",
        location: "CHENNAI, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "Zero artificial sharpness. It smells like monsoon rain on carved wood and stays close all day.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "Pairs beautifully with White Oud on linen — serene, grounding, and deeply artisanal.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
    ],
  },
  "bleu-de-chanel": {
    slug: "bleu-de-chanel",
    index: "07",
    name: "Bleu de Chanel",
    family: "WOODY AROMATIC",
    accord: "INCENSE & CEDAR",
    occasion: "SIGNATURE DAILY",
    rating: "4.8",
    reviewCount: 136,
    sizes: [
      { label: "30 ML", price: 349, compareAtPrice: 399 },
      { label: "50 ML", price: 449, compareAtPrice: 499 },
    ],
    gallery: [
      "/best-sellers/Bleu_de_chanel.webp",
      "/featured_products/oud_malaki-featured.webp",
      "/shop/shopBg.webp",
    ],
    aboutImage: "/shop/shopBg.webp",
    paragraphs: [
      "Bleu de Chanel pairs razor-sharp Calabrian lemon and crushed mint leaf with warm pink peppercorn for immediate morning clarity.",
      "Fresh ginger root and nutmeg move effortlessly into mineral cedarwood, giving the composition crisp tailored breadth across warm afternoons.",
      "A foundation of temple incense smoke, Haitian vetiver, and subtle tonka bean sustains clean projection well into nightfall.",
    ],
    notes: {
      top: "Calabrian Lemon · Mint Leaf · Pink Peppercorn",
      heart: "Ginger Root · Nutmeg · Iso E Cedar",
      base: "Incense Smoke · Haitian Vetiver · Tonka Bean",
    },
    impressions: [
      {
        rating: "4.9 / 5.0",
        quote:
          "Crisp citrus opening that transitions gracefully into clean incense and dry vetiver by evening.",
        author: "Karanvir Singh",
        location: "GURUGRAM, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "The 25% extrait concentration gives remarkable longevity without losing its airy aromatic lift.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "Effortless year-round signature — sharp enough for tailoring, relaxed enough for coastal travel.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
    ],
  },
  "gucci-flora": {
    slug: "gucci-flora",
    index: "08",
    name: "Gucci Flora",
    family: "FRESH FLORAL",
    accord: "OSMANTHUS & ROSE",
    occasion: "DAYLIGHT",
    rating: "4.8",
    reviewCount: 109,
    sizes: [
      { label: "30 ML", price: 349, compareAtPrice: 399 },
      { label: "50 ML", price: 449, compareAtPrice: 499 },
    ],
    gallery: [
      "/best-sellers/gucci_flora.webp",
      "/collection/womens_collection.webp",
      "/review/bliss_flora.webp",
    ],
    aboutImage: "/collection/womens_collection.webp",
    paragraphs: [
      "Gucci Flora captures a sunlit botanical conservatory at first bloom — bright mandarin zest and crisp pear blossom lifting dewy garden peony.",
      "At its core, velvety osmanthus petals, Turkish rose, and creamy white gardenia unfold with lush botanical depth.",
      "Golden patchouli and sheer sandalwood anchor the floral heart so it lingers warmly on skin long after sunset.",
    ],
    notes: {
      top: "Mandarin Zest · Dewy Peony · Pear Blossom",
      heart: "Osmanthus Petal · Turkish Rose · White Gardenia",
      base: "Golden Patchouli · Brown Sugar · Sheer Sandalwood",
    },
    impressions: [
      {
        rating: "5.0 / 5.0",
        quote:
          "Luminous osmanthus and gardenia without feeling heavy — my favorite sunlit floral alongside Pink Chiffon.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "Bright mandarin lifts the rose and patchouli into something effortlessly joyful and poised.",
        author: "Tara Sengupta",
        location: "NEW DELHI, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "Lasts easily from morning brunch through late evening without needing a touch-up.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
    ],
  },
  "bliss-flora-reserve": {
    slug: "bliss-flora-reserve",
    index: "09",
    name: "Bliss Flora Reserve",
    family: "FLORAL ATTAR",
    accord: "CRIMSON POPPY & ROSE",
    occasion: "EVENING",
    rating: "4.9",
    reviewCount: 82,
    sizes: [
      { label: "30 ML", price: 699, compareAtPrice: 799 },
      { label: "50 ML", price: 899, compareAtPrice: 999 },
    ],
    gallery: [
      "/review/bliss_flora.webp",
      "/collection/womens_collection.webp",
      "/featured_products/pink-chiffon-featured.webp",
    ],
    aboutImage: "/review/bliss_flora.webp",
    paragraphs: [
      "Bliss Flora Reserve celebrates traditional Indian hydro-distillation — crimson poppy petals and dawn Damask rose captured directly into sandalwood oil.",
      "Dense yet translucent, its velvet iris heart reveals warm saffron spice without alcohol volatility.",
      "Designed to pulse warmly at wrist and collarbone for well over twelve hours.",
    ],
    notes: {
      top: "Red Poppy · Blood Mandarin · Saffron Mist",
      heart: "Damask Rose · Crimson Peony · Velvet Iris",
      base: "Mysore Sandalwood · Labdanum · White Musk",
    },
    impressions: [
      {
        rating: "5.0 / 5.0",
        quote:
          "Deep, velvety floral richness — feels like liquid silk alongside Pink Chiffon.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "Traditional Kannauj depth without heavy sweetness. Truly remarkable craft.",
        author: "Nandini Bose",
        location: "KOLKATA, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "A single drop lasts through an entire evening ceremony.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
    ],
  },
  "assam-reserve-oud": {
    slug: "assam-reserve-oud",
    index: "10",
    name: "Assam Reserve Oud",
    family: "PURE WOOD ATTAR",
    accord: "SINGLE-HARVEST OUD",
    occasion: "COLLECTOR",
    rating: "5.0",
    reviewCount: 64,
    sizes: [
      { label: "30 ML", price: 1199, compareAtPrice: 1399 },
      { label: "50 ML", price: 1499, compareAtPrice: 1699 },
    ],
    gallery: [
      "/featured_products/oud_malaki_mobile.webp",
      "/featured_products/featured_oud_malaki.webp",
      "/review/oud_malaki.webp",
    ],
    aboutImage: "/featured_products/featured_oud_malaki.webp",
    paragraphs: [
      "Assam Reserve Oud is released in numbered micro-batches, honoring unblended wild agarwood heartwood cured over cedar embers.",
      "Warm saffron threads and black cardamom open into smoked leather and sacred myrrh resin.",
      "A collector's edition bottled exclusively for cold evenings and formal occasions.",
    ],
    notes: {
      top: "Aged Saffron · Black Cardamom · Clove Bud",
      heart: "Wild Assam Agarwood · Smoked Leather · Myrrh",
      base: "Labdanum Resin · Dark Patchouli · Ambergris",
    },
    impressions: [
      {
        rating: "5.0 / 5.0",
        quote:
          "Monumental wood character. Makes Whisky Smoke and Oud Malaki feel like sibling chapters of one grand story.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
      {
        rating: "5.0 / 5.0",
        quote:
          "Pure resinous poise from the first breath to twenty-four hours later on wool.",
        author: "Zayd Qureshi",
        location: "HYDERABAD, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "Worth waiting for every small-batch seasonal release.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
    ],
  },
  "dream-flower": {
    slug: "dream-flower",
    index: "11",
    name: "Dream Flower",
    family: "ROOM FRAGRANCE",
    accord: "BOTANICAL MIST",
    occasion: "LIVING SPACE",
    rating: "4.8",
    reviewCount: 91,
    sizes: [
      { label: "30 ML", price: 249, compareAtPrice: 299 },
      { label: "50 ML", price: 299, compareAtPrice: 399 },
    ],
    gallery: [
      "/collection/room_fragrance.webp",
      "/collection/room_mobile.webp",
      "/brandValue.webp",
    ],
    aboutImage: "/collection/room_mobile.webp",
    paragraphs: [
      "Dream Flower transforms quiet architectural spaces with dewy bergamot, midnight blossom, and creamy Indian sandalwood.",
      "Formulated without harsh propellants, a fine mist settles gently across linen curtains and upholstery.",
      "Leaves rooms serene, warm, and subtly perfumed from morning coffee through dusk.",
    ],
    notes: {
      top: "Midnight Blossom · Dewy Bergamot · Neroli",
      heart: "Garden Jasmine · Ylang Petal · Soft Orris",
      base: "Warm Sandalwood · Cedar Mist · Clean Musk",
    },
    impressions: [
      {
        rating: "4.9 / 5.0",
        quote:
          "Turns our living space into a calm sunlit sanctuary without ever feeling synthetic.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "Soft sandalwood lingers beautifully on linen curtains for days.",
        author: "Kavya Menon",
        location: "BENGALURU, INDIA",
      },
      {
        rating: "4.8 / 5.0",
        quote:
          "Paired with White Oud for evening hosting — effortlessly atmospheric.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
    ],
  },
  "lavender-luxe": {
    slug: "lavender-luxe",
    index: "12",
    name: "Lavender Luxe",
    family: "ROOM FRAGRANCE",
    accord: "HERBAL CEDAR",
    occasion: "SANCTUARY",
    rating: "4.9",
    reviewCount: 103,
    sizes: [
      { label: "30 ML", price: 299, compareAtPrice: 349 },
      { label: "50 ML", price: 349, compareAtPrice: 449 },
    ],
    gallery: [
      "/review/fragrances.webp",
      "/collection/room_fragrance.webp",
      "/brandValue.webp",
    ],
    aboutImage: "/review/fragrances.webp",
    paragraphs: [
      "Lavender Luxe distills crisp high-altitude lavender and cool eucalyptus leaf over white peony and dry atlas cedarwood.",
      "Crafted as an evening ritual mist for bedrooms, studies, and freshly pressed linens.",
      "Calming, dry, and restorative without artificial sweetness.",
    ],
    notes: {
      top: "High-Altitude Lavender · Eucalyptus · Bergamot",
      heart: "White Peony · Clary Sage · Chamomile",
      base: "Atlas Cedarwood · Dry Vetiver · Linen Musk",
    },
    impressions: [
      {
        rating: "5.0 / 5.0",
        quote:
          "Dry mountain lavender anchored by clean cedar — our nightly bedroom ritual.",
        author: "Aisha Khan",
        location: "MUMBAI, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "Crisp eucalyptus lift makes any study space feel freshly aired after rain.",
        author: "Rohan Mehta",
        location: "BENGALURU, INDIA",
      },
      {
        rating: "4.9 / 5.0",
        quote:
          "Minimalist glass spray that sits quietly on our limestone console.",
        author: "Sana Ali",
        location: "NEW DELHI, INDIA",
      },
    ],
  },
};

export function getProductDetail(slug: string): ProductDetailData | null {
  return PRODUCT_DETAILS[slug] ?? null;
}

export type ArchiveCategory =
  | "ALL"
  | "PERFUMES"
  | "ATTARS"
  | "ROOM FRAGRANCES";
export type ArchiveGender = "Men" | "Women" | "Unisex";
export type ArchiveOlfactoryNote =
  | "Floral"
  | "Woody"
  | "Oriental"
  | "Fresh"
  | "Smoky";
export type ArchiveAvailability = "In Stock" | "Out of Stock";

export interface ShopArchiveProduct {
  id: string;
  index: string;
  name: string;
  category: Exclude<ArchiveCategory, "ALL">;
  gender: ArchiveGender;
  olfactoryNotes: ArchiveOlfactoryNote[];
  notesLine: string;
  price: number;
  compareAtPrice: number;
  inStock: boolean;
  featuredRank: number;
  image: string;
}

export const SHOP_ARCHIVE_PRODUCTS: ShopArchiveProduct[] = [
  {
    id: "pink-chiffon",
    index: "01",
    name: "Pink Chiffon",
    category: "PERFUMES",
    gender: "Women",
    olfactoryNotes: ["Floral", "Fresh"],
    notesLine: "PINK PEONY · BERGAMOT · RED BERRIES",
    price: 399,
    compareAtPrice: 499,
    inStock: true,
    featuredRank: 1,
    image: "/best-sellers/pink_cheffron.webp",
  },
  {
    id: "oud-malaki",
    index: "02",
    name: "Oud Malaki",
    category: "PERFUMES",
    gender: "Men",
    olfactoryNotes: ["Woody", "Oriental"],
    notesLine: "AGED OUD · SMOKED ROSE · AMBER",
    price: 449,
    compareAtPrice: 499,
    inStock: true,
    featuredRank: 2,
    image: "/best-sellers/oud_malaki.webp",
  },
  {
    id: "white-oud",
    index: "03",
    name: "White Oud",
    category: "PERFUMES",
    gender: "Unisex",
    olfactoryNotes: ["Woody", "Oriental"],
    notesLine: "WHITE OUD · CASHMERE MUSK · CEDAR",
    price: 449,
    compareAtPrice: 499,
    inStock: true,
    featuredRank: 3,
    image: "/best-sellers/white_oud.webp",
  },
  {
    id: "whisky-smoke",
    index: "04",
    name: "Whisky Smoke",
    category: "PERFUMES",
    gender: "Men",
    olfactoryNotes: ["Smoky", "Woody"],
    notesLine: "BOURBON ACCORD · TOBACCO · VANILLA",
    price: 449,
    compareAtPrice: 499,
    inStock: true,
    featuredRank: 4,
    image: "/best-sellers/whisky_smoke.webp",
  },
  {
    id: "vip-men",
    index: "05",
    name: "VIP Men",
    category: "PERFUMES",
    gender: "Men",
    olfactoryNotes: ["Smoky", "Fresh"],
    notesLine: "CAVIAR PEPPER · KINGWOOD · AMBER",
    price: 399,
    compareAtPrice: 499,
    inStock: true,
    featuredRank: 5,
    image: "/best-sellers/vip_men.webp",
  },
  {
    id: "tam-dao",
    index: "06",
    name: "Tam Dao",
    category: "PERFUMES",
    gender: "Unisex",
    olfactoryNotes: ["Woody"],
    notesLine: "MYSORE SANDALWOOD · CYPRESS · CEDAR",
    price: 449,
    compareAtPrice: 499,
    inStock: true,
    featuredRank: 6,
    image: "/best-sellers/tamdao.webp",
  },
  {
    id: "bleu-de-chanel",
    index: "07",
    name: "Bleu de Chanel",
    category: "PERFUMES",
    gender: "Men",
    olfactoryNotes: ["Fresh", "Woody"],
    notesLine: "CALABRIAN LEMON · INCENSE · VETIVER",
    price: 449,
    compareAtPrice: 499,
    inStock: true,
    featuredRank: 7,
    image: "/best-sellers/Bleu_de_chanel.webp",
  },
  {
    id: "gucci-flora",
    index: "08",
    name: "Gucci Flora",
    category: "PERFUMES",
    gender: "Women",
    olfactoryNotes: ["Floral", "Fresh"],
    notesLine: "DEWY PEONY · OSMANTHUS · PATCHOULI",
    price: 399,
    compareAtPrice: 499,
    inStock: true,
    featuredRank: 8,
    image: "/best-sellers/gucci_flora.webp",
  },
  {
    id: "bliss-flora-reserve",
    index: "09",
    name: "Bliss Flora Reserve",
    category: "ATTARS",
    gender: "Women",
    olfactoryNotes: ["Floral", "Oriental"],
    notesLine: "RED POPPY · DAMASK ROSE · SANDALWOOD",
    price: 699,
    compareAtPrice: 799,
    inStock: true,
    featuredRank: 9,
    image: "/review/bliss_flora.webp",
  },
  {
    id: "assam-reserve-oud",
    index: "10",
    name: "Assam Reserve Oud",
    category: "ATTARS",
    gender: "Men",
    olfactoryNotes: ["Woody", "Oriental", "Smoky"],
    notesLine: "WILD ASSAM OUD · SAFFRON · LABDANUM",
    price: 1199,
    compareAtPrice: 1399,
    inStock: false,
    featuredRank: 10,
    image: "/featured_products/oud_malaki_mobile.webp",
  },
  {
    id: "dream-flower",
    index: "11",
    name: "Dream Flower",
    category: "ROOM FRAGRANCES",
    gender: "Unisex",
    olfactoryNotes: ["Floral", "Fresh"],
    notesLine: "MIDNIGHT BLOSSOM · SANDALWOOD · CITRUS",
    price: 299,
    compareAtPrice: 399,
    inStock: true,
    featuredRank: 11,
    image: "/collection/room_fragrance.webp",
  },
  {
    id: "lavender-luxe",
    index: "12",
    name: "Lavender Luxe",
    category: "ROOM FRAGRANCES",
    gender: "Unisex",
    olfactoryNotes: ["Fresh", "Floral"],
    notesLine: "CALMING LAVENDER · PEONY · WHITE CEDAR",
    price: 349,
    compareAtPrice: 449,
    inStock: true,
    featuredRank: 12,
    image: "/review/fragrances.webp",
  },
];
