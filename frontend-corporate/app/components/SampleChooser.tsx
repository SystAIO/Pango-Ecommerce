"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, PackageCheck, X } from "lucide-react";

const samples = [
  { label: "Polo T-Shirt", detail: "Classic collar · single sample", href: "/tshirts?category=polo&sample=1" },
  { label: "Round Neck T-Shirt", detail: "Classic round neck · single sample", href: "/tshirts?category=round-neck&sample=1" },
  { label: "Hoodie", detail: "Heavyweight fleece · single sample", href: "/hoodies?sample=1" },
];

/** Hero CTA — opens a chooser before entering the locked single-piece sample flow. */
export default function SampleChooser() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
      >
        <PackageCheck className="h-4 w-4" /> Get Your Sample <ArrowRight className="h-4 w-4" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Choose your sample">
          <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-0 h-full w-full cursor-default bg-black/60" />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Sample order</p>
                <h2 className="mt-1 text-xl font-extrabold text-[var(--ink)]">Which sample do you need?</h2>
                <p className="mt-1 text-xs text-[var(--muted)]">One piece, one colour, one fabric — nothing else to configure.</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-2">
              {samples.map((sample) => (
                <Link
                  key={sample.label}
                  href={sample.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] px-4 py-3.5 transition-colors hover:border-[var(--orange)] hover:bg-orange-50"
                >
                  <span>
                    <span className="block text-sm font-extrabold text-[var(--ink)]">{sample.label}</span>
                    <span className="mt-0.5 block text-[11px] text-[var(--muted)]">{sample.detail}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--orange)]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
