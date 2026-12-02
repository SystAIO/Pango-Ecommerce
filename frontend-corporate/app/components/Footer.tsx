import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { CORPORATE } from "@/lib/site";

/** Minimal hand-drawn social glyphs (this icon set ships no brand icons). */
function SocialIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  switch (name) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
          <path d="M14.5 8.5H16V5.5h-2.2c-2.5 0-3.8 1.7-3.8 4v2H7.8v3h2.2v6.5h3V14.5h2.3l.4-3h-2.7v-1.7c0-.8.3-1.3 1.5-1.3Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
          <path d="M22 12c0-2.7-.3-4.9-.6-6.4a2.6 2.6 0 0 0-1.8-2C18 3.2 12 3.2 12 3.2s-6 0-7.6.4a2.6 2.6 0 0 0-1.8 2C2.3 7.1 2 9.3 2 12s.3 4.9.6 6.4a2.6 2.6 0 0 0 1.8 2c1.6.4 7.6.4 7.6.4s6 0 7.6-.4a2.6 2.6 0 0 0 1.8-2c.3-1.5.6-3.7.6-6.4ZM10.4 15V9.5l5.3 2.8-5.3 2.7Z" />
        </svg>
      );
    default:
      return null;
  }
}

const columns = [
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/#founder" },
      { label: "Print on Demand", href: "/#corporate" },
      { label: "Bulk Orders", href: "/tshirts" },
      { label: "Careers", href: "/#founder" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Corporate Gifting", href: "/#corporate" },
      { label: "Printed T-Shirts", href: "/tshirts" },
      { label: "Printed Hoodies", href: "/hoodies" },
      { label: "Preview Your Logo", href: "/#preview" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Contact Us", href: "#" },
      { label: "FAQs", href: "/#faq" },
      { label: "Shipping & Returns", href: "/#faq" },
      { label: "Track Order", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--navy)] text-white">
      <div className="site-wrap py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,0.8fr)_1.3fr]">
          <div>
            <Image
              src={CORPORATE.logo}
              alt={CORPORATE.name}
              width={140}
              height={76}
              className="invert h-12 w-auto object-contain"
            />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/60">
              Customized printed t-shirts and hoodies with your company logo.
              Made in India, delivered across India.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a href={CORPORATE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-full border border-white/20 p-2 hover:bg-white/10">
                <SocialIcon name="instagram" />
              </a>
              <a href={CORPORATE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-full border border-white/20 p-2 hover:bg-white/10">
                <SocialIcon name="facebook" />
              </a>
              <a href="#faq" aria-label="YouTube" className="rounded-full border border-white/20 p-2 hover:bg-white/10">
                <SocialIcon name="youtube" />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-bold">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-[13px] text-white/60 transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-bold">Let&apos;s Talk</h3>
            <ul className="mt-4 space-y-3 text-[13px] text-white/60">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--orange)]" />
                <a href={`mailto:${CORPORATE.email}`} className="hover:text-white">{CORPORATE.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--orange)]" />
                <a href={`tel:${CORPORATE.phoneDisplay.replace(/\s/g, "")}`} className="hover:text-white">
                  {CORPORATE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--orange)]" />
                <span>{CORPORATE.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="site-wrap flex flex-wrap items-center justify-between gap-3 py-5 text-[11px] text-white/45">
          <p>© {new Date().getFullYear()} Pango Apparels. All rights reserved.</p>
          <p>Privacy Policy · Terms of Service · Refund Policy</p>
        </div>
      </div>
    </footer>
  );
}
