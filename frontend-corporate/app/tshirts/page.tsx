import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductDetail from "../components/product/ProductDetail";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Customized Printed T-Shirts With Your Company Logo",
  description: "Printed polo t-shirts with your logo. 15 colours, sizes S–4XL, free design preview and bulk discounts.",
};

export default function TShirtsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main><ProductDetail product={products.tshirts} /></main>
      <Footer />
    </div>
  );
}
