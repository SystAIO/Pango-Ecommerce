/** Catalogue for the two corporate products. All artwork is local so the
 *  colour switcher works without external requests. Video URLs are left empty
 *  on purpose — they will come from the dashboard later. */

export type ColorOption = {
  name: string;
  slug: string;
  hex: string;
  /** Clean garment front (for the product gallery and studio front view). */
  image: string;
  /** Clean garment back (studio back view). */
  backImage: string;
};

export type SizeOption = {
  label: string;
  /** Extra discount (percentage points) applied when this size is picked. */
  discount: number;
};

export type QtySlab = {
  min: number;
  max: number;
  label: string;
  discount: number;
};

/** Admin-editable price slab used on the corporate product pages. */
export type PriceSlab = {
  min: number;
  max: number;
  label: string;
  price: number;
};

export type SampleVideo = {
  title: string;
  poster: string;
  /** Empty until a dashboard supplies the real video URL. */
  src: string;
};

export type FabricOption = {
  name: string;
  slug: string;
};

export type CorporateProduct = {
  slug: "tshirts" | "hoodies";
  name: string;
  title: string;
  kind: string;
  basePrice: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  orders: string;
  sizes: SizeOption[];
  colors: ColorOption[];
  videos: SampleVideo[];
  details: string[];
};

const sizes: SizeOption[] = [
  { label: "S", discount: 0 },
  { label: "M", discount: 2 },
  { label: "L", discount: 4 },
  { label: "XL", discount: 6 },
  { label: "2XL", discount: 8 },
  { label: "3XL", discount: 10 },
  { label: "4XL", discount: 12 },
];

export const qtySlabs: QtySlab[] = [
  { min: 2, max: 2, label: "2 pcs", discount: 0 },
  { min: 3, max: 5, label: "3-5 pcs", discount: 12 },
  { min: 6, max: 10, label: "6-10 pcs", discount: 24 },
  { min: 11, max: 14, label: "11-14 pcs", discount: 27 },
  { min: 15, max: 19, label: "15-19 pcs", discount: 28 },
  { min: 20, max: 29, label: "20-29 pcs", discount: 32 },
  { min: 30, max: 49, label: "30-49 pcs", discount: 35 },
  { min: 50, max: 75, label: "50-75 pcs", discount: 39 },
  { min: 76, max: 9999, label: "76-100 pcs", discount: 43 },
];

/**
 * Fabrics offered for each T-Shirt category, in display order.
 * The navbar T-Shirt dropdown links to ?category=polo / ?category=round-neck.
 */
export const FABRICS_BY_CATEGORY: Record<"polo" | "round-neck", FabricOption[]> = {
  polo: [
    { name: "SAP", slug: "sap" },
    { name: "Melange", slug: "melange" },
    { name: "Cotton", slug: "cotton" },
    { name: "Spun", slug: "spun" },
  ],
  "round-neck": [
    { name: "Cotton", slug: "cotton" },
    { name: "Lykra", slug: "lykra" },
    { name: "Polyster", slug: "polyster" },
    { name: "Activewear", slug: "activewear" },
  ],
};

/** Price per piece at each slab, indexed in the same order as `qtySlabs`. */
export const qtyPriceTable: Record<CorporateProduct["slug"], number[]> = {
  tshirts: [761, 672, 577, 557, 546, 519, 494, 462, 430],
  hoodies: [1120, 986, 851, 818, 806, 762, 728, 683, 638],
};

export function slabIndexFor(quantity: number): number {
  const index = qtySlabs.findIndex((slab) => quantity >= slab.min && quantity <= slab.max);
  return index < 0 ? 0 : index;
}

export function slabFor(quantity: number): QtySlab {
  return qtySlabs.find((slab) => quantity >= slab.min && quantity <= slab.max) ?? qtySlabs[0];
}

/** Clean polo garment renders (no baked-in marketing text) for the studio. */
const tee = (name: string, slug: string, hex: string, fileSlug = slug): ColorOption => ({
  name, slug, hex,
  image: `/images/studio/tee-front-${fileSlug}.png`,
  backImage: `/images/studio/tee-back-${fileSlug}.png`,
});

