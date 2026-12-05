import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductDetail from "../components/product/ProductDetail";
import { products } from "@/lib/products";
import { getCorporateConfig } from "@/lib/corporate-content";
import { applyProductPage, getProductPages } from "@/lib/corporate-products-content";

export const metadata: Metadata = {
  title: "Customized Printed T-Shirts With Your Company Logo",
  description: "Printed polo t-shirts with your logo. Basic colours, sizes S–3XL, free design preview and bulk discounts.",
};

export default async function TShirtsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sample?: string }>;
}) {
  const { site } = await getCorporateConfig();
  const { category, sample } = await searchParams;
  const pages = await getProductPages();

  // The navbar T-Shirt dropdown chooses which admin-edited page to show.
  const key = category === "round-neck" ? "roundNeck" : "polo";
  const page = pages[key];
  const view = applyProductPage(products.tshirts, page);

  return (
    <div className="min-h-screen bg-white">
      <Header site={site} />
      <main>
        <ProductDetail
          product={view.product}
          categoryLabel={page.eyebrow}
          fabrics={view.fabrics}
          slabs={view.slabs}
          fabricPrices={view.fabricPrices}
          gallery={view.gallery}
          ctaLabel={view.ctaLabel}
          assurance={view.assurance}
          sampleMode={sample === "1"}
        />
      </main>
      <Footer site={site} />
    </div>
  );
}
