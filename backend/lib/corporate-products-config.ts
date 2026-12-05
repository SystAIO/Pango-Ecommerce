/**
 * Admin-managed content for the three corporate product pages:
 * T Shirt → Polo / Round-neck, and Hoodie.
 *
 * The corporate app loads this on the server and overlays it on its bundled
 * catalogue so every visible text, price and gallery image can be edited from
 * Admin → Customize Product.
 */

export type CorporateProductKey = "polo" | "roundNeck" | "hoodie";

export type ProductColorConfig = {
  name: string;
  hex: string;
  image: string;
  backImage: string;
};

export type PriceSlabConfig = {
  min: number;
  max: number;
  label: string;
  price: number;
};

export type ProductPageConfig = {
  name: string;
  eyebrow: string;
  title: string;
  kind: string;
  basePrice: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  orders: string;
  gallery: string[];
  colors: ProductColorConfig[];
  fabrics: string[];
  slabs: PriceSlabConfig[];
  sizes: string[];
  details: string[];
  ctaLabel: string;
  assurance: string;
};

export type CorporateProductsConfig = Record<CorporateProductKey, ProductPageConfig>;

export const PRODUCT_PAGE_KEYS: CorporateProductKey[] = ["polo", "roundNeck", "hoodie"];

const commonSizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"];

const teeRawColors: [string, string, string][] = [
  ["Black", "black", "#1c1c1e"], ["Navy", "navy", "#1b2f63"], ["Red", "red", "#c0272d"],
  ["Gray", "gray", "#a9a9a9"], ["White", "white", "#f4f4f4"], ["Maroon", "maroon", "#6d1f2e"],
  ["Royal Blue", "royal-blue", "#204a9c"], ["Orange", "orange", "#e2701e"],
  ["Purple", "purple", "#6f3d9c"], ["Pink", "pink", "#e9a3b8"], ["Yellow", "yellow", "#e8c327"],
  ["Sky Blue", "sky-blue", "#8fc3e6"], ["Dark Green", "dark-green", "#1c5237"],
  ["Lime", "lime", "#9fc62a"], ["Green", "green", "#2f8a4d"],
];

const hoodieRawColors: [string, string, string][] = [
  ["Black", "black", "#1c1c1e"], ["Navy", "navy", "#1b2f63"], ["Gray", "gray", "#9b9b9b"],
  ["Maroon", "maroon", "#6d1f2e"], ["Royal Blue", "royal-blue", "#204a9c"],
];

const teeColors: ProductColorConfig[] = teeRawColors.map(([name, slug, hex]) => ({
  name, hex,
  image: `/images/studio/tee-front-${slug}.png`,
  backImage: `/images/studio/tee-back-${slug}.png`,
}));
const hoodieColors: ProductColorConfig[] = hoodieRawColors.map(([name, slug, hex]) => ({
  name, hex,
  image: `/images/studio/hoodie-${slug}-front.png`,
  backImage: `/images/studio/hoodie-${slug}-back.png`,
}));

const qtyRanges: [number, number, string][] = [
  [2, 2, "2 pcs"], [3, 5, "3-5 pcs"], [6, 10, "6-10 pcs"], [11, 14, "11-14 pcs"],
  [15, 19, "15-19 pcs"], [20, 29, "20-29 pcs"], [30, 49, "30-49 pcs"],
  [50, 75, "50-75 pcs"], [76, 9999, "76-100 pcs"],
];
const teeSlabs = (prices: number[]): PriceSlabConfig[] =>
  qtyRanges.map(([min, max, label], index) => ({ min, max, label, price: prices[index] }));
const defaultTeeSlabs = teeSlabs([761, 672, 577, 557, 546, 519, 494, 462, 430]);
const defaultHoodieSlabs = teeSlabs([1120, 986, 851, 818, 806, 762, 728, 683, 638]);

