/**
 * Corporate product page settings, mirrored from
 * backend/lib/corporate-products-config.ts. The backend is authoritative;
 * these values are the offline fallback for Admin → Customize Product.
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

export const PAGE_KEYS: CorporateProductKey[] = ["polo", "roundNeck", "hoodie"];
