/** Catalogue for the two corporate products. All artwork is local so the
 *  colour switcher works without external requests. Video URLs are left empty
 *  on purpose — they will come from the dashboard later. */

export type ColorOption = {
  name: string;
  slug: string;
  hex: string;
  image: string;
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

export type SampleVideo = {
  title: string;
  poster: string;
  /** Empty until a dashboard supplies the real video URL. */
  src: string;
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
  { min: 3, max: 5, label: "3-5 pcs", discount: 5 },
  { min: 6, max: 10, label: "6-10 pcs", discount: 10 },
  { min: 11, max: 19, label: "11-19 pcs", discount: 15 },
  { min: 20, max: 29, label: "20-29 pcs", discount: 18 },
  { min: 30, max: 49, label: "30-49 pcs", discount: 20 },
  { min: 50, max: 9999, label: "50+ pcs", discount: 25 },
];

export function slabFor(quantity: number): QtySlab {
  return qtySlabs.find((slab) => quantity >= slab.min && quantity <= slab.max) ?? qtySlabs[0];
}

const c = (name: string, slug: string, hex: string): ColorOption => ({
  name,
  slug,
  hex,
  image: `/images/products/${slug === "tshirts" ? "tshirt" : "hoodie"}/${slug}.jpg`,
});

/* The colour helper above needs the product folder, so images are declared
   explicitly below to keep the data readable. */
const tshirtColors: ColorOption[] = [
  { name: "Black", slug: "black", hex: "#1c1c1e", image: "/images/products/tshirt/black.jpg" },
  { name: "Navy", slug: "navy", hex: "#1b2f63", image: "/images/products/tshirt/navy.jpg" },
  { name: "Red", slug: "red", hex: "#c0272d", image: "/images/products/tshirt/red.jpg" },
  { name: "Gray", slug: "gray", hex: "#a9a9a9", image: "/images/products/tshirt/gray.jpg" },
  { name: "White", slug: "white", hex: "#f4f4f4", image: "/images/products/tshirt/white.jpg" },
  { name: "Maroon", slug: "maroon", hex: "#6d1f2e", image: "/images/products/tshirt/maroon.jpg" },
  { name: "Royal Blue", slug: "royal-blue", hex: "#204a9c", image: "/images/products/tshirt/royal-blue.jpg" },
  { name: "Orange", slug: "orange", hex: "#e2701e", image: "/images/products/tshirt/orange.jpg" },
  { name: "Purple", slug: "purple", hex: "#6f3d9c", image: "/images/products/tshirt/purple.jpg" },
  { name: "Pink", slug: "pink", hex: "#e9a3b8", image: "/images/products/tshirt/pink.jpg" },
  { name: "Yellow", slug: "yellow", hex: "#e8c327", image: "/images/products/tshirt/yellow.jpg" },
  { name: "Sky Blue", slug: "sky-blue", hex: "#8fc3e6", image: "/images/products/tshirt/sky-blue.jpg" },
  { name: "Dark Green", slug: "dark-green", hex: "#1c5237", image: "/images/products/tshirt/dark-green.jpg" },
  { name: "Lime", slug: "lime", hex: "#9fc62a", image: "/images/products/tshirt/lime.jpg" },
  { name: "Green", slug: "green", hex: "#2f8a4d", image: "/images/products/tshirt/green.jpg" },
];

const hoodieColors: ColorOption[] = [
  { name: "Black", slug: "black", hex: "#1c1c1e", image: "/images/products/hoodie/black.jpg" },
  { name: "Navy", slug: "navy", hex: "#1b2f63", image: "/images/products/hoodie/navy.jpg" },
  { name: "Gray", slug: "gray", hex: "#9b9b9b", image: "/images/products/hoodie/gray.jpg" },
  { name: "Maroon", slug: "maroon", hex: "#6d1f2e", image: "/images/products/hoodie/maroon.jpg" },
  { name: "Royal Blue", slug: "royal-blue", hex: "#204a9c", image: "/images/products/hoodie/royal-blue.jpg" },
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
