import Image from "next/image";
import { ArrowRight, PenTool, ReceiptText, Star, Truck, Zap } from "lucide-react";
import { CORPORATE } from "@/lib/site";

const products = [
  {
    name: "Polo T-Shirt",
    price: "₹1,522",
    unit: "for 2 pcs",
    image: "/images/tshirt.jpg",
    alt: "Customized printed polo t-shirt with your company logo",
    href: "/tshirts",
  },
  {
    name: "Hoodies",
    price: "₹2,240",
    unit: "for 2 pcs",
    image: "/images/hoodie.jpg",
    alt: "Customized printed hoodie with your company logo",
    href: "/hoodies",
  },
];

const perks = [
  { icon: Zap, text: "Ready in 48 hrs" },
  { icon: PenTool, text: "Free design support" },
  { icon: Truck, text: "Pan India Delivery" },
  { icon: ReceiptText, text: "GST Invoice Available" },
];

export default function Hero() {
  return (
    <section
      id="corporate"
      className="bg-[linear-gradient(120deg,#fff6f1_0%,#fdf3ef_45%,#f5f7fa_100%)]"
    >
      <div className="site-wrap grid items-center gap-10 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:py-14">
        {/* Copy */}
        <div>
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-[#fff1e8] px-3 py-1.5 text-[var(--orange-dark)]">
              🔥 New launch offer
            </span>
            <span className="rounded-full border border-[var(--orange)] px-3 py-1.5 text-[var(--orange-dark)]">
              Flat 15% OFF*
            </span>
          </div>

          <h1 className="text-[42px] font-extrabold leading-[1.08] tracking-tight text-[var(--navy)] sm:text-[58px] lg:text-[64px]">
            {CORPORATE.heroTitleLead}
            <br />
            {CORPORATE.heroTitleMiddle}{" "}
            <span className="text-[var(--orange)]">{CORPORATE.heroTitleAccent}</span>
          </h1>

          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--muted)]">
            {CORPORATE.heroSub}
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm">
            <span className="flex items-center gap-1 font-bold text-[var(--navy)]">
              4.4 <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            </span>
            <span className="text-[var(--muted)]">|</span>
            <span className="font-semibold text-[var(--navy)]">1,00,000+ Customers</span>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="/hoodies" className="btn-primary text-sm">
              Customize Your Hoodie <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/tshirts" className="btn-outline border-[var(--navy)] text-[var(--navy)] hover:bg-[var(--navy)]">
              Shop Collection <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
            {perks.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 rounded-xl border border-white bg-white/70 px-3 py-2.5 shadow-sm"
              >
                <Icon className="h-4 w-4 shrink-0 text-[var(--orange)]" aria-hidden />
                <span className="text-[11px] font-semibold leading-tight text-[var(--navy)]">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* The two requested product cards */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {products.map((product) => (
            <a
              key={product.name}
              href={product.href}
              className="card-soft group overflow-hidden p-2 transition-transform hover:-translate-y-1"
            >
              <div className="aspect-square overflow-hidden rounded-2xl bg-white">
                <Image
                  src={product.image}
                  alt={product.alt}
                  width={700}
                  height={700}
                  priority
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-1.5 pb-1 pt-3">
                <div>
                  <p className="text-sm font-extrabold text-[var(--navy)] sm:text-base">{product.name}</p>
                  <p className="text-xs text-[var(--muted)]">
                    <strong className="text-[var(--orange-dark)]">{product.price}</strong> {product.unit}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--orange)] text-white transition-colors group-hover:bg-[var(--orange-dark)]">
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
