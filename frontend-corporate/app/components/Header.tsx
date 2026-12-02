"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Clock3, Gift, Menu, ReceiptText, Search, ShoppingBag, Truck, X } from "lucide-react";
import { CORPORATE } from "@/lib/site";

const links = [
  { label: "Corporate", href: "/" },
  { label: "T-Shirt", href: "/tshirts" },
  { label: "Hoodies", href: "/hoodies" },
];

const promises = [
  { icon: Truck, text: "Free shipping over ₹999" },
  { icon: Clock3, text: "Ready in 48 hours" },
  { icon: ReceiptText, text: "GST invoice available" },
  { icon: Gift, text: "Bulk gifting solutions" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[var(--navy)] text-white">
        <div className="site-wrap flex flex-wrap items-center justify-center gap-x-7 gap-y-1.5 py-2.5 text-[11px] font-semibold tracking-wide">
          {promises.map(({ icon: Icon, text }, index) => (
            <span key={text} className="flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 text-[#ff8f70]" aria-hidden />
              {text}
              {index < promises.length - 1 ? <span className="ml-3 hidden h-3 w-px bg-white/20 sm:block" /> : null}
            </span>
          ))}
        </div>
      </div>

      <div className="border-b border-[var(--line)] bg-white/95 backdrop-blur-md">
        <div className="site-wrap flex h-[74px] items-center justify-between gap-5">
          <Link href="/" aria-label={CORPORATE.name} className="flex shrink-0 items-center">
            <Image src={CORPORATE.logo} alt="Pango Apparels" width={120} height={65} priority className="h-12 w-auto object-contain sm:h-[54px]" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-full px-5 py-2.5 text-sm font-bold text-[var(--ink)] transition-colors hover:bg-[var(--mist)] hover:text-[var(--accent)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button type="button" aria-label="Search" className="rounded-full p-2.5 text-[var(--ink)] transition-colors hover:bg-[var(--mist)]">
              <Search className="h-[18px] w-[18px]" />
            </button>
            <Link href="/#founder" aria-label="About us" className="hidden rounded-full p-2.5 text-[var(--ink)] transition-colors hover:bg-[var(--mist)] sm:block">
              <ArrowUpRight className="h-[18px] w-[18px]" />
            </Link>
            <button type="button" aria-label="Cart" className="relative rounded-full p-2.5 text-[var(--ink)] transition-colors hover:bg-[var(--mist)]">
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-bold text-white">0</span>
            </button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="rounded-full p-2.5 text-[var(--ink)] hover:bg-[var(--mist)] md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav className="border-t border-[var(--line)] bg-white md:hidden" aria-label="Mobile navigation">
            <div className="site-wrap flex flex-col py-2">
              {links.map((link) => (
                <Link key={link.label} href={link.href} onClick={() => setOpen(false)} className="border-b border-[var(--line)] py-3.5 text-sm font-bold last:border-0">
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
