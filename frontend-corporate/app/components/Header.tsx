"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight, ChevronDown, Clock3, Gift, LogOut, Menu, ReceiptText, Search, ShoppingBag, Truck, User, X,
} from "lucide-react";
import { DEFAULT_SITE, type CorporateSite } from "@/lib/corporate-content";
import { useCart } from "./cart/CartContext";
import { useAuth } from "../context/AuthContext";

const links = [
  { label: "T-Shirt", href: "/tshirts" },
  { label: "Hoodies", href: "/hoodies" },
];

/** The two T-Shirt categories shown in the Pango retail navbar. */
const tshirtCategories = [
  { label: "Polo", href: "/tshirts?category=polo" },
  { label: "Round-neck", href: "/tshirts?category=round-neck" },
];

const promises = [
  { icon: Truck, text: "Free shipping over ₹999" },
  { icon: Clock3, text: "Ready in 48 hours" },
  { icon: ReceiptText, text: "GST invoice available" },
  { icon: Gift, text: "Bulk gifting solutions" },
];

export default function Header({ site = DEFAULT_SITE }: { site?: CorporateSite }) {
  const [open, setOpen] = useState(false);
  const [tshirtOpen, setTshirtOpen] = useState(false);
  const { count, openCart } = useCart();
  const { user, loading: authLoading, logout } = useAuth();
  const [accountOpen, setAccountOpen] = useState(false);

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
          <Link href="/" aria-label={site.name} className="flex shrink-0 items-center">
            <Image src={site.logo} alt={site.name} width={120} height={65} priority className="h-12 w-auto object-contain sm:h-[54px]" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {links.map((link) =>
              link.label === "T-Shirt" ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setTshirtOpen(true)}
                  onMouseLeave={() => setTshirtOpen(false)}
                >
                  <Link
                    href={link.href}
                    aria-expanded={tshirtOpen}
                    className="flex items-center gap-1 rounded-full px-5 py-2.5 text-sm font-bold text-[var(--ink)] transition-colors hover:bg-[var(--mist)] hover:text-[var(--accent)]"
                  >
                    {link.label} <ChevronDown className={`h-3.5 w-3.5 transition-transform ${tshirtOpen ? "rotate-180" : ""}`} />
                  </Link>
                  {tshirtOpen ? (
                    <div className="absolute left-1/2 top-full z-[60] w-44 -translate-x-1/2 pt-2">
                      <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white py-1 shadow-xl">
                        {tshirtCategories.map((category) => (
                          <Link
                            key={category.label}
                            href={category.href}
                            onClick={() => setTshirtOpen(false)}
                            className="block px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--mist)] hover:text-[var(--accent)]"
                          >
                            {category.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-full px-5 py-2.5 text-sm font-bold text-[var(--ink)] transition-colors hover:bg-[var(--mist)] hover:text-[var(--accent)]"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-1.5">
            <button type="button" aria-label="Search" className="rounded-full p-2.5 text-[var(--ink)] transition-colors hover:bg-[var(--mist)]">
              <Search className="h-[18px] w-[18px]" />
            </button>
            <Link href="/#founder" aria-label="About us" className="hidden rounded-full p-2.5 text-[var(--ink)] transition-colors hover:bg-[var(--mist)] sm:block">
              <ArrowUpRight className="h-[18px] w-[18px]" />
            </Link>
            <button type="button" aria-label={`Cart, ${count} pieces`} onClick={openCart} className="relative rounded-full p-2.5 text-[var(--ink)] transition-colors hover:bg-[var(--mist)]">
              <ShoppingBag className="h-[18px] w-[18px]" />
              {count > 0 ? (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-bold text-white">{count}</span>
              ) : null}
            </button>
            {!authLoading ? (
              user ? (
                <div className="relative hidden sm:block">
                  <button
                    type="button"
                    onClick={() => setAccountOpen((value) => !value)}
                    aria-expanded={accountOpen}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--navy)] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[var(--navy-2)]"
                  >
                    <User className="h-3.5 w-3.5" /> {user.name?.split(" ")[0] || "Account"}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${accountOpen ? "rotate-180" : ""}`} />
                  </button>
                  {accountOpen ? (
                    <div className="absolute right-0 top-full z-[70] w-60 pt-2">
                      <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-white shadow-xl">
                        <div className="border-b border-[var(--line)] px-4 py-3">
                          <p className="truncate text-xs font-extrabold text-[var(--ink)]">{user.name}</p>
                          <p className="mt-0.5 truncate text-[11px] text-[var(--muted)]">{user.email}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => { setAccountOpen(false); void logout(); }}
                          className="flex w-full items-center gap-2 px-4 py-3 text-xs font-bold text-[var(--ink)] hover:bg-[var(--mist)]"
                        >
                          <LogOut className="h-4 w-4 text-[var(--accent)]" /> Log out
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link href="/login" className="hidden rounded-full bg-[var(--navy)] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[var(--navy-2)] sm:inline-block">
                  Login
                </Link>
              )
            ) : null}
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
                <div key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-[var(--line)] py-3.5 text-sm font-bold last:border-0"
                  >
                    {link.label}
                    {link.label === "T-Shirt" ? <ChevronDown className="h-4 w-4 text-stone-400" /> : null}
                  </Link>
                  {link.label === "T-Shirt" ? (
                    <div className="border-b border-[var(--line)] bg-[var(--mist)]/40 px-4">
                      {tshirtCategories.map((category) => (
                        <Link
                          key={category.label}
                          href={category.href}
                          onClick={() => setOpen(false)}
                          className="block py-3 text-sm font-semibold text-[var(--muted)] hover:text-[var(--accent)]"
                        >
                          {category.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <div className="border-t border-[var(--line)] pt-3">
                {user ? (
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-[var(--ink)]">{user.name}</p>
                      <p className="truncate text-[11px] text-[var(--muted)]">{user.email}</p>
                    </div>
                    <button type="button" onClick={() => void logout()} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-2 text-[11px] font-bold text-[var(--ink)]">
                      <LogOut className="h-3.5 w-3.5" /> Log out
                    </button>
                  </div>
                ) : (
                  <Link href="/login" onClick={() => setOpen(false)} className="flex items-center justify-between text-sm font-extrabold text-[var(--ink)]">
                    Sign In / Register <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
                  </Link>
                )}
              </div>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
