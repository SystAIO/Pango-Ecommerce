/**
 * Server-side loader for admin-edited corporate product pages.
 * Mirrors backend/lib/corporate-products-config.ts; falls back to the bundled
 * catalogue when the backend is unavailable.
 */

import {
  FABRICS_BY_CATEGORY,
  qtyPriceTable,
  qtySlabs,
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
  slabs: PriceSlabConfig[];
  sizes: string[];
  details: string[];
  ctaLabel: string;
  assurance: string;
};

export type ProductKey = "polo" | "roundNeck" | "hoodie";
export type ProductPages = Record<ProductKey, ProductPageConfig>;

const sizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"];

const toColorConfigs = (product: CorporateProduct): ProductColorConfig[] =>
  product.colors.map((color) => ({
    name: color.name, hex: color.hex, image: color.image, backImage: color.backImage,
  }));
const teeColors = toColorConfigs(products.tshirts);
const hoodieColors = toColorConfigs(products.hoodies);
const slabsFor = (slug: CorporateProduct["slug"]): PriceSlabConfig[] =>
  qtySlabs.map((slab, index) => ({
    min: slab.min, max: slab.max, label: slab.label, price: qtyPriceTable[slug][index],
  }));
const teeSlabs = slabsFor("tshirts");
const hoodieSlabs = slabsFor("hoodies");

export const DEFAULT_PRODUCT_PAGES: ProductPages = {
  polo: {
    name: "Polo T-Shirt", eyebrow: "Polo T-Shirts",
    title: "Customized Polo T-Shirt With Your Company Logo", kind: "Printed T-Shirts",
    basePrice: 761, mrp: 915, rating: 4.3, reviewCount: 1024,
    orders: "12,240+ Orders Delivered",
    gallery: ["/images/studio/tee-front-navy.png", "/images/real/tee-lifestyle.jpg", "/images/real/tee-flatlay.jpg"],
    colors: teeColors,
    fabrics: FABRICS_BY_CATEGORY.polo.map((f) => f.name),
    slabs: teeSlabs, sizes,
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
    basePrice: 761, mrp: 915, rating: 4.3, reviewCount: 1024,
    orders: "12,240+ Orders Delivered",
    gallery: ["/images/studio/tee-front-navy.png", "/images/real/friends-tees.jpg", "/images/real/tee-flatlay.jpg"],
    colors: teeColors,
    fabrics: FABRICS_BY_CATEGORY["round-neck"].map((f) => f.name),
    slabs: teeSlabs, sizes,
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
    basePrice: 1120, mrp: 1344, rating: 4.5, reviewCount: 864,
    orders: "8,600+ Orders Delivered",
    gallery: ["/images/studio/hoodie-navy-front.png", "/images/real/hoodie-lifestyle.jpg", "/images/real/hoodie-portrait.jpg"],
    colors: hoodieColors,
    fabrics: [],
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
  ctaLabel: string;
  assurance: string;
} {
  const colors = (page.colors.length ? page.colors : toColorConfigs(base)).map((color, index) => ({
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
    slabs: page.slabs.length ? page.slabs : slabsFor(base.slug),
    ctaLabel: page.ctaLabel,
    assurance: page.assurance,
  };
}
