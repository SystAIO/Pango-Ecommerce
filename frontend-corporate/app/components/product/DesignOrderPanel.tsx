"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, CloudUpload, Mic, Minus, Plus, ShieldCheck } from "lucide-react";
import { qtySlabs, slabFor, type CorporateProduct } from "@/lib/products";

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export default function DesignOrderPanel({ product, onOpenStudio, onAddToCart }: {
  product: CorporateProduct;
  onOpenStudio: (image?: string) => void;
  onAddToCart: (items: { size: string; quantity: number }[], instructions: string, voiceNote: string) => void;
}) {
  const [sizeQty, setSizeQty] = useState<Record<string, number>>(() =>
    Object.fromEntries(product.sizes.map((size) => [size.label, 0]))
  );
  const [instructions, setInstructions] = useState("");
  const [voiceNote, setVoiceNote] = useState("");
  const [added, setAdded] = useState(false);
  const logoInput = useRef<HTMLInputElement>(null);
  const audioInput = useRef<HTMLInputElement>(null);

  const total = Object.values(sizeQty).reduce((sum, value) => sum + value, 0);
  const slab = slabFor(Math.max(total, 2));
  const perPiece = Math.round(product.basePrice * (1 - slab.discount / 100));
  const items = product.sizes.filter((size) => sizeQty[size.label] > 0).map((size) => ({ size: size.label, quantity: sizeQty[size.label] }));

  const readFile = (file: File | undefined, callback: (data: string) => void) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => callback(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <div className="mt-6 space-y-3">
      {/* Primary design CTA */}
      <button type="button" onClick={() => onOpenStudio()} className="w-full rounded-xl bg-[#ff5a2a] px-5 py-3.5 text-center transition-colors hover:bg-[#e3461c]">
        <span className="block text-sm font-extrabold text-white">Design Your {product.name}</span>
        <span className="block text-[11px] font-semibold text-white/85">Upload logo &amp; preview instantly</span>
      </button>

      {/* Upload info */}
      <div className="rounded-xl border border-[var(--line)] bg-white px-5 py-4 text-center">
        <p className="text-sm font-extrabold text-[var(--ink)]">⬆️ Just Upload Your Logo</p>
        <p className="mt-1 text-xs text-[var(--muted)]">Our team will design &amp; share preview for approval</p>
      </div>

      {/* Upload box */}
      <label className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed border-slate-200 bg-[#fcfcfd] px-4 py-4 hover:border-[#ff5a2a]">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#ff5a2a]"><CloudUpload className="h-5 w-5" /></span>
        <span>
          <span className="block text-sm font-extrabold text-[var(--ink)]">Upload your logo</span>
          <span className="block text-[11px] text-[var(--muted)]">PNG, JPG, PDF, AI, CDR or SVG · up to 20 MB</span>
        </span>
        <input ref={logoInput} type="file" accept="image/*,.pdf,.ai,.cdr,.svg" hidden onChange={(event) => readFile(event.target.files?.[0], (data) => onOpenStudio(data))} />
      </label>

      {/* Optional text */}
      <textarea
        value={instructions}
        onChange={(event) => setInstructions(event.target.value)}
        placeholder="Any text or special instructions?"
        rows={3}
        className="w-full resize-y rounded-xl border border-[var(--line)] px-4 py-3 text-sm text-[var(--ink)] outline-none focus:border-[#ff5a2a]"
      />
      <p className="px-1 text-[11px] leading-relaxed text-[var(--muted)]">
        Our team designs it for you and sends a preview on WhatsApp to approve before printing.
      </p>

      {/* Size grid */}
      <div className="rounded-xl border border-[var(--line)] bg-[#f7f8fa] p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-extrabold text-[var(--ink)]">T-shirt sizes <span className="ml-1 font-semibold text-[var(--muted)]">{total}/2 Selected</span></p>
          <a href="#size-chart" className="flex items-center gap-1 text-[11px] font-bold text-[#ff5a2a] underline underline-offset-2">Size chart <ArrowUpRight className="h-3 w-3" /></a>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {product.sizes.map((size) => (
            <div key={size.label} className="rounded-lg border border-[var(--line)] bg-white p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[var(--ink)]">{size.label} ({size.label === "S" ? 36 : size.label === "M" ? 38 : size.label === "L" ? 40 : size.label === "XL" ? 42 : size.label === "2XL" ? 44 : size.label === "3XL" ? 46 : 48})</span>
                {size.discount > 0 ? <span className="text-[9px] font-bold text-[#ff5a2a]">+{size.discount}%</span> : null}
              </div>
              <div className="mt-2 flex items-center justify-between gap-1">
                <button type="button" aria-label={`Remove ${size.label}`} onClick={() => setSizeQty((q) => ({ ...q, [size.label]: Math.max(0, q[size.label] - 1) }))} className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-[var(--ink)]"><Minus className="h-3 w-3" /></button>
                <span className="text-xs font-extrabold text-[var(--ink)]">{sizeQty[size.label]}</span>
                <button type="button" aria-label={`Add ${size.label}`} onClick={() => setSizeQty((q) => ({ ...q, [size.label]: q[size.label] + 1 }))} className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-[var(--ink)]"><Plus className="h-3 w-3" /></button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-[#ff5a2a] transition-all" style={{ width: `${Math.min(100, (total / 2) * 100)}%` }} />
        </div>
        <p className="mt-2 text-[11px] text-[var(--muted)]">{total < 2 ? `Choose sizes for ${2 - total} more` : "Minimum order met — you can add more sizes"}</p>
      </div>

      {/* Bulk discount slabs */}
      <div className="rounded-xl border border-[var(--line)] bg-white px-4 py-3">
        <p className="text-[11px] font-extrabold text-[var(--ink)]">Volume discounts</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {qtySlabs.map((option) => (
            <span key={option.label} className={`rounded-md border px-2 py-1 text-[10px] font-bold ${slab.label === option.label ? "border-[#ff5a2a] bg-orange-50 text-[#ff5a2a]" : "border-slate-200 text-slate-500"}`}>
              {option.label} · {option.discount}%
            </span>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-[var(--muted)]">{total} pcs × {inr(perPiece)} = <strong className="text-[var(--ink)]">{inr(total * perPiece)}</strong> · {slab.discount}% off</p>
      </div>

      {/* Voice note */}
      <button type="button" onClick={() => audioInput.current?.click()} className="flex w-full items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-left">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff5a2a] text-white"><Mic className="h-5 w-5" /></span>
        <span className="min-w-0">
          <span className="flex items-center gap-2 text-sm font-extrabold text-[var(--ink)]">Record a voice note <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">Optional</span></span>
          <span className="block truncate text-[11px] text-[var(--muted)]">{voiceNote ? "Voice note attached ✓" : "Additional instructions, if any"}</span>
        </span>
        <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[#ff5a2a]" />
        <input ref={audioInput} type="file" accept="audio/*" hidden onChange={(event) => setVoiceNote(event.target.files?.[0]?.name ?? "")} />
      </button>

      {/* Assurance */}
      <div className="rounded-xl bg-[#fff6ea] px-4 py-3.5">
        <p className="flex items-start gap-2 text-xs font-extrabold text-[#8a4b12]"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> We&apos;ll Send Design for Approval After Order Is Placed/Confirmed</p>
        <p className="mt-2 text-[11px] leading-relaxed text-[#9a6434]">Don&apos;t have a logo? No problem! Place your order with text only — our team will create and share a custom design for you.</p>
      </div>

      {/* Add to cart */}
      <button
        type="button"
        disabled={total < 2}
        onClick={() => { onAddToCart(items, instructions, voiceNote); setAdded(true); }}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#101828] px-5 py-4 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {added ? <><Check className="h-4 w-4" /> Added to cart</> : <>ADD TO CART · {inr(total * perPiece)}</>}
      </button>
    </div>
  );
}
