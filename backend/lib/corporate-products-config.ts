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
  /** Price per piece for each fabric, aligned with `slabs` (keyed by fabric name). */
  fabricPrices: Record<string, number[]>;
  slabs: PriceSlabConfig[];
  sizes: string[];
  details: string[];
  ctaLabel: string;
  assurance: string;
};

export type CorporateProductsConfig = Record<CorporateProductKey, ProductPageConfig>;

export const PRODUCT_PAGE_KEYS: CorporateProductKey[] = ["polo", "roundNeck", "hoodie"];

const commonSizes = ["S", "M", "L", "XL", "2XL", "3XL"];

/** Polo palette — basic colours, one garment image per colour (admin-editable). */
const poloRawColors: [string, string, string][] = [
  ["Black", "#1c1c1e", "/images/studio/tee-front-black.png"],
  ["Navy", "#1b2f63", "/images/studio/tee-front-navy.png"],
  ["White", "#f4f4f4", "/images/studio/tee-front-white.png"],
  ["Wine", "#6d1f2e", "/images/studio/tee-front-maroon.png"],
  ["Gray", "#a9a9a9", "/images/studio/tee-front-gray.png"],
  ["B.Green", "#1c5237", "/images/studio/tee-front-darkgreen.png"],
  ["Sky", "#8fc3e6", "/images/studio/tee-front-skyblue.png"],
];

const backFor = (image: string) => image.replace("-front-", "-back-");

const hoodieRawColors: [string, string, string][] = [
  ["Black", "#1c1c1e", "/images/studio/hoodie-black-front.png"],
  ["Gray", "#9b9b9b", "/images/studio/hoodie-gray-front.png"],
  ["Wine", "#6d1f2e", "/images/studio/hoodie-maroon-front.png"],
  ["Navy", "#1b2f63", "/images/studio/hoodie-navy-front.png"],
];

const makeColors = (rows: [string, string, string][]): ProductColorConfig[] =>
  rows.map(([name, hex, image]) => ({ name, hex, image, backImage: backFor(image) }));

const teeColors = makeColors(poloRawColors);
const hoodieColors = makeColors(hoodieRawColors);

/** Quantity palette — seven slabs used on every corporate product page. */
const qtyRanges: [number, number, string][] = [
  [2, 2, "2"], [3, 10, "3-10"], [11, 20, "11-20"], [21, 50, "21-50"],
  [51, 75, "51-75"], [76, 100, "76-100"], [101, 9999, "100 and above"],
];
const makeSlabs = (prices: number[]): PriceSlabConfig[] =>
  qtyRanges.map(([min, max, label], index) => ({ min, max, label, price: prices[index] ?? prices[prices.length - 1] ?? 0 }));

const poloFabricPrices: Record<string, number[]> = {
  activewear: [400, 380, 360, 340, 325, 300, 295],
  spun: [500, 475, 450, 428, 400, 386, 367],
  "100% cotton": [600, 570, 541, 514, 489, 464, 441],
  "cotton spandex": [750, 712, 677, 643, 610, 580, 550],
};
const roundNeckFabricPrices: Record<string, number[]> = {
  activewear: [350, 332, 315, 300, 285, 270, 255],
  "100% cotton": [450, 427, 406, 385, 366, 348, 330],
  "cotton spandex": [550, 522, 496, 471, 447, 425, 404],
};
const defaultPoloSlabs = makeSlabs(poloFabricPrices.activewear);
const defaultRoundNeckSlabs = makeSlabs(roundNeckFabricPrices.activewear);
/** Hoodie: starts at ₹1100, each quantity slab is ~5% below the previous one. */
const defaultHoodieSlabs = makeSlabs([1100, 1045, 993, 943, 896, 851, 809]);

