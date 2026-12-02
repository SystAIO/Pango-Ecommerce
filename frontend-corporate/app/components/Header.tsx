"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Clock3, Gift, Menu, ReceiptText, Search, ShoppingBag, Truck, UserRound, X } from "lucide-react";
import { CORPORATE } from "@/lib/site";

const links = [
  { label: "Corporate", href: "#corporate" },
  { label: "T-Shirt", href: "#tshirts" },
  { label: "Hoodies", href: "#hoodies" },
];

const promises = [
  { icon: Truck, text: "Free shipping on all orders above ₹999" },
  { icon: Clock3, text: "Customize now, get it by 25th Dec" },
  { icon: ReceiptText, text: "GST invoice available" },
  { icon: Gift, text: "Corporate gifting solutions" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Offer strip */}
      <div className="bg-[var(--navy)] text-white">
        <div className="site-wrap flex flex-wrap items-center justify-center gap-x-8 gap-y-1.5 py-2.5 text-[11px] font-medium sm:text-xs">
          {promises.map(({ icon: Icon, text }) => (
            <span key={text} className="flex items-center gap-1.5 whitespace-nowrap">
              <Icon className="h-3.5 w-3.5 text-[var(--orange)]" aria-hidden />
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-[var(--line)] bg-white/95 backdrop-blur">
        <div className="site-wrap flex h-[68px] items-center justify-between gap-4">
          <Link href="/" aria-label={CORPORATE.name} className="flex shrink-0 items-center">
            <Image
              src={CORPORATE.logo}
              alt="Pango Apparels"
              width={120}
              height={65}
              priority
              className="h-11 w-auto object-contain sm:h-12"
            />
          </Link>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--orange)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button type="button" aria-label="Search" className="rounded-full p-2 text-[var(--ink)] hover:bg-[var(--soft)]">
              <Search className="h-5 w-5" />
            </button>
            <Link href="#founder" aria-label="Account" className="rounded-full p-2 text-[var(--ink)] hover:bg-[var(--soft)]">
              <UserRound className="h-5 w-5" />
            </Link>
            <button type="button" aria-label="Cart" className="relative rounded-full p-2 text-[var(--ink)] hover:bg-[var(--soft)]">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--orange)] px-1 text-[10px] font-bold text-white">
                0
              </span>
            </button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="rounded-full p-2 text-[var(--ink)] hover:bg-[var(--soft)] md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav className="border-t border-[var(--line)] bg-white md:hidden" aria-label="Mobile navigation">
            <div className="site-wrap flex flex-col py-2">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-[var(--line)] py-3 text-sm font-semibold last:border-0"
                >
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
