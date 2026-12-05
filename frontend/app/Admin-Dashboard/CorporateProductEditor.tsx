"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Image as ImageIcon, Package, Plus, RotateCcw, Trash2, Upload } from "lucide-react";
import {
  DEFAULT_PRODUCT_PAGES,
  PAGE_KEYS,
  type CorporateProductKey,
  type CorporateProductsConfig,
  type PriceSlabConfig,
  type ProductColorConfig,
  type ProductPageConfig,
} from "@/lib/corporate-products-config";

type Parent = "tshirt" | "hoodie";
type Child = "polo" | "roundNeck";

function cloneDefaults(): CorporateProductsConfig {
  return Object.fromEntries(
    PAGE_KEYS.map((key) => {
      const page = DEFAULT_PRODUCT_PAGES[key];
      return [key, {
        ...page,
        gallery: [...page.gallery],
        colors: page.colors.map((color) => ({ ...color })),
        fabrics: [...page.fabrics],
        fabricPrices: Object.fromEntries(
          Object.entries(page.fabricPrices).map(([name, prices]) => [name, [...prices]])
        ),
        slabs: page.slabs.map((slab) => ({ ...slab })),
        sizes: [...page.sizes],
        details: [...page.details],
      }];
    })
  ) as CorporateProductsConfig;
}

function Field({
  label,
  value,
  onChange,
  numeric,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  numeric?: boolean;
}) {
  return (
    <label className="text-[10px] font-bold uppercase text-slate-500">
      {label}
      <input
        type={numeric ? "number" : "text"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs normal-case text-slate-800 outline-none focus:border-orange-500"
      />
    </label>
  );
}

function LinesField({
  label,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}) {
  return (
    <label className="block text-[10px] font-bold uppercase text-slate-500">
      {label} <span className="font-normal normal-case text-slate-400">(one per line)</span>
      <textarea
        value={items.join("\n")}
        placeholder={placeholder}
        rows={5}
        onChange={(event) => onChange(event.target.value.split("\n").map((line) => line.trim()).filter(Boolean))}
        className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-xs normal-case text-slate-800 outline-none focus:border-orange-500"
      />
    </label>
  );
}

function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const upload = async (file: File) => {
    setUploading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("folder", "corporate");
      const response = await fetch("/api/upload", { method: "POST", credentials: "include", body: form });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) throw new Error(data.error || "Upload failed");
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
      <p className="text-[10px] font-bold uppercase text-slate-500">{label}</p>
      <div className="mt-2 flex items-start gap-3">
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-slate-300"><ImageIcon className="h-6 w-6" /></span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="/uploads/… or https://…"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-orange-500"
          />
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-[11px] font-bold text-orange-700 hover:bg-orange-100">
            <Upload className="h-3.5 w-3.5" />
            {uploading ? "Uploading…" : "Upload image"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void upload(file);
                event.target.value = "";
              }}
            />
          </label>
          {error ? <p className="text-[10px] text-red-600">{error}</p> : null}
        </div>
      </div>
    </div>
  );
}

function UploadButton({ onUrl }: { onUrl: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <label className="mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-orange-200 bg-orange-50 px-2 py-1 text-[10px] font-bold text-orange-700 hover:bg-orange-100">
      <Upload className="h-3 w-3" /> {busy ? "Uploading…" : "Upload"}
      <input
        type="file"
        accept="image/*"
        className="hidden"
        disabled={busy}
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          setBusy(true);
          try {
            const form = new FormData();
            form.append("file", file);
            form.append("folder", "corporate");
            const response = await fetch("/api/upload", { method: "POST", credentials: "include", body: form });
            const data = (await response.json()) as { url?: string };
            if (data.url) onUrl(data.url);
          } finally {
            setBusy(false);
            event.target.value = "";
          }
        }}
      />
    </label>
  );
}

