import Header from "./components/Header";
import Hero from "./components/Hero";
import PreviewBand from "./components/PreviewBand";
import CategoryTiles from "./components/CategoryTiles";
import Testimonials from "./components/Testimonials";
import FactorySection from "./components/FactorySection";
import Founder from "./components/Founder";
import Press from "./components/Press";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

/**
 * Corporate subdomain landing page — PrintMine-inspired layout with the Pango
 * logo. Deliberately omits the "Best Sellers" rail and the "Inside PrintMine"
 * blog section; the founder block keeps only the "Talk to us" button.
 */
export default function CorporateHome() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <PreviewBand />
        <CategoryTiles />
        <Testimonials />
        <FactorySection />
        <Founder />
        <Press />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
