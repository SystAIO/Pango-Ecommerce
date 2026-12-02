import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { CORPORATE, whatsappLink } from "@/lib/site";

export default function Founder() {
  const { founder } = CORPORATE;

  return (
    <section id="founder" className="section-pad bg-white">
      <div className="site-wrap grid items-start gap-9 lg:grid-cols-[0.82fr_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <div className="relative overflow-hidden rounded-[22px] shadow-lg">
            <Image
              src={founder.image}
              alt={founder.name}
              width={900}
              height={870}
              className="h-auto w-full"
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[var(--ink)] shadow-md backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" />
              {founder.badge}
            </span>
          </div>
        </div>

        <div>
          <p className="eyebrow">Meet the founder</p>
          <h2 className="mt-1 text-[28px] font-bold tracking-tight text-[var(--navy)] sm:text-[32px]">
            {founder.name}
          </h2>
          <p className="mt-2 text-[13px] text-[var(--muted)]">{founder.role}</p>

          <div className="mt-5 space-y-3.5">
            {founder.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-[15px] leading-[1.78] text-[#4a505a]">
                {paragraph}
              </p>
            ))}
          </div>

          <blockquote className="mt-6 border-l-[3px] border-[var(--orange)] pl-5 text-[17px] font-medium leading-relaxed text-[var(--navy)]">
            {founder.quote}
          </blockquote>

          {/* The "about" button was intentionally removed — only "Talk to us" remains. */}
          <div className="mt-7">
            <a
              href={whatsappLink("Hi! I'd like to know more about custom merchandise.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark text-sm"
            >
              <MessageCircle className="h-4 w-4" /> Talk to us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