export default function CorporateProductEditor() {
  const [config, setConfig] = useState<CorporateProductsConfig>(cloneDefaults);
  const [parent, setParent] = useState<Parent>("tshirt");
  const [child, setChild] = useState<Child>("polo");
  const [notice, setNotice] = useState("");
  const ref = useRef(config);
  ref.current = config;

  const key: CorporateProductKey = parent === "hoodie" ? "hoodie" : child;
  const page = config[key];

  useEffect(() => {
    fetch("/api/corporate-products")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: CorporateProductsConfig | null) => {
        if (!data?.polo || !data?.roundNeck || !data?.hoodie) return;
        setConfig(
          Object.fromEntries(
            PAGE_KEYS.map((item) => [item, { ...DEFAULT_PRODUCT_PAGES[item], ...data[item] }])
          ) as CorporateProductsConfig
        );
      })
      .catch(() => setNotice("Could not load product pages — showing defaults."));
  }, []);

  const patch = useCallback((next: CorporateProductsConfig) => {
    setConfig(next);
    setNotice("Saving…");
  }, []);

  useEffect(() => {
    if (notice !== "Saving…") return;
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/corporate-products", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(ref.current),
        });
        if (!response.ok) throw new Error("save failed");
        setNotice("Saved — the product page updates on its next load.");
      } catch {
        setNotice("Could not save — check the backend and try again.");
      }
    }, 600);
    return () => window.clearTimeout(timer);
  }, [notice, config]);

  const patchPage = useCallback(
    (target: CorporateProductKey, values: Partial<ProductPageConfig>) => {
      patch({ ...ref.current, [target]: { ...ref.current[target], ...values } });
    },
    [patch]
  );

  const patchCurrent = (values: Partial<ProductPageConfig>) => patchPage(key, values);

  const setGalleryImage = (index: number, url: string) => {
    const gallery = [...page.gallery];
    while (gallery.length <= index) gallery.push("");
    gallery[index] = url;
    patchCurrent({ gallery });
  };

  const setColor = (index: number, values: Partial<ProductColorConfig>) => {
    patchCurrent({ colors: page.colors.map((color, i) => (i === index ? { ...color, ...values } : color)) });
  };
  const addColor = () => {
    patchCurrent({
      colors: [
        ...page.colors,
        { name: "New colour", hex: "#2f8a4d", image: "", backImage: "" },
      ],
    });
  };
  const removeColor = (index: number) => {
    patchCurrent({ colors: page.colors.filter((_, i) => i !== index) });
  };

  const setSlab = (index: number, values: Partial<PriceSlabConfig>) => {
    patchCurrent({ slabs: page.slabs.map((slab, i) => (i === index ? { ...slab, ...values } : slab)) });
  };
  const addSlab = () => {
    patchCurrent({ slabs: [...page.slabs, { min: 100, max: 200, label: "100-200 pcs", price: 450 }] });
  };
  const removeSlab = (index: number) => {
    patchCurrent({ slabs: page.slabs.filter((_, i) => i !== index) });
  };

  /** Fabric rows carry their own seven-price table. */
  const fabricPrices = (name: string) =>
    page.fabricPrices[name.toLowerCase()] ?? page.slabs.map((slab) => slab.price);
  const setFabricName = (index: number, name: string) => {
    const fabrics = [...page.fabrics];
    const prices = { ...page.fabricPrices };
    const oldKey = fabrics[index].toLowerCase();
    const values = prices[oldKey] ?? page.slabs.map((slab) => slab.price);
    delete prices[oldKey];
    fabrics[index] = name;
    prices[name.toLowerCase()] = values;
    patchCurrent({ fabrics, fabricPrices: prices });
  };
  const setFabricPrice = (name: string, slabIndex: number, price: number) => {
    const values = [...fabricPrices(name)];
    values[slabIndex] = Math.max(1, price);
    patchCurrent({ fabricPrices: { ...page.fabricPrices, [name.toLowerCase()]: values } });
  };
  const addFabric = () => {
    const name = `New Fabric ${page.fabrics.length + 1}`;
    patchCurrent({
      fabrics: [...page.fabrics, name],
      fabricPrices: { ...page.fabricPrices, [name.toLowerCase()]: page.slabs.map((slab) => slab.price) },
    });
  };
  const removeFabric = (index: number) => {
    const name = page.fabrics[index];
    const prices = { ...page.fabricPrices };
    delete prices[name.toLowerCase()];
    patchCurrent({ fabrics: page.fabrics.filter((_, i) => i !== index), fabricPrices: prices });
  };

  const label = useMemo(() => {
    if (key === "polo") return "Polo T-Shirt";
    if (key === "roundNeck") return "Round Neck T-Shirt";
    return "Hoodie";
  }, [key]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="rounded-2xl bg-orange-100 p-2.5 text-orange-700"><Package className="h-5 w-5" /></span>
          <div>
            <h3 className="text-base font-black text-slate-900">Customize Product</h3>
            <p className="mt-1 max-w-2xl text-[11px] text-slate-500">
              Edit the corporate product pages: T Shirt → Polo / Round Neck, and Hoodie. Titles,
              prices, ratings, gallery images, colours, fabric types, pricing slabs, sizes, detail
              bullets and CTAs are all editable. Changes save automatically.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => patch(cloneDefaults())}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-bold text-slate-500 hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset defaults
        </button>
      </div>

      {/* Level 1: T Shirt / Hoodie */}
      <div className="mt-5 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {([
          ["tshirt", "T Shirt"],
          ["hoodie", "Hoodie"],
        ] as [Parent, string][]).map(([id, text]) => (
          <button
            key={id}
            type="button"
            onClick={() => setParent(id)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              parent === id ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {text}
          </button>
        ))}
      </div>

      {/* Level 2: only under T Shirt */}
      {parent === "tshirt" ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold uppercase text-slate-400">T Shirt →</span>
          {([
            ["polo", "Polo"],
            ["roundNeck", "Round Neck"],
          ] as [Child, string][]).map(([id, text]) => (
            <button
              key={id}
              type="button"
              onClick={() => setChild(id)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-colors ${
                child === id ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {text}
            </button>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-[11px] text-slate-400">Hoodie → {label}</p>
      )}

      <div className="mt-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Product name" value={page.name} onChange={(v) => patchCurrent({ name: v })} />
          <Field label="Category label (breadcrumb)" value={page.eyebrow} onChange={(v) => patchCurrent({ eyebrow: v })} />
          <Field label="Page title (H1)" value={page.title} onChange={(v) => patchCurrent({ title: v })} />
          <Field label="Product kind" value={page.kind} onChange={(v) => patchCurrent({ kind: v })} />
          <Field label="Orders line" value={page.orders} onChange={(v) => patchCurrent({ orders: v })} />
          <Field label="Primary button label" value={page.ctaLabel} onChange={(v) => patchCurrent({ ctaLabel: v })} />
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <Field numeric label="Price (₹)" value={page.basePrice} onChange={(v) => patchCurrent({ basePrice: Number(v) || 1 })} />
          <Field numeric label="MRP (₹)" value={page.mrp} onChange={(v) => patchCurrent({ mrp: Number(v) || 1 })} />
          <Field numeric label="Rating" value={page.rating} onChange={(v) => patchCurrent({ rating: Number(v) || 1 })} />
          <Field numeric label="Reviews" value={page.reviewCount} onChange={(v) => patchCurrent({ reviewCount: Number(v) || 0 })} />
        </div>

        <div>
          <h4 className="text-xs font-black uppercase tracking-wide text-slate-700">Gallery images</h4>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <ImageField
                key={index}
                label={`Image ${index + 1}`}
                value={page.gallery[index] ?? ""}
                onChange={(url) => setGalleryImage(index, url)}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-xs font-black uppercase tracking-wide text-slate-700">Choose colour</h4>
            <button type="button" onClick={addColor} className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[11px] font-bold text-orange-700 hover:bg-orange-100">
              <Plus className="h-3.5 w-3.5" /> Add colour
            </button>
          </div>
          <div className="mt-3 space-y-3">
            {page.colors.map((color, index) => (
              <div key={index} className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:grid-cols-[1fr_100px_1fr_1fr_auto]">
                <input
                  value={color.name}
                  onChange={(event) => setColor(index, { name: event.target.value })}
                  placeholder="Colour name"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-orange-500"
                />
                <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[10px] font-bold text-slate-500">
                  <input
                    type="color"
                    value={/^#[0-9a-fA-F]{6}$/.test(color.hex) ? color.hex : "#000000"}
                    onChange={(event) => setColor(index, { hex: event.target.value })}
                    className="h-7 w-8 cursor-pointer border-0 bg-transparent p-0"
                  />
                  <span className="font-mono uppercase">{color.hex}</span>
                </label>
                <div>
                  <input
                    value={color.image}
                    onChange={(event) => setColor(index, { image: event.target.value })}
                    placeholder="Front image URL"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-orange-500"
                  />
                  <UploadButton onUrl={(url) => setColor(index, { image: url })} />
                </div>
                <div>
                  <input
                    value={color.backImage}
                    onChange={(event) => setColor(index, { backImage: event.target.value })}
                    placeholder="Back image URL"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-orange-500"
                  />
                  <UploadButton onUrl={(url) => setColor(index, { backImage: url })} />
                </div>
                <button type="button" onClick={() => removeColor(index)} aria-label="Remove colour" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-600">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-slate-400">Front/back images can be uploaded in Gallery above or pasted as /uploads/… or https:// URLs.</p>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-xs font-black uppercase tracking-wide text-slate-700">Pricing slabs</h4>
            <button type="button" onClick={addSlab} className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[11px] font-bold text-orange-700 hover:bg-orange-100">
              <Plus className="h-3.5 w-3.5" /> Add slab
            </button>
          </div>
          <div className="mt-3 space-y-3">
            {page.slabs.map((slab, index) => (
              <div key={index} className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:grid-cols-[70px_70px_1fr_100px_auto]">
                <input type="number" value={slab.min} onChange={(event) => setSlab(index, { min: Number(event.target.value) || 1 })} aria-label="Min pieces" className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs outline-none focus:border-orange-500" />
                <input type="number" value={slab.max} onChange={(event) => setSlab(index, { max: Number(event.target.value) || 1 })} aria-label="Max pieces" className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs outline-none focus:border-orange-500" />
                <input value={slab.label} onChange={(event) => setSlab(index, { label: event.target.value })} placeholder="Label" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-orange-500" />
                <input type="number" value={slab.price} onChange={(event) => setSlab(index, { price: Number(event.target.value) || 1 })} aria-label="Price per piece" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-orange-500" />
                <button type="button" onClick={() => removeSlab(index)} aria-label="Remove slab" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-600">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-slate-400">Min pieces · Max pieces · Label · Price per piece. More pieces in the cart move every line to a cheaper slab.</p>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-xs font-black uppercase tracking-wide text-slate-700">Fabrics &amp; fabric-wise prices</h4>
            <button type="button" onClick={addFabric} className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[11px] font-bold text-orange-700 hover:bg-orange-100">
              <Plus className="h-3.5 w-3.5" /> Add fabric
            </button>
          </div>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[720px] text-left text-[10px]">
              <thead className="bg-slate-100 text-slate-500">
                <tr>
                  <th className="px-3 py-2">Fabric</th>
                  {page.slabs.map((slab) => <th key={slab.label} className="px-2 py-2 text-center">{slab.label}</th>)}
                  <th />
                </tr>
              </thead>
              <tbody>
                {page.fabrics.map((fabric, index) => (
                  <tr key={index} className="border-t border-slate-100">
                    <td className="px-3 py-2">
                      <input
                        value={fabric}
                        onChange={(event) => setFabricName(index, event.target.value)}
                        className="w-36 rounded-lg border border-slate-200 px-2 py-1.5 text-xs outline-none focus:border-orange-500"
                      />
                    </td>
                    {page.slabs.map((slab, slabIndex) => (
                      <td key={slab.label} className="px-1 py-2 text-center">
                        <input
                          type="number"
                          value={fabricPrices(fabric)[slabIndex] ?? slab.price}
                          onChange={(event) => setFabricPrice(fabric, slabIndex, Number(event.target.value) || 1)}
                          className="w-16 rounded-lg border border-slate-200 px-1 py-1.5 text-center text-xs outline-none focus:border-orange-500"
                        />
                      </td>
                    ))}
                    <td className="px-2 py-2 text-right">
                      <button type="button" onClick={() => removeFabric(index)} aria-label="Remove fabric" className="rounded-lg p-1.5 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[10px] text-slate-400">One price per quantity column. Changing a fabric name keeps its prices.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <LinesField label="Sizes" items={page.sizes} onChange={(sizes) => patchCurrent({ sizes })} placeholder="S" />
          <LinesField label="Product detail bullets" items={page.details} onChange={(details) => patchCurrent({ details })} />
          <Field label="Assurance message" value={page.assurance} onChange={(v) => patchCurrent({ assurance: v })} />
        </div>

        {notice ? <p className="text-[11px] text-slate-500">{notice}</p> : null}
      </div>
    </section>
  );
}
