import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { CORPORATE, whatsappLink } from "@/lib/site";

export default function Founder() {
  const { founder } = CORPORATE;

  return (
    <section id="founder" className="section-pad bg-[var(--sand)]">
      <div className="site-wrap grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">Meet the founder</p>
          <h2 className="display mt-4 text-[34px] text-[var(--ink)] sm:text-[46px]">{founder.name}</h2>
          <p className="mt-3 text-sm font-semibold text-[var(--accent)]">{founder.role}</p>

          <div className="mt-7 space-y-4">
            {founder.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-[15px] leading-[1.85] text-[var(--muted)]">{paragraph}</p>
            ))}
          </div>

          <blockquote className="mt-8 border-l-[3px] border-[var(--accent)] pl-6 text-lg font-bold leading-relaxed text-[var(--ink)]">
            {founder.quote}
          </blockquote>

          {/* The "about" button was intentionally removed — only "Talk to us" remains. */}
          <div className="mt-9">
            <a href={whatsappLink("Hi! I'd like to know more about custom merchandise.")} target="_blank" rel="noopener noreferrer" className="btn-dark text-sm">
              <MessageCircle className="h-4 w-4" /> Talk to us <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="photo-frame aspect-[4/5] w-full">
            <Image src={founder.image} alt={founder.name} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" />
            <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-4 py-2.5 text-xs font-bold text-[var(--ink)] shadow-lg backdrop-blur">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />{founder.badge}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