export const DEFAULT_PRODUCT_PAGES: CorporateProductsConfig = {
  polo: {
    name: "Polo T-Shirt",
    eyebrow: "Polo T-Shirts",
    title: "Customized Polo T-Shirt With Your Company Logo",
    kind: "Printed T-Shirts",
    basePrice: 400,
    mrp: 500,
    rating: 4.3,
    reviewCount: 1024,
    orders: "12,240+ Orders Delivered",
    gallery: ["/images/studio/tee-front-navy.png", "/images/real/tee-lifestyle.jpg", "/images/real/tee-flatlay.jpg"],
    colors: teeColors,
    fabrics: ["Activewear", "Spun", "100% Cotton", "Cotton Spandex"],
    fabricPrices: poloFabricPrices,
    slabs: defaultPoloSlabs,
    sizes: commonSizes,
    details: [
      "200 GSM matty-cotton blend — lightweight, breathable and wrinkle resistant",
      "DTF printing, done in-house; front and back printing available",
      "Soft ribbed collar with premium button binding",
      "Sizes S to 3XL · Loose packaging · GST invoice available",
    ],
    ctaLabel: "Design Your Polo T-Shirt",
    assurance: "We'll Send Design for Approval After Order Is Placed/Confirmed",
  },
  roundNeck: {
    name: "Round Neck T-Shirt",
    eyebrow: "Round-neck T-Shirts",
    title: "Customized Round Neck T-Shirt With Your Company Logo",
    kind: "Printed Round Neck T-Shirts",
    basePrice: 350,
    mrp: 440,
    rating: 4.3,
    reviewCount: 1024,
    orders: "12,240+ Orders Delivered",
    gallery: ["/images/studio/tee-front-navy.png", "/images/real/friends-tees.jpg", "/images/real/tee-flatlay.jpg"],
    colors: teeColors,
    fabrics: ["Activewear", "100% Cotton", "Cotton Spandex"],
    fabricPrices: roundNeckFabricPrices,
    slabs: defaultRoundNeckSlabs,
    sizes: commonSizes,
    details: [
      "180 GSM cotton-rich fabric — soft, breathable and easy to wear all day",
      "DTF printing, done in-house; front and back printing available",
      "Classic ribbed round neck with double-stitched seams",
      "Sizes S to 3XL · Loose packaging · GST invoice available",
    ],
    ctaLabel: "Design Your Round Neck T-Shirt",
    assurance: "We'll Send Design for Approval After Order Is Placed/Confirmed",
  },
  hoodie: {
    name: "Hoodies",
    eyebrow: "Custom Hoodies",
    title: "Customized Hoodies With Your Company Logo",
    kind: "Printed Hoodies",
    basePrice: 1100,
    mrp: 1320,
    rating: 4.5,
    reviewCount: 864,
    orders: "8,600+ Orders Delivered",
    gallery: ["/images/studio/hoodie-navy-front.png", "/images/real/hoodie-lifestyle.jpg", "/images/real/hoodie-portrait.jpg"],
    colors: hoodieColors,
    fabrics: [],
    fabricPrices: {},
    slabs: defaultHoodieSlabs,
    sizes: commonSizes,
    details: [
      "Heavyweight fleece — soft inside, durable outside",
      "DTF printing with your logo on the chest and back",
      "Double-stitched seams, ribbed cuffs and a kangaroo pocket",
      "Sizes S to 3XL · Loose packaging · GST invoice available",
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

/** Fabric price tables are keyed case-insensitively and aligned with the slabs. */
function mergeFabricPrices(
  value: unknown,
  fallback: Record<string, number[]>,
  slabs: PriceSlabConfig[]
): Record<string, number[]> {
  const raw = obj(value);
  const result: Record<string, number[]> = {};
  for (const [name, prices] of Object.entries(fallback)) result[name.toLowerCase()] = [...prices];
  for (const [name, prices] of Object.entries(raw)) {
    if (!Array.isArray(prices) || !name.trim()) continue;
    const values = prices
      .slice(0, slabs.length)
      .map((entry) => Math.max(1, Math.round(Number(entry) || 0)))
      .filter((entry) => entry > 0);
    result[name.trim().toLowerCase()] =
      values.length === slabs.length ? values : slabs.map((slab) => slab.price);
  }
  return result;
}

function mergePage(value: unknown, fallback: ProductPageConfig): ProductPageConfig {
  const raw = obj(value);
  const galleryValues = Array.isArray(raw.gallery) ? raw.gallery : [];
  const galleryLength = Math.max(fallback.gallery.length, Math.min(galleryValues.length, 6));
  const gallery = Array.from({ length: galleryLength }, (_, index) =>
    safeUrl(galleryValues[index], fallback.gallery[index] ?? fallback.gallery[0])
  );
  const slabs = mergeSlabs(raw.slabs, fallback.slabs);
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
    slabs,
    fabrics: list(raw.fabrics, fallback.fabrics, 8, 60, true),
    fabricPrices: mergeFabricPrices(raw.fabricPrices, fallback.fabricPrices, slabs),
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
