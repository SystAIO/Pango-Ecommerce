import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductDetail from "../components/product/ProductDetail";
import { FABRICS_BY_CATEGORY, products } from "@/lib/products";
import { getCorporateConfig } from "@/lib/corporate-content";

export const metadata: Metadata = {
  title: "Customized Printed T-Shirts With Your Company Logo",
  description: "Printed polo t-shirts with your logo. 15 colours, sizes S–4XL, free design preview and bulk discounts.",
};

/** Labels for the two categories linked from the navbar T-Shirt dropdown. */
const CATEGORY_LABELS: Record<string, string> = {
  polo: "Polo",
  "round-neck": "Round-neck",
};

export default async function TShirtsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { site } = await getCorporateConfig();
  const { category } = await searchParams;
  const categoryLabel = category ? CATEGORY_LABELS[category] : undefined;
  // Plain /tshirts shows the Polo fabrics; the navbar dropdown switches lists.
  const fabricGroup = category === "round-neck" ? "round-neck" : "polo";
  const fabrics = FABRICS_BY_CATEGORY[fabricGroup];

  return (
    <div className="min-h-screen bg-white">
      <Header site={site} />
      <main>
        <ProductDetail
          product={products.tshirts}
          categoryLabel={categoryLabel}
          fabrics={fabrics}
        />
      </main>
      <Footer site={site} />
    </div>
  );
}
