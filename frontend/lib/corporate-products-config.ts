/**
 * Corporate product page settings, mirrored from
 * backend/lib/corporate-products-config.ts. The backend is authoritative;
 * these values are the offline fallback for Admin → Customize Product.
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
const makeSlabs = (prices: number[]): PriceSlabConfig[] =>
  qtyRanges.map(([min, max, label], index) => ({ min, max, label, price: prices[index] }));
const teeSlabs = makeSlabs([761, 672, 577, 557, 546, 519, 494, 462, 430]);
const hoodieSlabs = makeSlabs([1120, 986, 851, 818, 806, 762, 728, 683, 638]);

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
    slabs: teeSlabs,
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
    slabs: teeSlabs,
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
    slabs: hoodieSlabs,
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

export const PAGE_KEYS: CorporateProductKey[] = ["polo", "roundNeck", "hoodie"];