export const DEFAULT_PRODUCT_PAGES: CorporateProductsConfig = {
  polo: {
    name: "Polo T-Shirt",
    eyebrow: "Polo T-Shirts",
    title: "Customized Polo T-Shirt With Your Company Logo",
    kind: "Printed T-Shirts",
    basePrice: 761,
    mrp: 915,
    rating: 4.3,
    reviewCount: 1024,
    orders: "12,240+ Orders Delivered",
    gallery: ["/images/studio/tee-front-navy.png", "/images/real/tee-lifestyle.jpg", "/images/real/tee-flatlay.jpg"],
    colors: teeColors,
    fabrics: ["SAP", "Melange", "Cotton", "Spun"],
    slabs: defaultTeeSlabs,
    sizes: commonSizes,
    details: [
      "200 GSM matty-cotton blend — lightweight, breathable and wrinkle resistant",
      "DTF printing, done in-house; front and back printing available",
      "Soft ribbed collar with premium button binding",
      "Sizes S to 4XL · Loose packaging · GST invoice available",
    ],
    ctaLabel: "Design Your Polo T-Shirt",
    assurance: "We'll Send Design for Approval After Order Is Placed/Confirmed",
  },
  roundNeck: {
    name: "Round Neck T-Shirt",
    eyebrow: "Round-neck T-Shirts",
    title: "Customized Round Neck T-Shirt With Your Company Logo",
    kind: "Printed Round Neck T-Shirts",
    basePrice: 761,
    mrp: 915,
    rating: 4.3,
    reviewCount: 1024,
    orders: "12,240+ Orders Delivered",
    gallery: ["/images/studio/tee-front-navy.png", "/images/real/friends-tees.jpg", "/images/real/tee-flatlay.jpg"],
    colors: teeColors,
    fabrics: ["Cotton", "Lykra", "Polyster", "Activewear"],
    slabs: defaultTeeSlabs,
    sizes: commonSizes,
    details: [
      "180 GSM cotton-rich fabric — soft, breathable and easy to wear all day",
      "DTF printing, done in-house; front and back printing available",
      "Classic ribbed round neck with double-stitched seams",
      "Sizes S to 4XL · Loose packaging · GST invoice available",
    ],
    ctaLabel: "Design Your Round Neck T-Shirt",
    assurance: "We'll Send Design for Approval After Order Is Placed/Confirmed",
  },
  hoodie: {
    name: "Hoodies",
    eyebrow: "Custom Hoodies",
    title: "Customized Hoodies With Your Company Logo",
    kind: "Printed Hoodies",
    basePrice: 1120,
    mrp: 1344,
    rating: 4.5,
    reviewCount: 864,
    orders: "8,600+ Orders Delivered",
    gallery: ["/images/studio/hoodie-navy-front.png", "/images/real/hoodie-lifestyle.jpg", "/images/real/hoodie-portrait.jpg"],
    colors: hoodieColors,
    fabrics: [],
    slabs: defaultHoodieSlabs,
    sizes: commonSizes,
    details: [
      "Heavyweight fleece — soft inside, durable outside",
      "DTF printing with your logo on the chest and back",
      "Double-stitched seams, ribbed cuffs and a kangaroo pocket",
      "Sizes S to 4XL · Loose packaging · GST invoice available",
    ],
    ctaLabel: "Design Your Hoodies",
    assurance: "We'll Send Design for Approval After Order Is Placed/Confirmed",
  },
};