/** Clean hoodie renders, front and back. */
const hoodie = (name: string, slug: string, hex: string): ColorOption => ({
  name, slug, hex,
  image: `/images/studio/hoodie-${slug}-front.png`,
  backImage: `/images/studio/hoodie-${slug}-back.png`,
});

const tshirtColors: ColorOption[] = [
  tee("Black", "black", "#1c1c1e"),
  tee("Navy", "navy", "#1b2f63"),
  tee("Red", "red", "#c0272d"),
  tee("Gray", "gray", "#a9a9a9"),
  tee("White", "white", "#f4f4f4"),
  tee("Maroon", "maroon", "#6d1f2e"),
  tee("Royal Blue", "royal-blue", "#204a9c"),
  tee("Orange", "orange", "#e2701e"),
  tee("Purple", "purple", "#6f3d9c"),
  tee("Pink", "pink", "#e9a3b8"),
  tee("Yellow", "yellow", "#e8c327"),
  tee("Sky Blue", "sky-blue", "#8fc3e6", "skyblue"),
  tee("Dark Green", "dark-green", "#1c5237", "darkgreen"),
  tee("Lime", "lime", "#9fc62a"),
  tee("Green", "green", "#2f8a4d"),
];

const hoodieColors: ColorOption[] = [
  hoodie("Black", "black", "#1c1c1e"),
  hoodie("Navy", "navy", "#1b2f63"),
  hoodie("Gray", "gray", "#9b9b9b"),
  hoodie("Maroon", "maroon", "#6d1f2e"),
  hoodie("Royal Blue", "royal-blue", "#204a9c"),
];

export const products: Record<CorporateProduct["slug"], CorporateProduct> = {
  tshirts: {
    slug: "tshirts",
    name: "Polo T-Shirt",
    title: "Customized Polo T-Shirt With Your Company Logo",
    kind: "Printed T-Shirts",
    basePrice: 761,
    mrp: 915,
    rating: 4.3,
    reviewCount: 1024,
    orders: "12,240+ Orders Delivered",
    sizes,
    colors: tshirtColors,
    videos: [
      { title: "Team uniforms in the wild", poster: "/images/real/friends-tees.jpg", src: "" },
      { title: "Print & fabric close-up", poster: "/images/real/tee-flatlay.jpg", src: "" },
      { title: "Customer unboxing", poster: "/images/real/team-highfive.jpg", src: "" },
    ],
    details: [
      "200 GSM matty-cotton blend — lightweight, breathable and wrinkle resistant",
      "DTF printing, done in-house; front and back printing available",
      "Soft ribbed collar with premium button binding",
      "Sizes S to 4XL · Loose packaging · GST invoice available",
    ],
  },
  hoodies: {
    slug: "hoodies",
    name: "Hoodies",
    title: "Customized Hoodies With Your Company Logo",
    kind: "Printed Hoodies",
    basePrice: 1120,
    mrp: 1344,
    rating: 4.5,
    reviewCount: 864,
    orders: "8,600+ Orders Delivered",
    sizes,
    colors: hoodieColors,
    videos: [
      { title: "Hoodies on our community", poster: "/images/real/hoodie-lifestyle.jpg", src: "" },
      { title: "Fabric & finish close-up", poster: "/images/real/hoodie-portrait.jpg", src: "" },
      { title: "Team gifting unboxing", poster: "/images/real/hoodie-pair.jpg", src: "" },
    ],
    details: [
      "Heavyweight fleece — soft inside, durable outside",
      "DTF printing with your logo on the chest and back",
      "Double-stitched seams, ribbed cuffs and a kangaroo pocket",
      "Sizes S to 4XL · Loose packaging · GST invoice available",
    ],
  },
};

/** Unused helper kept for dashboard-driven products if needed later. */
export function colorImage(product: CorporateProduct, color: ColorOption): string {
  void product;
  return color.image;
}
