"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { qtyPriceTable, qtySlabs, type CorporateProduct, type PriceSlab } from "@/lib/products";

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export default function QuantityPanel({
  product,
  slabs,
}: {
  product: CorporateProduct;
  slabs?: PriceSlab[];
}) {
  const [quantity, setQuantity] = useState(2);
  const activeSlabs: PriceSlab[] = slabs && slabs.length
    ? slabs
    : qtySlabs.map((slab, index) => ({ ...slab, price: qtyPriceTable[product.slug][index] }));
  const index = Math.max(0, activeSlabs.findIndex((slab) => quantity >= slab.min && quantity <= slab.max));
  const price = activeSlabs[index]?.price ?? product.basePrice;
  const total = price * quantity;
  const next = activeSlabs[index + 1];
  const nextPrice = next?.price ?? null;

  return (
    <div className="mt-4 rounded-2xl border border-[var(--line)] bg-[#fbfbfc] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold text-[var(--navy)]">Quantity</h2>
        <span className="rounded-lg bg-[var(--orange)] px-3 py-1.5 text-xs font-bold text-white">{quantity} pcs</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center overflow-hidden rounded-xl border border-[var(--line)] bg-white">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(2, q - 1))} className="px-4 py-3 text-[var(--navy)] hover:bg-[var(--mist)] disabled:opacity-30" disabled={quantity <= 2}>
            <Minus className="h-4 w-4" />
          </button>
          <input
            type="number"
            min={2}
            inputMode="numeric"
            value={quantity}
            onChange={(event) => setQuantity(Math.max(2, Number.parseInt(event.target.value, 10) || 2))}
            aria-label="Quantity"
            className="w-14 border-x border-[var(--line)] py-3 text-center text-base font-bold text-[var(--navy)] outline-none"
          />
          <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((q) => q + 1)} className="px-4 py-3 text-[var(--navy)] hover:bg-[var(--mist)]">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <div>
          <p className="text-sm font-bold text-[#2c324e]">{inr(price)} <span className="text-xs font-normal text-[var(--muted)]">per piece</span></p>
          <p className="text-xs text-[var(--muted)]"><span className="font-semibold text-[var(--navy)]">{inr(total)}</span> total</p>
        </div>
      </div>

      <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#98a1b0]">Quantity-wise price list</p>
      <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
        {activeSlabs.map((slab, slabIndex) => {
          const discount = Math.max(0, Math.round((1 - slab.price / Math.max(product.basePrice, 1)) * 100));
          return (
            <button
              key={`${slab.min}-${slab.max}`}
              type="button"
              onClick={() => setQuantity(slab.min)}
              className={`rounded-xl border px-1.5 py-2.5 text-center transition-colors ${slabIndex === index ? "border-[var(--orange)] bg-[#fff1e9]" : "border-[var(--line)] bg-white hover:border-[var(--orange)]"}`}
            >
              <span className="block text-[10px] font-bold text-[var(--navy)]">{slab.label}</span>
              <span className="mt-1 block text-sm font-extrabold text-[#2c324e]">{inr(slab.price)}</span>
              <span className={`block text-[10px] font-bold ${discount === 0 ? "text-[#98a1b0]" : "text-emerald-600"}`}>
                {discount === 0 ? "Base" : `${discount}% less`}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#eaf7ef] px-4 py-3">
        {next && nextPrice !== null ? (
          <>
            <p className="text-xs font-semibold text-[#24613f]">
              Add <strong>{next.min - quantity}</strong> more piece{next.min - quantity > 1 ? "s" : ""} → pay <strong>{inr(nextPrice)}/pc</strong> and save <strong>{inr(price - nextPrice)}</strong> on every piece.
            </p>
            <button type="button" onClick={() => setQuantity(next.min)} className="rounded-lg bg-[#1f7a4d] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#18613d]">
              Make it {next.min}
            </button>
          </>
        ) : (
          <p className="text-xs font-bold text-[#24613f]">You&apos;ve unlocked the best bulk price.</p>
        )}
      </div>
    </div>
  );
}
