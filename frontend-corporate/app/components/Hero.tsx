import Image from "next/image";
import { ArrowRight, BadgeCheck, Star } from "lucide-react";
import { CORPORATE } from "@/lib/site";

const products = [
  {
    name: "Printed T-Shirts",
    detail: "From ₹761 / piece",
    image: "/images/real/tee-flatlay.jpg",
    alt: "Printed polo t-shirt with a company logo",
    href: "/tshirts",
  },
  {
    name: "Printed Hoodies",
    detail: "From ₹1,120 / piece",
    image: "/images/real/hoodie-portrait.jpg",
    alt: "Printed hoodie with a company logo",
    href: "/hoodies",
  },
];

export default function Hero() {
  return (
    <section id="corporate" className="relative overflow-hidden bg-[var(--navy)]">
      <div className="absolute inset-0">
        <Image src="/images/real/hero-team.jpg" alt="A team wearing custom branded t-shirts" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,20,40,.94)_0%,rgba(8,20,40,.82)_42%,rgba(8,20,40,.38)_100%)]" />
      </div>

      <div className="site-wrap relative grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:py-28">
        <div className="text-white">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Corporate merchandise · Made in India
          </div>

          <h1 className="display mt-7 text-[46px] text-white sm:text-[64px] lg:text-[72px]">
            {CORPORATE.heroTitleLead}
            <br />
            {CORPORATE.heroTitleMiddle} <span className="text-[#ff8f70]">{CORPORATE.heroTitleAccent}</span>
          </h1>

          <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-white/75">
            Custom printed t-shirts and hoodies for teams that want to look the part.
            Upload your logo, preview it instantly and we&apos;ll handle the rest.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5 font-bold">4.4 <Star className="h-4 w-4 fill-amber-400 text-amber-400" /></span>
            <span className="text-white/40">|</span>
            <span className="font-semibold">1,00,000+ teams dressed</span>
            <span className="text-white/40">|</span>
            <span className="flex items-center gap-1.5 font-semibold"><BadgeCheck className="h-4 w-4 text-[#ff8f70]" /> GST invoicing</span>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/hoodies" className="btn-accent text-sm">
              Customize Your Hoodie <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/tshirts" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10">
              Shop Collection <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {products.map((product) => (
            <a
              key={product.name}
              href={product.href}
              className="group overflow-hidden rounded-2xl bg-white/95 p-2.5 shadow-2xl backdrop-blur transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image src={product.image} alt={product.alt} fill sizes="(max-width: 640px) 45vw, 24vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between gap-2 px-1.5 pb-1 pt-3.5">
                <div>
                  <p className="text-sm font-extrabold text-[var(--ink)] sm:text-base">{product.name}</p>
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
