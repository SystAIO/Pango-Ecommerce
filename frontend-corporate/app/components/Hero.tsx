import Image from "next/image";
import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import type { CorporateCard, CorporateSite } from "@/lib/corporate-content";
import SampleChooser from "./SampleChooser";

export default function Hero({
  site,
  cards,
}: {
  site: CorporateSite;
  cards: CorporateCard[];
}) {
  const products = cards.filter((card) => card.variant === "hero" && card.enabled);

  return (
    <section id="corporate" className="relative overflow-hidden bg-[var(--navy)]">
      <div className="absolute inset-0">
        <Image src={site.heroImage} alt="A team wearing custom branded t-shirts" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,20,40,.94)_0%,rgba(8,20,40,.82)_42%,rgba(8,20,40,.38)_100%)]" />
      </div>

      <div className="site-wrap relative grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:py-28">
        <div className="text-white">
          <h1 className="display text-[46px] text-white sm:text-[64px] lg:text-[72px]">
            {site.heroTitleLead}
            <br />
            {site.heroTitleMiddle} <span className="text-[#ff8f70]">{site.heroTitleAccent}</span>
          </h1>

          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-white/75">{site.heroSub}</p>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5 font-bold">4.4 <Star className="h-4 w-4 fill-amber-400 text-amber-400" /></span>
            <span className="text-white/40">|</span>
            <span className="font-semibold">1,00,000+ teams dressed</span>
            <span className="text-white/40">|</span>
            <span className="flex items-center gap-1.5 font-semibold"><BadgeCheck className="h-4 w-4 text-[#ff8f70]" /> GST invoicing</span>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={site.ctaPrimaryHref} className="btn-accent text-sm">
              {site.ctaPrimaryLabel} <ArrowRight className="h-4 w-4" />
            </a>
            <a href={site.ctaSecondaryHref} className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10">
              {site.ctaSecondaryLabel} <ArrowRight className="h-4 w-4" />
            </a>
            <SampleChooser />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {products.map((product) => (
            <a
              key={product.id}
              href={product.href}
              className="group overflow-hidden rounded-2xl bg-white/95 p-2.5 shadow-2xl backdrop-blur transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image src={product.image} alt={product.alt} fill sizes="(max-width: 640px) 45vw, 24vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between gap-2 px-1.5 pb-1 pt-3.5">
                <div>
                  <p className="text-sm font-extrabold text-[var(--ink)] sm:text-base">{product.title}</p>
                  <p className="text-[11px] text-[var(--muted)]">{product.detail}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--navy)] text-white transition-colors group-hover:bg-[var(--accent)]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
