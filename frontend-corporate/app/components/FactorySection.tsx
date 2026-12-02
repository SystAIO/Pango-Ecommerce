import Image from "next/image";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";

const cards = [
  { title: "Clarity on design files", text: "Our team guides you on file format and placement so the final print matches your brand guideline.", icon: CheckCircle2 },
  { title: "Shipped within 48 hours", text: "Approve your design in the morning and we dispatch the next day — no chasing, no delays.", icon: CheckCircle2 },
  { title: "Quality you can feel", text: "Vibrant prints, clean stitching and fabric that holds up to real working days.", icon: CheckCircle2 },
];

export default function FactorySection() {
  return (
    <section className="section-pad bg-white">
      <div className="site-wrap">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Made in India · Trusted by 25,000+ businesses</p>
            <h2 className="display mt-4 text-[32px] text-[var(--ink)] sm:text-[46px]">
              Your brand, printed and delivered by people who care.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--muted)]">
              From one logo to a full uniform set, we print, pack and ship across India. No minimums,
              no hassle — just merchandise your team will actually want to wear.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/tshirts" className="btn-accent text-sm">Explore merchandise <ArrowRight className="h-4 w-4" /></a>
              <a href="#testimonials" className="btn-ghost text-sm">Read our reviews</a>
            </div>
          </div>

          <div className="photo-frame h-[380px] sm:h-[460px]">
            <Image src="/images/real/office-team.jpg" alt="A team collaborating in an office" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)] text-white"><Star className="h-5 w-5 fill-current" /></span>
              <div>
                <p className="text-sm font-extrabold text-[var(--ink)]">25,000+ businesses</p>
                <p className="text-[11px] text-[var(--muted)]">already dressed by Pango Corporate</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {cards.map(({ title, text, icon: Icon }, index) => (
            <article key={title} className="panel p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--mist)] text-[var(--accent)]"><Icon className="h-5 w-5" /></span>
                <span className="text-xs font-extrabold text-[var(--line)]">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-[var(--ink)]">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
