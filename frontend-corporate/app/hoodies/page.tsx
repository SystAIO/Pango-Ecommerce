import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductDetail from "../components/product/ProductDetail";
import { products } from "@/lib/products";
import { getCorporateConfig } from "@/lib/corporate-content";

export const metadata: Metadata = {
  title: "Customized Printed Hoodies With Your Company Logo",
  description: "Printed hoodies with your logo. 5 colours, sizes S–4XL, free design preview and bulk discounts.",
};

export default async function HoodiesPage() {
  const { site } = await getCorporateConfig();
  return (
    <div className="min-h-screen bg-white">
      <Header site={site} />
      <main><ProductDetail product={products.hoodies} /></main>
      <Footer site={site} />
    </div>
  );
}
