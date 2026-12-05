"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, CloudUpload, Mic, Minus, Plus, ShieldCheck } from "lucide-react";
import { qtyPriceTable, qtySlabs, type CorporateProduct, type PriceSlab } from "@/lib/products";

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export default function DesignOrderPanel({
  product,
  slabs,
  ctaLabel,
  assurance,
  sampleMode,
  onLogoSelected,
  onOpenStudio,
  onAddToCart,
}: {
  product: CorporateProduct;
  slabs?: PriceSlab[];
  ctaLabel?: string;
  assurance?: string;
  sampleMode?: boolean;
  onLogoSelected?: (dataUrl: string) => void;
  onOpenStudio: (image?: string) => void;
  onAddToCart: (
    items: { size: string; quantity: number }[],
    message: string,
    voiceNoteDataUrl: string
  ) => void;
}) {
  const [sizeQty, setSizeQty] = useState<Record<string, number>>(() =>
    sampleMode
      ? Object.fromEntries(product.sizes.map((size, index) => [size.label, index === 0 ? 1 : 0]))
      : Object.fromEntries(product.sizes.map((size) => [size.label, 0]))
  );
  const [message, setMessage] = useState("");
  const [voiceNote, setVoiceNote] = useState("");
  const [voiceName, setVoiceName] = useState("");
  const [added, setAdded] = useState(false);
  const logoInput = useRef<HTMLInputElement>(null);
  const audioInput = useRef<HTMLInputElement>(null);

  const total = Object.values(sizeQty).reduce((sum, value) => sum + value, 0);
  const activeSlabs: PriceSlab[] = slabs && slabs.length
    ? slabs
    : qtySlabs.map((slab, index) => ({ ...slab, price: qtyPriceTable[product.slug][index] }));
  const orderedPieces = Math.max(total, 2);
  const slabIndex = Math.max(
    0,
    activeSlabs.findIndex((slab) => orderedPieces >= slab.min && orderedPieces <= slab.max)
  );
  const perPiece = activeSlabs[slabIndex]?.price ?? product.basePrice;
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
        <span className="block text-sm font-extrabold text-white">{ctaLabel || `Design Your ${product.name}`}</span>
        <span className="block text-[11px] font-semibold text-white/85">Upload logo &amp; preview instantly</span>
      </button>

      {/* Upload info — highlighted, this is the primary action on the page */}
      <div className="rounded-xl border-2 border-[var(--accent)] bg-[#fff3ed] px-5 py-4 text-center shadow-[0_0_0_4px_rgba(255,90,42,0.08)]">
        <p className="text-sm font-extrabold text-[var(--accent-dark)]">⬆️ Just Upload Your Logo</p>
        <p className="mt-1 text-xs font-semibold text-[#8a4b12]">Our team will design &amp; share preview for approval</p>
      </div>

      {/* Upload box */}
      <label className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed border-slate-200 bg-[#fcfcfd] px-4 py-4 hover:border-[#ff5a2a]">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#ff5a2a]"><CloudUpload className="h-5 w-5" /></span>
        <span>
          <span className="block text-sm font-extrabold text-[var(--ink)]">Upload your logo</span>
          <span className="block text-[11px] text-[var(--muted)]">PNG, JPG, PDF, AI, CDR or SVG · up to 20 MB</span>
        </span>
        <input
          ref={logoInput}
          type="file"
          accept="image/*,.pdf,.ai,.cdr,.svg"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            if (file.type.startsWith("image/")) {
              readFile(file, (data) => { onLogoSelected?.(data); onOpenStudio(data); });
            } else {
              onOpenStudio();
            }
          }}
        />
      </label>

      {/* Size grid */}
      <div className="rounded-xl border border-[var(--line)] bg-[#f7f8fa] p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-extrabold text-[var(--ink)]">
            T-shirt sizes <span className="ml-1 font-semibold text-[var(--muted)]">
              {sampleMode ? "1 sample size selected" : `${total}/2 Selected`}
            </span>
          </p>
          {!sampleMode ? (
            <a href="#size-chart" className="flex items-center gap-1 text-[11px] font-bold text-[#ff5a2a] underline underline-offset-2">Size chart <ArrowUpRight className="h-3 w-3" /></a>
          ) : null}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {product.sizes.map((size) => (
            <div key={size.label} className={`rounded-lg border bg-white p-2.5 ${sampleMode && sizeQty[size.label] === 0 ? "opacity-50" : ""}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[var(--ink)]">
                  {size.label} ({size.label === "S" ? 36 : size.label === "M" ? 38 : size.label === "L" ? 40 : size.label === "XL" ? 42 : size.label === "2XL" ? 44 : size.label === "3XL" ? 46 : 48})
                </span>
                {!sampleMode && size.discount > 0 ? <span className="text-[9px] font-bold text-[#ff5a2a]">+{size.discount}%</span> : null}
              </div>
              <div className="mt-2 flex items-center justify-between gap-1">
                <button
                  type="button"
                  disabled={sampleMode}
                  aria-label={`Remove ${size.label}`}
                  onClick={() => setSizeQty((q) => ({ ...q, [size.label]: Math.max(0, q[size.label] - 1) }))}
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-[var(--ink)] disabled:opacity-40"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="text-xs font-extrabold text-[var(--ink)]">{sizeQty[size.label]}</span>
                <button
                  type="button"
                  disabled={sampleMode}
                  aria-label={`Add ${size.label}`}
                  onClick={() => setSizeQty((q) => ({ ...q, [size.label]: q[size.label] + 1 }))}
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-[var(--ink)] disabled:opacity-40"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
        {!sampleMode ? (
          <>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-[#ff5a2a] transition-all" style={{ width: `${Math.min(100, (total / 2) * 100)}%` }} />
            </div>
            <p className="mt-2 text-[11px] text-[var(--muted)]">{total < 2 ? `Choose sizes for ${2 - total} more` : "Minimum order met — you can add more sizes"}</p>
          </>
        ) : (
          <p className="mt-3 text-[11px] font-semibold text-emerald-700">Sample order · 1 piece selected automatically.</p>
        )}
      </div>

      {/* Voice note */}
      <button type="button" onClick={() => audioInput.current?.click()} className="flex w-full items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-left">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff5a2a] text-white"><Mic className="h-5 w-5" /></span>
        <span className="min-w-0">
          <span className="flex items-center gap-2 text-sm font-extrabold text-[var(--ink)]">Record a voice note <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">Optional</span></span>
          <span className="block truncate text-[11px] text-[var(--muted)]">{voiceName ? "Voice note attached ✓" : "Additional instructions, if any"}</span>
        </span>
        <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-[#ff5a2a]" />
        <input
          ref={audioInput}
          type="file"
          accept="audio/*"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            setVoiceName(file?.name ?? "");
            if (file) readFile(file, setVoiceNote);
          }}
        />
      </button>
      {voiceNote ? <audio controls src={voiceNote} className="mt-2 h-9 w-full" /> : null}

      {/* Additional message — after the recording section */}
      <div className="rounded-xl border border-[var(--line)] bg-white px-4 py-3">
        <p className="text-xs font-extrabold text-[var(--ink)]">Additional message <span className="ml-1 font-semibold text-[var(--muted)]">Optional</span></p>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Logo colours, print placement, deadline, or anything else our team should know…"
          rows={3}
          className="mt-2 w-full resize-y rounded-lg border border-[var(--line)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[#ff5a2a]"
        />
        <p className="mt-1 text-[10px] text-[var(--muted)]">Shared with the admin along with your logo and voice note.</p>
      </div>

      {/* Assurance */}
      <div className="rounded-xl bg-[#fff6ea] px-4 py-3.5">
        <p className="flex items-start gap-2 text-xs font-extrabold text-[#8a4b12]"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> {assurance || "We'll Send Design for Approval After Order Is Placed/Confirmed"}</p>
        <p className="mt-2 text-[11px] leading-relaxed text-[#9a6434]">Don&apos;t have a logo? No problem! Place your order with text only — our team will create and share a custom design for you.</p>
      </div>

      {/* Add to cart / Get your sample */}
      <button
        type="button"
        disabled={!sampleMode && total < 2}
        onClick={() => { onAddToCart(items, message, voiceNote); setAdded(true); }}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#101828] px-5 py-4 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {added ? (
          <><Check className="h-4 w-4" /> {sampleMode ? "Sample added" : "Added to cart"}</>
        ) : sampleMode ? (
          <>GET YOUR SAMPLE</>
        ) : (
          <>ADD TO CART · {inr(total * perPiece)}</>
        )}
      </button>
    </div>
  );
}
