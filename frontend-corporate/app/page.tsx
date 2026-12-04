import Image from "next/image";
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
import { getCorporateConfig } from "@/lib/corporate-content";

/**
 * Corporate subdomain landing page — PrintMine-inspired layout with the Pango
 * logo. Deliberately omits the "Best Sellers" rail and the "Inside PrintMine"
 * blog section; the founder block keeps only the "Talk to us" button.
 *
 * Content (subdomain settings + the four homepage cards) is edited from the
 * retail admin dashboard → Manage Corporate.
 */
export default async function CorporateHome() {
  const config = await getCorporateConfig();
  const { site, cards } = config;

  if (!site.enabled) {
    return (
      <div className="flex min-h-screen flex-col bg-[var(--navy)] text-white">
        <div className="site-wrap flex flex-1 flex-col items-center justify-center gap-6 py-24 text-center">
          <Image src={site.logo} alt={site.name} width={160} height={90} className="h-20 w-auto object-contain" />
          <p className="eyebrow text-[#ff9c80]">{site.tagline}</p>
          <h1 className="display text-[40px] sm:text-[56px]">We&apos;re getting ready.</h1>
          <p className="max-w-md text-sm leading-relaxed text-white/65">
            {site.name} is coming soon on {site.hostname}. In the meantime, email us at{" "}
            <a href={`mailto:${site.email}`} className="font-bold text-white underline underline-offset-4">
              {site.email}
            </a>{" "}
            for custom merchandise and bulk orders.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header site={site} />
      <main>
        <Hero site={site} cards={cards} />
        <PreviewBand />
        <CategoryTiles cards={cards} />
        <Testimonials />
        <FactorySection />
        <Founder />
        <Press />
        <FAQ />
      </main>
      <Footer site={site} />
    </div>
  );
}
