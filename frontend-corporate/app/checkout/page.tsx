"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, Package, ShieldCheck, Truck } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../components/cart/CartContext";
import { DEFAULT_SITE } from "@/lib/corporate-content";
import { inr, type CartItem, type CartTotals } from "@/lib/cart";

type Form = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  gstin: string;
  addressType: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
};

type PlacedOrder = {
  id: string;
  createdAt: string;
  customer: Form;
  items: CartItem[];
  totals: CartTotals;
};

const EMPTY: Form = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  gstin: "",
  addressType: "Office",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
  notes: "",
};

const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[#fbfbfc] px-4 py-2.5 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--orange)] focus:bg-white";
const labelClass = "mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]";

function Summary({ items, totals }: { items: CartItem[]; totals: CartTotals }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
      <h2 className="text-base font-extrabold text-[var(--ink)]">Order summary</h2>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3 border-b border-[var(--line)] pb-3 last:border-0">
            <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--soft)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.colorImage} alt={item.color} className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-extrabold text-[var(--ink)]">{item.title}</p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">
                {item.color}{item.fabric ? ` · ${item.fabric}` : ""} · {item.size} × {item.quantity}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between text-[var(--muted)]"><span>Subtotal ({totals.pieces} pcs)</span><span>{inr(totals.subtotal)}</span></div>
        <div className="flex justify-between font-bold text-emerald-700"><span>12% checkout discount</span><span>− {inr(totals.discount)}</span></div>
        <div className="flex justify-between border-t border-[var(--line)] pt-3 text-lg font-extrabold text-[var(--ink)]"><span>Total</span><span>{inr(totals.total)}</span></div>
        <p className="text-right text-[11px] text-[var(--muted)]">Inclusive of all taxes and shipping</p>
      </div>
      <p className="mt-4 rounded-xl bg-[#fff6ea] px-4 py-3 text-[11px] font-semibold leading-relaxed text-[#8a4b12]">
        No payment is collected on this page. Our team will call you to confirm the artwork, then share the payment link.
      </p>
    </div>
  );
}

