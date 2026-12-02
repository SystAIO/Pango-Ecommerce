import Image from "next/image";
import { ArrowRight } from "lucide-react";

const tiles = [
  {
    id: "tshirts",
    title: "Customized Printed T-Shirts",
    subtitle: "With your company logo",
    image: "/images/tee-banner.jpg",
    alt: "Customized printed t-shirts with company logo",
    bg: "#fff4ec",
    href: "/tshirts",
  },
  {
    id: "hoodies",
    title: "Customized Printed Hoodies",
    subtitle: "Made for your whole team",
    image: "/images/hoodie.jpg",
    alt: "Customized printed hoodies with company logo",
    bg: "#f4f6fb",
    href: "/hoodies",
  },
];

export default function CategoryTiles() {
  return (
    <section className="section-pad bg-white">
      <div className="site-wrap">
        <div className="mb-7 text-center">
          <p className="eyebrow">Made for your brand</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--navy)] sm:text-[32px]">
            Customized T-Shirts &amp; Hoodies
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {tiles.map((tile) => (
            <a
              key={tile.id}
              id={tile.id}
              href={tile.href}
              className="group relative block overflow-hidden rounded-[22px] shadow-sm ring-1 ring-[var(--line)]"
              style={{ backgroundColor: tile.bg }}
            >
              <div className="aspect-[5/4] w-full">
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  width={900}
                  height={900}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent px-5 pb-5 pt-12 text-white">
                <h3 className="text-lg font-extrabold sm:text-xl">{tile.title}</h3>
                <p className="text-xs text-white/80">{tile.subtitle}</p>
                <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-5 py-2 text-xs font-bold text-white transition-colors group-hover:bg-[var(--orange-dark)]">
                  Shop Now <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
