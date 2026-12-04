/**
 * Admin-managed content for the three corporate product pages:
 * T Shirt → Polo / Round-neck, and Hoodie.
 *
 * The corporate app loads this on the server and overlays it on its bundled
 * catalogue so every visible text, price and gallery image can be edited from
 * Admin → Customize Product.
 */

export type CorporateProductKey = "polo" | "roundNeck" | "hoodie";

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
  fabrics: string[];
  sizes: string[];
  details: string[];
  ctaLabel: string;
  assurance: string;
};

export type CorporateProductsConfig = Record<CorporateProductKey, ProductPageConfig>;

export const PRODUCT_PAGE_KEYS: CorporateProductKey[] = ["polo", "roundNeck", "hoodie"];

const commonSizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"];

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
    fabrics: ["SAP", "Melange", "Cotton", "Spun"],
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
    fabrics: ["Cotton", "Lykra", "Polyster", "Activewear"],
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
    fabrics: [],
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