export default function CorporateCheckout() {
  const { items, totals, clearCart } = useCart();
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const isSampleCart = items.length > 0 && items.every((item) => item.isSample);

  const set = (patch: Partial<Form>) => setForm((current) => ({ ...current, ...patch }));

  const placeOrder = async () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email";
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Enter a valid phone number";
    if (!form.line1.trim()) next.line1 = "Enter the address";
    if (!form.city.trim()) next.city = "Enter the city";
    if (!form.state.trim()) next.state = "Enter the state";
    if (form.pincode.replace(/\D/g, "").length !== 6) next.pincode = "Enter a 6-digit pincode";
    setErrors(next);
    if (Object.keys(next).length || items.length === 0) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/corporate-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          customer: form,
          items: items.map((item) => ({
            productSlug: item.productSlug,
            productName: item.productName,
            title: item.title,
            color: item.color,
            fabric: item.fabric,
            size: item.size,
            quantity: item.quantity,
            mrp: item.mrp,
          })),
          totals,
          isSample: items.some((item) => item.isSample),
          logoDataUrl: items.find((item) => item.logoDataUrl)?.logoDataUrl ?? "",
          voiceNoteDataUrl: items.find((item) => item.voiceNoteDataUrl)?.voiceNoteDataUrl ?? "",
          additionalMessage: items.find((item) => item.additionalMessage)?.additionalMessage ?? "",
        }),
      });
      const data = (await response.json()) as {
        error?: string;
        order?: { id: string; createdAt: string };
      };
      if (!response.ok || !data.order) throw new Error(data.error || "Could not place the order");
      setPlaced({
        id: data.order.id,
        createdAt: data.order.createdAt,
        customer: form,
        items,
        totals,
      });
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not place the order");
    } finally {
      setSubmitting(false);
    }
  };

  if (placed) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="site-wrap py-16">
          <div className="mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-emerald-50/60 p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h1 className="mt-4 text-2xl font-extrabold text-[var(--ink)]">Your order has been recorded.</h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Our team will be reaching out within 24 hours.
            </p>
            <p className="mt-3 text-xs text-[var(--muted)]">
              Order number: <span className="font-extrabold text-[var(--ink)]">{placed.id}</span>
            </p>
            <div className="mt-6 rounded-xl bg-white p-4 text-left text-sm">
              <p className="font-extrabold text-[var(--ink)]">{placed.totals.pieces} pcs · {inr(placed.totals.total)}</p>
              <p className="mt-1 text-[var(--muted)]">Deliver to: {placed.customer.line1}, {placed.customer.city}, {placed.customer.state} {placed.customer.pincode}</p>
            </div>
            <Link href="/" className="btn-dark mt-6 inline-flex text-sm">Back to home</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="site-wrap py-10">
        <nav className="text-xs text-[var(--muted)]">
          <Link href="/" className="hover:text-[var(--orange)]">Home</Link> / <span className="font-semibold text-[var(--ink)]">Checkout</span>
        </nav>
        <h1 className="mt-4 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">Your details</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          {isSampleCart ? "We need a few details to send your sample." : "We need a few details to process your bulk order."}
        </p>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[var(--line)] bg-[#fbfbfc] p-8 text-center">
            <Package className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-3 text-sm font-bold text-[var(--ink)]">Your cart is empty</p>
            <Link href="/tshirts" className="btn-accent mt-5 inline-flex text-sm">Shop T-Shirts</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <section className="rounded-2xl border border-[var(--line)] bg-white p-6">
              <h2 className="text-base font-extrabold text-[var(--ink)]">Contact & delivery</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Full name *</label>
                  <input className={inputClass} value={form.fullName} onChange={(e) => set({ fullName: e.target.value })} placeholder="Your name" />
                  {errors.fullName ? <p className="mt-1 text-[11px] text-rose-600">{errors.fullName}</p> : null}
                </div>
                <div>
                  <label className={labelClass}>Phone *</label>
                  <input className={inputClass} value={form.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="+91 98765 43210" />
                  {errors.phone ? <p className="mt-1 text-[11px] text-rose-600">{errors.phone}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Email *</label>
                  <input className={inputClass} type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} placeholder="you@company.com" />
                  {errors.email ? <p className="mt-1 text-[11px] text-rose-600">{errors.email}</p> : null}
                </div>
                <div>
                  <label className={labelClass}>Company name</label>
                  <input className={inputClass} value={form.company} onChange={(e) => set({ company: e.target.value })} placeholder="Optional" />
                </div>
                <div>
                  <label className={labelClass}>GSTIN</label>
                  <input className={inputClass} value={form.gstin} onChange={(e) => set({ gstin: e.target.value.toUpperCase() })} placeholder="Optional — for GST invoice" />
                </div>
                <div>
                  <label className={labelClass}>Address type</label>
                  <select className={inputClass} value={form.addressType} onChange={(e) => set({ addressType: e.target.value })}>
                    {["Office", "Home", "Warehouse", "Other"].map((value) => <option key={value}>{value}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Pincode *</label>
                  <input className={inputClass} inputMode="numeric" value={form.pincode} onChange={(e) => set({ pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })} placeholder="826001" />
                  {errors.pincode ? <p className="mt-1 text-[11px] text-rose-600">{errors.pincode}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Address line 1 *</label>
                  <input className={inputClass} value={form.line1} onChange={(e) => set({ line1: e.target.value })} placeholder="Flat / building / street" />
                  {errors.line1 ? <p className="mt-1 text-[11px] text-rose-600">{errors.line1}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Address line 2</label>
                  <input className={inputClass} value={form.line2} onChange={(e) => set({ line2: e.target.value })} placeholder="Landmark, near, etc. (optional)" />
                </div>
                <div>
                  <label className={labelClass}>City *</label>
                  <input className={inputClass} value={form.city} onChange={(e) => set({ city: e.target.value })} placeholder="Dhanbad" />
                  {errors.city ? <p className="mt-1 text-[11px] text-rose-600">{errors.city}</p> : null}
                </div>
                <div>
                  <label className={labelClass}>State *</label>
                  <input className={inputClass} value={form.state} onChange={(e) => set({ state: e.target.value })} placeholder="Jharkhand" />
                  {errors.state ? <p className="mt-1 text-[11px] text-rose-600">{errors.state}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Design / order notes</label>
                  <textarea className={inputClass} rows={3} value={form.notes} onChange={(e) => set({ notes: e.target.value })} placeholder="Logo colours, print placement, deadline…" />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-medium text-[var(--muted)]">
                <span className="flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" /> Your details stay private</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" /> GST invoice available</span>
                <span className="flex items-center gap-1.5"><Truck className="h-3.5 w-3.5" /> Pan-India delivery</span>
              </div>

              {submitError ? <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-[11px] font-bold text-rose-700">{submitError}</p> : null}
              <button type="button" onClick={placeOrder} disabled={submitting} className="btn-accent mt-6 w-full justify-center text-sm disabled:opacity-60">
                {submitting ? "Please wait…" : isSampleCart ? "CONTINUE" : `PLACE ORDER · ${inr(totals.total)}`}
              </button>
              <p className="mt-3 text-center text-[11px] text-[var(--muted)]">
                Questions? Email {DEFAULT_SITE.email} or call {DEFAULT_SITE.phoneDisplay}.
              </p>
            </section>

            <Summary items={items} totals={totals} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
