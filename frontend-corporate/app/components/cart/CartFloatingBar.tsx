"use client";

import { useEffect, useState } from "react";
import { ShoppingCart, X } from "lucide-react";
import { inr } from "@/lib/cart";
import { useCart } from "./CartContext";

/** Bottom-centre mini cart shown once something has been added. */
export default function CartFloatingBar() {
  const { items, totals, lastAddedId, openCart } = useCart();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(false);
  }, [lastAddedId]);

  // Sample orders go straight to checkout — never show the cart bar for them.
  if (dismissed || items.length === 0 || items.every((item) => item.isSample)) return null;

  const item = items.find((line) => line.id === lastAddedId) ?? items[0];
  const mrp = item.mrp * item.quantity;
  const off = mrp > 0 ? Math.round((1 - (totals.subtotal / totals.mrpTotal)) * 100) : 0;

  return (
    <div className="fixed bottom-5 left-1/2 z-[70] w-[calc(100%-24px)] max-w-2xl -translate-x-1/2">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xl sm:gap-4 sm:p-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--soft)] sm:h-16 sm:w-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.colorImage} alt={item.color} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-bold text-[var(--ink)] sm:text-xs">
            {item.color} · {item.quantity} pcs · {item.title}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-sm font-extrabold text-[var(--ink)]">{inr(totals.subtotal)}</span>
            <span className="text-[11px] text-slate-400 line-through">{inr(mrp)}</span>
            {off > 0 ? (
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">{off}% OFF</span>
            ) : null}
          </div>
        </div>
        <button
          type="button"
          onClick={openCart}
          className="flex shrink-0 items-center gap-2 rounded-xl bg-[#ff5a2a] px-4 py-3 text-xs font-extrabold text-white transition-colors hover:bg-[#e3461c] sm:px-6"
        >
          <ShoppingCart className="h-4 w-4" />
          <span className="hidden sm:inline">Add to cart</span>
        </button>
        <button
          type="button"
          aria-label="Dismiss cart bar"
          onClick={() => setDismissed(true)}
          className="hidden rounded-full p-1.5 text-slate-400 hover:bg-slate-100 sm:block"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
