import Image from "next/image";
import { ArrowRight, Check, Sparkles } from "lucide-react";

const steps = [
  { n: "01", title: "Upload your logo", detail: "PNG or JPG — we do the rest." },
  { n: "02", title: "Choose your product", detail: "Tees, hoodies and more." },
  { n: "03", title: "Preview & order", detail: "Tweak it, then add to cart." },
];

const swatches = [
  "/images/products/tshirt/navy.jpg",
  "/images/products/tshirt/black.jpg",
  "/images/products/hoodie/navy.jpg",
];

export default function PreviewBand() {
  return (
    <section id="preview" className="section-pad bg-[var(--sand)]">
      <div className="site-wrap grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <p className="eyebrow flex items-center gap-2"><Sparkles className="h-4 w-4" /> Instant logo preview</p>
          <h2 className="display mt-4 text-[34px] text-[var(--ink)] sm:text-[46px]">
            Put your logo on it. <span className="text-[var(--accent)]">See it in seconds.</span>
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[var(--muted)]">
            No design skills needed. Upload your mark and see exactly how it looks on the fabric before you order a single piece.
          </p>

          <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {steps.map((step) => (
              <div key={step.n} className="flex items-center gap-5 py-4">
                <span className="text-sm font-extrabold text-[var(--accent)]">{step.n}</span>
                <div>
                  <p className="text-sm font-bold text-[var(--ink)]">{step.title}</p>
                  <p className="text-xs text-[var(--muted)]">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <a href="/tshirts" className="btn-dark mt-8 text-sm">
            Generate a free preview <ArrowRight className="h-4 w-4" />
          </a>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--muted)]">
            <Check className="h-3.5 w-3.5 text-[var(--accent)]" /> 100% free · No credit card needed
          </p>
        </div>

        <div className="photo-frame h-[420px] sm:h-[520px]">
          <Image src="/images/real/friends-tees.jpg" alt="Friends wearing matching custom t-shirts" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur sm:bottom-7 sm:left-7 sm:right-7">
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">Live preview</p>
              <span className="rounded-full bg-[var(--mist)] px-3 py-1 text-[10px] font-bold text-[var(--ink)]">YOUR LOGO</span>
            </div>
            <div className="mt-3 flex gap-2.5">
              {swatches.map((image, index) => (
                <div key={image + index} className="relative h-16 w-16 overflow-hidden rounded-lg border border-[var(--line)] bg-white sm:h-20 sm:w-20">
                  <Image src={image} alt="" fill sizes="80px" className="object-cover" />
                </div>
              ))}
              <div className="flex flex-1 flex-col justify-center pl-1">
                <p className="text-xs font-bold text-[var(--ink)]">See it before you print</p>
                <p className="text-[11px] text-[var(--muted)]">Free digital mock-up</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
