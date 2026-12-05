import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductDetail from "../components/product/ProductDetail";
import { products } from "@/lib/products";
import { getCorporateConfig } from "@/lib/corporate-content";
import { applyProductPage, getProductPages } from "@/lib/corporate-products-content";

export const metadata: Metadata = {
  title: "Customized Printed Hoodies With Your Company Logo",
  description: "Printed hoodies with your logo. Basic colours, sizes S–3XL, free design preview and bulk discounts.",
};

export default async function HoodiesPage({
  searchParams,
}: {
  searchParams: Promise<{ sample?: string }>;
}) {
  const { site } = await getCorporateConfig();
  const { sample } = await searchParams;
  const pages = await getProductPages();
  const page = pages.hoodie;
  const view = applyProductPage(products.hoodies, page);

  return (
    <div className="min-h-screen bg-white">
      <Header site={site} />
      <main>
        <ProductDetail
          product={view.product}
          categoryLabel={page.eyebrow}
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