function obj(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function str(value: unknown, fallback: string, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : fallback;
}

function safeUrl(value: unknown, fallback: string): string {
  const raw = str(value, fallback, 2000);
  return /^(https?:\/\/|\/)/i.test(raw) ? raw : fallback;
}

function num(value: unknown, fallback: number, min: number, max: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.min(max, Math.max(min, parsed)) : fallback;
}

function list(
  value: unknown,
  fallback: string[],
  max: number,
  maxLength = 160,
  allowEmpty = false
): string[] {
  if (!Array.isArray(value)) return [...fallback];
  const items = value
    .filter((entry): entry is string => typeof entry === "string")
    .map((entry) => entry.trim().slice(0, maxLength))
    .filter(Boolean)
    .slice(0, max);
  return items.length || allowEmpty ? items : [...fallback];
}

function mergeColors(value: unknown, fallback: ProductColorConfig[]): ProductColorConfig[] {
  if (!Array.isArray(value) || value.length === 0) return fallback.map((color) => ({ ...color }));
  const colors = value.slice(0, 20).map((entry, index) => {
    const raw = obj(entry);
    const defaults = fallback[index] ?? fallback[0];
    const hexRaw = str(raw.hex, defaults.hex, 7);
    const hex = /^#?[0-9a-fA-F]{6}$/.test(hexRaw)
      ? (hexRaw.startsWith("#") ? hexRaw : `#${hexRaw}`)
      : defaults.hex;
    return {
      name: str(raw.name, defaults.name, 60) || defaults.name,
      hex,
      image: safeUrl(raw.image, defaults.image),
      backImage: safeUrl(raw.backImage, defaults.backImage),
    };
  });
  return colors.length ? colors : fallback.map((color) => ({ ...color }));
}

function mergeSlabs(value: unknown, fallback: PriceSlabConfig[]): PriceSlabConfig[] {
  if (!Array.isArray(value) || value.length === 0) return fallback.map((slab) => ({ ...slab }));
  const slabs = value.slice(0, 12).map((entry, index) => {
    const raw = obj(entry);
    const defaults = fallback[index] ?? fallback[0];
    const min = Math.max(1, Math.round(Number(raw.min) || defaults.min));
    const max = Math.max(min, Math.round(Number(raw.max) || defaults.max));
    return {
      min,
      max,
      label: str(raw.label, defaults.label, 40),
      price: Math.max(1, Math.round(Number(raw.price) || defaults.price)),
    };
  });
  return slabs.length ? slabs : fallback.map((slab) => ({ ...slab }));
}

function mergePage(value: unknown, fallback: ProductPageConfig): ProductPageConfig {
  const raw = obj(value);
  const galleryValues = Array.isArray(raw.gallery) ? raw.gallery : [];
  const galleryLength = Math.max(fallback.gallery.length, Math.min(galleryValues.length, 6));
  const gallery = Array.from({ length: galleryLength }, (_, index) =>
    safeUrl(galleryValues[index], fallback.gallery[index] ?? fallback.gallery[0])
  );
  return {
    name: str(raw.name, fallback.name, 120),
    eyebrow: str(raw.eyebrow, fallback.eyebrow, 120),
    title: str(raw.title, fallback.title, 240),
    kind: str(raw.kind, fallback.kind, 160),
    basePrice: num(raw.basePrice, fallback.basePrice, 1, 1000000),
    mrp: num(raw.mrp, fallback.mrp, 1, 1000000),
    rating: num(raw.rating, fallback.rating, 1, 5),
    reviewCount: num(raw.reviewCount, fallback.reviewCount, 0, 10000000),
    orders: str(raw.orders, fallback.orders, 120),
    gallery,
    colors: mergeColors(raw.colors, fallback.colors),
    slabs: mergeSlabs(raw.slabs, fallback.slabs),
    fabrics: list(raw.fabrics, fallback.fabrics, 8, 60, true),
    sizes: list(raw.sizes, fallback.sizes, 12, 12),
    details: list(raw.details, fallback.details, 10, 300),
    ctaLabel: str(raw.ctaLabel, fallback.ctaLabel, 120),
    assurance: str(raw.assurance, fallback.assurance, 240),
  };
}

export function mergeProductPages(value: unknown): CorporateProductsConfig {
  const raw = obj(value);
  return {
    polo: mergePage(raw.polo, DEFAULT_PRODUCT_PAGES.polo),
    roundNeck: mergePage(raw.roundNeck, DEFAULT_PRODUCT_PAGES.roundNeck),
    hoodie: mergePage(raw.hoodie, DEFAULT_PRODUCT_PAGES.hoodie),
  };
}
