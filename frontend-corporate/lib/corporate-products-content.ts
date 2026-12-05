/**
 * Server-side loader for admin-edited corporate product pages.
 * Mirrors backend/lib/corporate-products-config.ts; falls back to the bundled
 * catalogue when the backend is unavailable.
 */

import {
  products,
  type CorporateProduct,
  type FabricOption,
} from "./products";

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
  fabricPrices: Record<string, number[]>;
  slabs: PriceSlabConfig[];
  sizes: string[];
  details: string[];
  ctaLabel: string;
  assurance: string;
};

export type ProductKey = "polo" | "roundNeck" | "hoodie";
export type ProductPages = Record<ProductKey, ProductPageConfig>;

const sizes = ["S", "M", "L", "XL", "2XL", "3XL"];

const teeColors: ProductColorConfig[] = [
  ["Black", "#1c1c1e", "/images/studio/tee-front-black.png"],
  ["Navy", "#1b2f63", "/images/studio/tee-front-navy.png"],
  ["White", "#f4f4f4", "/images/studio/tee-front-white.png"],
  ["Wine", "#6d1f2e", "/images/studio/tee-front-maroon.png"],
  ["Gray", "#a9a9a9", "/images/studio/tee-front-gray.png"],
  ["B.Green", "#1c5237", "/images/studio/tee-front-darkgreen.png"],
  ["Sky", "#8fc3e6", "/images/studio/tee-front-skyblue.png"],
].map(([name, hex, image]) => ({ name, hex, image, backImage: image.replace("-front-", "-back-") }));

const hoodieColors: ProductColorConfig[] = [
  ["Black", "#1c1c1e", "/images/studio/hoodie-black-front.png"],
  ["Gray", "#9b9b9b", "/images/studio/hoodie-gray-front.png"],
  ["Wine", "#6d1f2e", "/images/studio/hoodie-maroon-front.png"],
  ["Navy", "#1b2f63", "/images/studio/hoodie-navy-front.png"],
].map(([name, hex, image]) => ({ name, hex, image, backImage: image.replace("-front-", "-back-") }));

const ranges: [number, number, string][] = [
  [2, 2, "2"], [3, 10, "3-10"], [11, 20, "11-20"], [21, 50, "21-50"],
  [51, 75, "51-75"], [76, 100, "76-100"], [101, 9999, "100 and above"],
];
const makeSlabs = (prices: number[]): PriceSlabConfig[] =>
  ranges.map(([min, max, label], index) => ({ min, max, label, price: prices[index] ?? prices[prices.length - 1] }));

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
const poloSlabs = makeSlabs(poloFabricPrices.activewear);
const roundNeckSlabs = makeSlabs(roundNeckFabricPrices.activewear);
const hoodieSlabs = makeSlabs([1100, 1045, 993, 943, 896, 851, 809]);

export const DEFAULT_PRODUCT_PAGES: ProductPages = {
  polo: {
    name: "Polo T-Shirt", eyebrow: "Polo T-Shirts",
    title: "Customized Polo T-Shirt With Your Company Logo", kind: "Printed T-Shirts",
    basePrice: 400, mrp: 500, rating: 4.3, reviewCount: 1024,
    orders: "12,240+ Orders Delivered",
    gallery: ["/images/studio/tee-front-navy.png", "/images/real/tee-lifestyle.jpg", "/images/real/tee-flatlay.jpg"],
    colors: teeColors,
    fabrics: ["Activewear", "Spun", "100% Cotton", "Cotton Spandex"],
    fabricPrices: poloFabricPrices,
    slabs: poloSlabs, sizes,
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
    name: "Round Neck T-Shirt", eyebrow: "Round-neck T-Shirts",
    title: "Customized Round Neck T-Shirt With Your Company Logo", kind: "Printed Round Neck T-Shirts",
    basePrice: 350, mrp: 440, rating: 4.3, reviewCount: 1024,
    orders: "12,240+ Orders Delivered",
    gallery: ["/images/studio/tee-front-navy.png", "/images/real/friends-tees.jpg", "/images/real/tee-flatlay.jpg"],
    colors: teeColors,
    fabrics: ["Activewear", "100% Cotton", "Cotton Spandex"],
    fabricPrices: roundNeckFabricPrices,
    slabs: roundNeckSlabs, sizes,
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
    name: "Hoodies", eyebrow: "Custom Hoodies",
    title: "Customized Hoodies With Your Company Logo", kind: "Printed Hoodies",
    basePrice: 1100, mrp: 1320, rating: 4.5, reviewCount: 864,
    orders: "8,600+ Orders Delivered",
    gallery: ["/images/studio/hoodie-navy-front.png", "/images/real/hoodie-lifestyle.jpg", "/images/real/hoodie-portrait.jpg"],
    colors: hoodieColors,
    fabrics: [],
    fabricPrices: {},
    slabs: hoodieSlabs, sizes,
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

export async function getProductPages(): Promise<ProductPages> {
  const backend = process.env.BACKEND_URL ?? "http://127.0.0.1:4100";
  try {
    const response = await fetch(`${backend}/api/corporate-products`, { cache: "no-store" });
    if (!response.ok) return DEFAULT_PRODUCT_PAGES;
    const data = (await response.json()) as Partial<ProductPages> | null;
    if (!data?.polo || !data?.roundNeck || !data?.hoodie) return DEFAULT_PRODUCT_PAGES;
    return {
      polo: { ...DEFAULT_PRODUCT_PAGES.polo, ...data.polo },
      roundNeck: { ...DEFAULT_PRODUCT_PAGES.roundNeck, ...data.roundNeck },
      hoodie: { ...DEFAULT_PRODUCT_PAGES.hoodie, ...data.hoodie },
    };
  } catch {
    return DEFAULT_PRODUCT_PAGES;
  }
}

const SIZE_DISCOUNTS = [0, 2, 4, 6, 8, 10, 12];

/** Overlay an admin-edited page config on the bundled product data. */
export function applyProductPage(
  base: CorporateProduct,
  page: ProductPageConfig
): {
  product: CorporateProduct;
  gallery: string[];
  fabrics: FabricOption[];
  slabs: PriceSlabConfig[];
  fabricPrices: Record<string, number[]>;
  ctaLabel: string;
  assurance: string;
} {
  const colors = (page.colors.length ? page.colors : teeColors).map((color, index) => ({
    name: color.name || `Colour ${index + 1}`,
    slug: color.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || `color-${index + 1}`,
    hex: color.hex,
    image: color.image,
    backImage: color.backImage,
  }));
  const product: CorporateProduct = {
    ...base,
    colors,
    name: page.name,
    title: page.title,
    kind: page.kind,
    basePrice: page.basePrice,
    mrp: page.mrp,
    rating: page.rating,
    reviewCount: page.reviewCount,
    orders: page.orders,
    details: page.details,
    sizes: page.sizes.map((label, index) => ({
      label,
      discount: SIZE_DISCOUNTS[index] ?? 0,
    })),
  };
  const fabrics = page.fabrics.map((name) => ({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  }));
  return {
    product,
    gallery: page.gallery,
    fabrics,
    slabs: page.slabs.length ? page.slabs : hoodieSlabs,
    fabricPrices: Object.fromEntries(
      Object.entries(page.fabricPrices ?? {}).map(([name, prices]) => [name.toLowerCase(), prices])
    ),
    ctaLabel: page.ctaLabel,
    assurance: page.assurance,
  };
}
