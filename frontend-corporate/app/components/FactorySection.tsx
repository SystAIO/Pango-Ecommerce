import { Star } from "lucide-react";

const cards = [
  {
    title: "Clarity on Design Files",
    text: "The team guided us on the file format and placement. The final print looked exactly like our brand guideline.",
  },
  {
    title: "Shipped within 48 hours",
    text: "We needed hoodies for an offsite. Approved the design in the morning and it was dispatched the next day.",
  },
  {
    title: "It exceeds the design we had in mind",
    text: "The print quality is top-notch. Colours are vibrant and the finish is clean — our clients keep asking where we got them.",
  },
];

export default function FactorySection() {
  return (
    <section className="section-pad bg-white">
      <div className="site-wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Made in India · Trusted by 25,000+ businesses</p>
          <h2 className="mt-2 text-[26px] font-extrabold leading-tight tracking-tight text-[var(--navy)] sm:text-[36px]">
            India&apos;s print-on-demand factory for company logo merchandise
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
            From a single logo to a full uniform set — we print, pack and ship across India.
            No minimums, no hassle, just great merchandise that makes your brand look good.
          </p>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {cards.map((card) => (
            <article key={card.title} className="card-soft p-5 sm:p-6">
              <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <h3 className="mt-3 text-base font-extrabold text-[var(--navy)]">{card.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">{card.text}</p>
              <div className="mt-4 flex items-center gap-2 border-t border-[var(--line)] pt-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eef1f6] text-[10px] font-bold text-[var(--navy)]">
                  G
                </span>
                <span className="text-[11px] font-semibold text-[var(--muted)]">Google review</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="#testimonials" className="btn-outline-dark text-sm">
            Read all our Google reviews
          </a>
        </div>
      </div>
    </section>
  );
}
