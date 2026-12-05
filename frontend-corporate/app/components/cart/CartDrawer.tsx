"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Trash2, X } from "lucide-react";
import { cartLinePrice, CHECKOUT_DISCOUNT_PERCENT, inr } from "@/lib/cart";
import { useCart } from "./CartContext";
import { useAuth } from "../../context/AuthContext";

export default function CartDrawer() {
  const router = useRouter();
  const { items, totals, isOpen, closeCart, removeItem } = useCart();
  const { user } = useAuth();
  const linePrice = (item: (typeof items)[number]) =>
    cartLinePrice(item, Math.max(totals.pieces, 2)) * item.quantity;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className="absolute inset-0 h-full w-full cursor-default bg-black/55"
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-5">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-[var(--orange)]" />
            <h2 className="text-lg font-extrabold text-[var(--ink)]">Shopping Cart</h2>
          </div>
          <button type="button" onClick={closeCart} aria-label="Close" className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <ShoppingCart className="h-10 w-10 text-slate-300" />
              <p className="text-sm font-bold text-[var(--ink)]">Your cart is empty</p>
              <p className="text-xs text-[var(--muted)]">Add sizes to a product to see them here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="rounded-2xl border border-[var(--line)] bg-[#fcfcfd] p-4">
                  <div className="flex gap-3">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--soft)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.colorImage} alt={item.color} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-extrabold leading-snug text-[var(--ink)]">{item.title}</p>
                      <p className="mt-1 text-[11px] text-[var(--muted)]">2 pcs Sample / {item.color}{item.fabric ? ` / ${item.fabric}` : ""}</p>
                      <p className="mt-1 text-[11px] text-[var(--muted)]">Logo: To be shared after order</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <span className="rounded-full border border-[var(--line)] bg-white px-2.5 py-1 text-[10px] font-bold text-[var(--ink)]">
                          {item.size}: {item.quantity}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.title} ${item.size}`}
                      className="h-8 w-8 shrink-0 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200"
                    >
                      <Trash2 className="mx-auto h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-3">
                    <span className="text-[11px] text-slate-400 line-through">{inr(item.mrp * item.quantity)}</span>
                    <span className="text-base font-extrabold text-[var(--ink)]">{inr(linePrice(item))}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-[var(--line)] bg-white px-5 py-5">
            <p className="rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">
              {CHECKOUT_DISCOUNT_PERCENT}% Additional Discount on Checkout ({inr(totals.discount)})
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-[var(--muted)]"><span>Subtotal</span><span>{inr(totals.subtotal)}</span></div>
              <div className="flex justify-between font-bold text-emerald-700"><span>Discount</span><span>− {inr(totals.discount)}</span></div>
              <div className="flex justify-between border-t border-[var(--line)] pt-3 text-lg font-extrabold text-[var(--ink)]"><span>Total</span><span>{inr(totals.total)}</span></div>
              <p className="text-right text-[11px] text-[var(--muted)]">Inclusive of all taxes and shipping</p>
            </div>
            <button
              type="button"
              onClick={() => {
                closeCart();
                router.push(user ? "/checkout" : "/login?next=%2Fcheckout");
              }}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#101828] px-5 py-4 text-sm font-extrabold text-white transition-colors hover:bg-black"
            >
              BUY NOW <span className="text-lg">›</span>
            </button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
