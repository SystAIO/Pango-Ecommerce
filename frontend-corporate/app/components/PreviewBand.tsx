import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

const steps = [
  { n: "1", title: "Upload your logo", detail: "PNG or JPG — we do the rest." },
  { n: "2", title: "Pick your product", detail: "Tees, hoodies and more." },
  { n: "3", title: "Preview & order", detail: "Tweak it, then add to cart." },
];

const swatches = [
  { image: "/images/tshirt.jpg", label: "Polo T-Shirt", price: "₹1,522" },
  { image: "/images/hoodie.jpg", label: "Hoodies", price: "₹2,240" },
  { image: "/images/tee-banner.jpg", label: "Cotton Tee", price: "₹1,850" },
  { image: "/images/hoodie-banner.jpg", label: "Gifting Kit", price: "₹2,990" },
];

export default function PreviewBand() {
  return (
    <section id="preview" className="site-wrap py-6 lg:py-10">
      <div className="overflow-hidden rounded-[28px] bg-[var(--navy)] px-6 py-9 text-white sm:px-10 lg:px-14 lg:py-12">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="text-2xl font-extrabold tracking-tight">Preview</span>
              <span className="h-2 w-2 rounded-full bg-[var(--orange)]" />
            </div>
            <h2 className="max-w-md text-[28px] font-extrabold leading-tight tracking-tight sm:text-[36px]">
              See your logo on our products in{" "}
              <span className="text-[var(--orange)]">10 seconds</span>
            </h2>

            <ol className="mt-7 space-y-4">
              {steps.map((step) => (
                <li key={step.n} className="flex items-start gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-xs font-bold">
                    {step.n}
                  </span>
                  <span>
                    <strong className="block text-sm font-semibold">{step.title}</strong>
                    <small className="block text-xs text-white/65">{step.detail}</small>
                  </span>
                </li>
              ))}
            </ol>

            <a
              href="/tshirts"
              className="btn-primary mt-8 text-sm"
            >
              Generate My Free Preview <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-white/60">
              <Check className="h-3.5 w-3.5 text-[var(--orange)]" />
              100% free · No credit card needed
            </p>
          </div>

          {/* Browser mock */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center gap-2 border-b border-[var(--line)] bg-[#f7f8fa] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff605c]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd44]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#00ca4e]" />
              <span className="ml-3 rounded-md bg-white px-3 py-1 text-[10px] text-[var(--muted)] shadow-sm">
                pangoapparels.com / preview
              </span>
            </div>
            <div className="p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between border-b border-[var(--line)] pb-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--orange)]">
                    Live preview
                  </p>
                  <p className="text-sm font-bold text-[var(--navy)]">Your brand, on our products</p>
                </div>
                <span className="rounded-full bg-[#fff1e8] px-3 py-1 text-[10px] font-bold text-[var(--orange-dark)]">
                  YOUR LOGO
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {swatches.map((item) => (
                  <div key={item.label} className="rounded-xl border border-[var(--line)] p-1.5">
                    <div className="aspect-square overflow-hidden rounded-lg bg-[var(--soft)]">
                      <Image
                        src={item.image}
                        alt={item.label}
                        width={300}
                        height={300}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-2 truncate text-[10px] font-semibold text-[var(--navy)]">{item.label}</p>
                    <p className="text-[10px] text-[var(--muted)]">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
