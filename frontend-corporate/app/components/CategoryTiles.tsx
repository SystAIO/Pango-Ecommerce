import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const tiles = [
  {
    id: "tshirts",
    kicker: "01 / Tees",
    title: "Custom printed t-shirts",
    subtitle: "For teams, events and everyday brand visibility.",
    image: "/images/real/tee-lifestyle.jpg",
    alt: "Team member wearing a custom printed polo t-shirt",
    href: "/tshirts",
    size: "lg:col-span-7 aspect-[4/3]",
  },
  {
    id: "hoodies",
    kicker: "02 / Hoodies",
    title: "Custom printed hoodies",
    subtitle: "Heavyweight comfort with your logo front and centre.",
    image: "/images/real/hoodie-lifestyle.jpg",
    alt: "Team wearing custom printed hoodies",
    href: "/hoodies",
    size: "lg:col-span-5 aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[420px]",
  },
];

export default function CategoryTiles() {
  return (
    <section className="section-pad bg-white">
      <div className="site-wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 className="display mt-3 text-[32px] text-[var(--ink)] sm:text-[44px]">Made to be worn.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            Two essentials, printed with your logo and built to survive real working days.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {tiles.map((tile) => (
            <a key={tile.id} id={tile.id} href={tile.href} className={`group photo-frame block ${tile.size}`}>
              <Image src={tile.image} alt={tile.alt} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(8,20,40,.88)] via-[rgba(8,20,40,.18)] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#ff9c80]">{tile.kicker}</p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{tile.title}</h3>
                <p className="mt-2 max-w-sm text-sm text-white/75">{tile.subtitle}</p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[var(--navy)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-white">
                  Shop now <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
