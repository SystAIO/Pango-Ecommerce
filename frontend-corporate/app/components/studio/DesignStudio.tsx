"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft, Check, ChevronDown, Circle, CloudUpload, ImagePlus, Minus, Plus,
  RotateCw, Square, Trash2, Type, Undo2, Redo2, X,
} from "lucide-react";
import type { CorporateProduct } from "@/lib/products";
import CropModal from "./CropModal";
import { emptyDesign, uid, type DesignState, type Layer, type ShapeKind, type Side } from "./types";

const ACCENT = "#ff5a2a";

/**
 * Layer anchors (centre of the logo, in % of the canvas). The front chest
 * anchors sit below the collar and clear of the button placket; the full-front
 * and back anchors sit inside the large print rectangles defined below.
 */
const FRONT_POSITIONS: Record<DesignState["frontPosition"], { x: number; y: number; width: number }> = {
  left: { x: 40, y: 33, width: 10 },
  right: { x: 58, y: 33, width: 10 },
  center: { x: 50, y: 33, width: 12 },
  full: { x: 50, y: 52, width: 18 },
};

const BACK_POSITIONS: Record<"big" | "small", { x: number; y: number; width: number }> = {
  big: { x: 50, y: 42, width: 20 },
  small: { x: 50, y: 30, width: 10 },
};

/** Predefined print zones, in {left, top, width, height} percentages of the
 *  garment canvas. These stay fixed — the user places the logo inside them. */
type Rect = { left: number; top: number; width: number; height: number };
const PRINT_RECTS = {
  front: {
    main: { left: 33, top: 27, width: 33, height: 51 },
    pocket: { left: 45, top: 27, width: 10, height: 13 },
  },
  back: {
    main: { left: 32, top: 11, width: 37, height: 78 },
  },
} satisfies Record<"front" | "back", Record<string, Rect>>;

const TEXT_PRESETS = [
  { label: "Add a heading", content: "YOUR HEADING", size: 26, color: "#14213d" },
  { label: "Add text", content: "Your text here", size: 18, color: "#14213d" },
  { label: "Add small text", content: "Small text", size: 13, color: "#5b6478" },
  { label: "TMT • CEMENT • MATERIAL", content: "TMT • CEMENT • MATERIAL", size: 16, color: "#14213d" },
  { label: "+91 98765 43210", content: "+91 98765 43210", size: 16, color: "#5b6478" },
  { label: "www.yourbrand.com", content: "www.yourbrand.com", size: 16, color: "#14213d" },
];

const SHAPES: { kind: ShapeKind; label: string }[] = [
  { kind: "rect", label: "Rectangle" }, { kind: "rounded", label: "Rounded" },
  { kind: "circle", label: "Circle" }, { kind: "ring", label: "Ring" },
  { kind: "triangle", label: "Triangle" }, { kind: "line", label: "Line" },
];

function logoLayer(dataUrl: string, position: { x: number; y: number; width: number }): Layer {
  return { id: uid(), kind: "logo", ...position, rotation: 0, content: dataUrl };
}

function slider(label: string, value: number, onChange: (value: number) => void, max = 100) {
  return (
    <label key={label} className="block">
      <span className="flex items-center justify-between text-xs font-bold text-[#14213d]">
        {label} <span className="rounded-md border border-slate-200 px-2 py-0.5">{value}</span>
      </span>
      <input type="range" min={0} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full accent-[#ff5a2a]" />
    </label>
  );
}

export default function DesignStudio({ product, open, initialImage, onClose, onDone }: {
  product: CorporateProduct;
  open: boolean;
  /** When set, skip the upload step and go straight to cropping. */
  initialImage?: string;
  onClose: () => void;
  onDone: (design: DesignState, preview: string) => void;
}) {
  const [step, setStep] = useState<"intro" | "crop" | "editor">("intro");
  const [pendingImage, setPendingImage] = useState("");
  const [brandName, setBrandName] = useState("");
  const [design, setDesign] = useState<DesignState | null>(null);
  const [side, setSide] = useState<Side>("front");
  const [tab, setTab] = useState<"product" | "text">("product");
  const [zoom, setZoom] = useState(100);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [history, setHistory] = useState<DesignState[]>([]);
  const [future, setFuture] = useState<DesignState[]>([]);

  const canvasRef = useRef<HTMLDivElement>(null);
  const extraImageInput = useRef<HTMLInputElement>(null);
  const drag = useRef<{ id: string; mode: "move" | "resize" | "rotate"; px: number; py: number; layer: Layer } | null>(null);

  useEffect(() => {
    if (!open) {
      setStep("intro"); setPendingImage(""); setBrandName(""); setDesign(null);
      setSide("front"); setTab("product"); setActiveId(null); setHistory([]); setFuture([]);
      return;
    }
    if (initialImage) { setPendingImage(initialImage); setBrandName(""); setStep("crop"); }
  }, [open, initialImage]);

  const color = useMemo(() => design ? product.colors.find((c) => c.slug === design.colorSlug) ?? product.colors[0] : product.colors[0], [design, product.colors]);
  const layers = design ? (side === "front" ? design.frontLayers : design.backLayers) : [];

  const commit = (next: DesignState) => {
    setDesign((current) => { if (current) setHistory((h) => [...h, current]); return next; });
    setFuture([]);
  };

  const patch = (changes: Partial<DesignState>) => { if (design) commit({ ...design, ...changes }); };
  const setLayers = (next: Layer[]) => {
    if (!design) return;
    patch(side === "front" ? { frontLayers: next } : { backLayers: next });
  };

  useEffect(() => {
    const move = (event: PointerEvent) => {
      const d = drag.current;
      if (!d || !canvasRef.current || !design) return;
      const bounds = canvasRef.current.getBoundingClientRect();
      const dx = ((event.clientX - d.px) / bounds.width) * 100;
      const dy = ((event.clientY - d.py) / bounds.height) * 100;
      let updated: Layer = { ...d.layer };
      if (d.mode === "move") { updated.x = Math.min(Math.max(d.layer.x + dx, 2), 98); updated.y = Math.min(Math.max(d.layer.y + dy, 2), 98); }
      if (d.mode === "resize") { updated.width = Math.min(Math.max(d.layer.width + dx, 4), 90); }
      if (d.mode === "rotate") {
        const cx = bounds.left + (d.layer.x / 100) * bounds.width;
        const cy = bounds.top + (d.layer.y / 100) * bounds.height;
        updated.rotation = Math.round((Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI) + 90;
      }
      const list = (side === "front" ? design.frontLayers : design.backLayers).map((layer) => layer.id === d.id ? updated : layer);
      setDesign({ ...design, ...(side === "front" ? { frontLayers: list } : { backLayers: list }) });
    };
    const up = () => { drag.current = null; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, [design, side]);

  if (!open) return null;

  const beginDrag = (event: React.PointerEvent, layer: Layer, mode: "move" | "resize" | "rotate") => {
    event.preventDefault(); event.stopPropagation();
    setActiveId(layer.id);
    drag.current = { id: layer.id, mode, px: event.clientX, py: event.clientY, layer: { ...layer } };
  };

  const addLayer = (layer: Layer) => { setLayers([...layers, layer]); setActiveId(layer.id); };

  const readFile = (file: File | undefined, callback: (data: string) => void) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => callback(String(reader.result));
    reader.readAsDataURL(file);
  };

  const startEditor = (cropped: string) => {
    const base = emptyDesign(cropped, brandName, product.colors[0].slug);
    base.frontLayers = [logoLayer(cropped, FRONT_POSITIONS.left)];
    base.backLayers = [logoLayer(cropped, BACK_POSITIONS.big)];
    setDesign(base); setStep("editor"); setSide("front"); setHistory([]); setFuture([]);
  };

  const undo = () => {
    if (!history.length || !design) return;
    setFuture((f) => [design, ...f]);
    setDesign(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
  };
  const redo = () => {
    if (!future.length || !design) return;
    setHistory((h) => [...h, design]);
    setDesign(future[0]);
    setFuture((f) => f.slice(1));
  };

  const finish = async () => {
    if (!design) return;
    const base = product.colors.find((c) => c.slug === design.colorSlug) ?? product.colors[0];
    const canvas = document.createElement("canvas");
    canvas.width = 900; canvas.height = 900;
    const ctx = canvas.getContext("2d");
    if (!ctx) { onDone(design, base.image); return; }
    const load = (src: string) => new Promise<HTMLImageElement>((resolve) => { const img = new window.Image(); img.onload = () => resolve(img); img.src = src; });
    const bg = await load(base.image);
    ctx.drawImage(bg, 0, 0, 900, 900);
    for (const layer of design.frontLayers) {
      ctx.save();
      ctx.translate((layer.x / 100) * 900, (layer.y / 100) * 900);
      ctx.rotate((layer.rotation * Math.PI) / 180);
      const w = (layer.width / 100) * 900;
      if (layer.kind === "logo") {
        const img = await load(layer.content);
        ctx.drawImage(img, -w / 2, -(w * img.height / img.width) / 2, w, (w * img.height / img.width));
      } else if (layer.kind === "text") {
        ctx.fillStyle = layer.color ?? "#14213d";
        ctx.font = `700 ${layer.fontSize ?? 18}px sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(layer.content, 0, 0);
      }
      ctx.restore();
    }
    const preview = canvas.toDataURL("image/png");
    try { localStorage.setItem(`pango-design-${product.slug}`, JSON.stringify(design)); } catch { /* storage optional */ }
    onDone(design, preview);
  };

  /* ── Step 1: upload ── */
  if (step === "intro") return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-[#14213d]">Design your {product.name.toLowerCase()}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">Upload your logo — we place it on the product for you. You can change colour, size and text next.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-xl bg-slate-100 p-2.5 text-slate-600 hover:bg-slate-200"><X className="h-5 w-5" /></button>
        </div>

        <label className="mt-6 flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 hover:border-[#ff5a2a]">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#14213d]"><CloudUpload className="h-6 w-6" /></span>
          <span>
            <span className="block font-bold text-[#14213d]">{pendingImage ? "Logo ready ✓" : "Upload your logo"}</span>
            <span className="block text-xs text-slate-500">PNG, JPG, PDF, SVG or WEBP</span>
          </span>
          <input type="file" accept="image/*,.pdf,.svg" hidden onChange={(event) => readFile(event.target.files?.[0], setPendingImage)} />
        </label>

        {pendingImage ? (
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pendingImage} alt="Uploaded logo" className="h-12 w-12 rounded-lg object-contain" />
            <span className="text-xs font-semibold text-slate-600">Logo uploaded</span>
            <button type="button" onClick={() => setPendingImage("")} className="ml-auto text-slate-400 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
          </div>
        ) : null}

        <input value={brandName} onChange={(event) => setBrandName(event.target.value)} placeholder="Company / Brand Name (optional)" className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-[#ff5a2a]" />

        <button type="button" disabled={!pendingImage} onClick={() => setStep("crop")} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff5a2a] py-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
          <span className="text-base">✦</span> Create my design
        </button>
      </div>
    </div>
  );

  /* ── Step 2: crop ── */
  if (step === "crop") return (
    <CropModal image={pendingImage} onCancel={() => setStep("intro")} onUse={startEditor} />
  );

  /* ── Step 3: editor ── */
  if (!design) return null;
  // The zones are fixed guides: both front rectangles and the back rectangle
  // stay visible so the user always knows where a logo can be placed.
  const printAreas: { rect: Rect; label: string }[] = side === "front"
    ? [
        { rect: PRINT_RECTS.front.main, label: "Print area" },
        { rect: PRINT_RECTS.front.pocket, label: "Pocket area" },
      ]
    : [{ rect: PRINT_RECTS.back.main, label: "Print area" }];

  return (
    <div className="fixed inset-0 z-[110] flex flex-col bg-white">
      <header className="flex items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <button type="button" onClick={onClose} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-[#14213d] hover:bg-slate-50"><ArrowLeft className="h-4 w-4" /> Back to product</button>
          <div><p className="text-[10px] font-extrabold uppercase tracking-widest text-[#ff5a2a]">Customize</p><p className="text-sm font-extrabold text-[#14213d]">{product.name}</p></div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden rounded-xl border-2 border-[#ff5a2a] px-3 py-2 text-right text-xs font-bold text-[#14213d] sm:block"><span className="block text-[10px] font-semibold text-slate-500">2 pcs · ₹{product.basePrice} each</span>₹{product.basePrice * 2}</span>
          <button type="button" onClick={undo} aria-label="Undo" className="rounded-lg border border-slate-200 p-2.5 hover:bg-slate-50"><Undo2 className="h-4 w-4" /></button>
          <button type="button" onClick={redo} aria-label="Redo" className="rounded-lg border border-slate-200 p-2.5 hover:bg-slate-50"><Redo2 className="h-4 w-4" /></button>
          <button type="button" onClick={finish} className="flex items-center gap-2 rounded-xl bg-[#ff5a2a] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#e3461c]"><Check className="h-4 w-4" /> Done</button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className="flex w-[92px] shrink-0 flex-col border-r border-slate-200 bg-white sm:w-[210px]">
          <div className="flex border-b border-slate-200 sm:block sm:border-b-0">
            {(["product", "text"] as const).map((value) => (
              <button key={value} type="button" onClick={() => setTab(value)} className={`flex flex-1 flex-col items-center gap-1 border-b-2 px-2 py-4 text-[11px] font-bold sm:flex-row sm:justify-start sm:gap-3 sm:px-5 ${tab === value ? "border-[#ff5a2a] bg-orange-50 text-[#ff5a2a]" : "border-transparent text-slate-500"}`}>
                {value === "product" ? <Square className="h-4 w-4" /> : <Type className="h-4 w-4" />}
                <span>{value === "product" ? "Product" : "Text & add"}</span>
              </button>
            ))}
          </div>

          <div className="hidden flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:block">
            {tab === "product" ? (
              <>
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-xs font-extrabold text-[#14213d]">Logo on the {side} side</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500">Want a different logo on the back? Tap Back above and upload it there.</p>
                </div>

                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">{product.kind.split(" ")[1] ?? "T-shirt"} colour</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.colors.map((option) => (
                      <button key={option.slug} type="button" aria-label={option.name} onClick={() => patch({ colorSlug: option.slug })} className={`h-7 w-7 rounded-full border-2 ${design.colorSlug === option.slug ? "border-[#ff5a2a] ring-2 ring-orange-100" : "border-slate-200"}`} style={{ background: option.hex }} />
                    ))}
                  </div>
                </div>

                <details open className="border-t border-slate-200 pt-4">
                  <summary className="flex cursor-pointer items-center justify-between text-xs font-extrabold text-[#14213d]">Quick design <ChevronDown className="h-4 w-4" /></summary>
                  <div className="mt-4 space-y-5">
                    <div>
                      <p className="text-[11px] font-bold text-slate-500">Front position</p>
                      <div className="mt-2 grid grid-cols-3 gap-1.5">
                        {(["left", "right", "center"] as const).map((position) => (
                          <button key={position} type="button" onClick={() => {
                            const pos = FRONT_POSITIONS[position];
                            patch({ frontPosition: position, frontLayers: design.frontLayers.map((layer, index) => index === 0 ? { ...layer, ...pos } : layer) });
                          }} className={`rounded-lg border px-1 py-2 text-[10px] font-bold ${design.frontPosition === position ? "border-[#ff5a2a] bg-orange-50 text-[#ff5a2a]" : "border-slate-200 text-slate-600"}`}>
                            {position === "left" ? "Left chest" : position === "right" ? "Right chest" : "Centre chest"}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-500">Back print</p>
                      <div className="mt-2 grid grid-cols-3 gap-1.5">
                        {(["big", "small", "none"] as const).map((value) => (
                          <button key={value} type="button" onClick={() => patch({ backPrint: value })} className={`rounded-lg border px-1 py-2 text-[10px] font-bold ${design.backPrint === value ? "border-[#ff5a2a] bg-orange-50 text-[#ff5a2a]" : "border-slate-200 text-slate-600"}`}>
                            {value === "big" ? "Big logo" : value === "small" ? "Small logo" : "No back print"}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-500">Print colour</p>
                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        {(["full", "white", "black", "auto"] as const).map((value) => (
                          <button key={value} type="button" onClick={() => patch({ printColor: value })} className={`rounded-lg border px-1 py-2 text-[10px] font-bold ${design.printColor === value ? "border-[#ff5a2a] bg-orange-50 text-[#ff5a2a]" : "border-slate-200 text-slate-600"}`}>
                            {value === "full" ? "Full Colour" : value === "auto" ? "Auto" : value === "white" ? "White" : "Black"}
                          </button>
                        ))}
                      </div>
                    </div>
                    <label className="flex items-center gap-2.5 text-[11px] font-bold text-[#14213d]">
                      <input type="checkbox" checked={design.addCompanyName} onChange={(event) => patch({ addCompanyName: event.target.checked })} className="h-4 w-4 accent-[#ff5a2a]" />
                      Add company name below logo
                    </label>
                    {slider("Logo size", design.logoSize, (value) => patch({ logoSize: value }), 200)}
                    <div className="border-t border-slate-200 pt-4">
                      <label className="flex items-center justify-between text-[11px] font-bold text-[#14213d]">Logo background <ChevronDown className="h-4 w-4" /></label>
                      <label className="mt-3 flex items-center gap-2.5 text-[11px] font-bold text-[#14213d]">
                        <input type="checkbox" checked={design.removeBackground} onChange={(event) => patch({ removeBackground: event.target.checked })} className="h-4 w-4 accent-[#ff5a2a]" />
                        Remove logo background
                      </label>
                      {slider("Background removal strength", design.bgStrength, (value) => patch({ bgStrength: value }))}
                    </div>
                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-[11px] font-extrabold text-[#14213d]">Trim edges</p>
                      {(["top", "bottom", "left", "right"] as const).map((edge) => (
                        <div key={edge} className="mt-3" onClick={() => undefined}>
                          {slider(`Trim ${edge}`, design.trims[edge], (value) => patch({ trims: { ...design.trims, [edge]: value } }))}
                        </div>
                      ))}
                      <button type="button" onClick={() => patch({ trims: { top: 0, bottom: 0, left: 0, right: 0 } })} className="mt-3 w-full rounded-lg border border-slate-200 py-2 text-[11px] font-bold text-slate-600">Show the whole logo again</button>
                    </div>
                  </div>
                </details>
              </>
            ) : (
              <>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Text</p>
                <div className="mt-3 space-y-2">
                  {TEXT_PRESETS.map((preset) => (
                    <button key={preset.label} type="button" onClick={() => addLayer({ id: uid(), kind: "text", x: 50, y: 30 + layers.length * 4, width: 40, rotation: 0, content: preset.content, color: preset.color, fontSize: preset.size })} className={`w-full rounded-xl border px-3 py-2.5 text-left text-xs font-bold ${preset.label === "www.yourbrand.com" ? "border-[#ff5a2a] text-[#14213d]" : "border-slate-200 text-[#14213d]"}`}>
                      {preset.label}<span className="block text-[10px] font-normal text-slate-400">{preset.label.includes("TMT") ? "Words with dots" : preset.label.includes("+91") ? "Phone number" : preset.label.includes("www") ? "Website" : ""}</span>
                    </button>
                  ))}
                </div>
                <div className="border-t border-slate-200 pt-5">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Add</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button type="button" onClick={() => addLayer(logoLayer(design.logoDataUrl, { x: 50, y: 40, width: 18 }))} className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 py-3 text-[10px] font-bold text-[#14213d]"><ImagePlus className="h-5 w-5" /> Logo</button>
                    <button type="button" onClick={() => addLayer({ id: uid(), kind: "text", x: 50, y: 45, width: 40, rotation: 0, content: design.brandName || "Your Company", color: "#14213d", fontSize: 18 })} className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 py-3 text-[10px] font-bold text-[#14213d]"><Type className="h-5 w-5" /> Company name</button>
                    <button type="button" onClick={() => addLayer({ id: uid(), kind: "text", x: 50, y: 50, width: 44, rotation: -6, content: "CURVED TEXT", color: "#14213d", fontSize: 20 })} className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 py-3 text-[10px] font-bold text-[#14213d]"><RotateCw className="h-5 w-5" /> Curved text</button>
                    <button type="button" onClick={() => extraImageInput.current?.click()} className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 py-3 text-[10px] font-bold text-[#14213d]"><CloudUpload className="h-5 w-5" /> Upload image</button>
                    <input ref={extraImageInput} type="file" accept="image/*" hidden onChange={(event) => readFile(event.target.files?.[0], (data) => addLayer(logoLayer(data, { x: 50, y: 42, width: 20 })))} />
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-5">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Shapes</p>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {SHAPES.map((shape) => (
                      <button key={shape.kind} type="button" aria-label={shape.label} onClick={() => addLayer({ id: uid(), kind: "shape", x: 50, y: 50, width: 16, rotation: 0, content: shape.kind, shape: shape.kind, color: "#14213d" })} className="flex h-12 items-center justify-center rounded-xl border border-slate-200">
                        {shape.kind === "circle" || shape.kind === "ring" ? <Circle className={`h-5 w-5 ${shape.kind === "ring" ? "" : "fill-[#14213d]"}`} /> : shape.kind === "line" ? <span className="h-0.5 w-6 bg-[#14213d]" /> : <Square className={`h-5 w-5 ${shape.kind === "rounded" ? "rounded-lg" : ""} ${shape.kind === "triangle" ? "rotate-45" : ""} bg-[#14213d]/10`} />}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </aside>

        {/* Canvas */}
        <main className="flex min-w-0 flex-1 flex-col bg-[#f4f6fa]">
          <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
            <div className="flex items-center gap-2">
              <button type="button" onClick={undo} className="rounded-lg border border-slate-200 p-2"><Undo2 className="h-4 w-4" /></button>
              <button type="button" onClick={redo} className="rounded-lg border border-slate-200 p-2"><Redo2 className="h-4 w-4" /></button>
            </div>
            <div className="flex rounded-full bg-slate-100 p-1">
              {(["front", "back"] as const).map((value) => (
                <button key={value} type="button" onClick={() => { setSide(value); setActiveId(null); }} className={`rounded-full px-5 py-2 text-xs font-bold capitalize ${side === value ? "bg-[#14213d] text-white" : "text-slate-500"}`}>{value}<span className="ml-1.5 text-[9px] text-[#ff5a2a]">●</span></button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setZoom((value) => Math.max(60, value - 10))} className="rounded-lg border border-slate-200 p-2"><Minus className="h-4 w-4" /></button>
              <span className="w-12 text-center text-xs font-bold text-[#14213d]">{zoom}%</span>
              <button type="button" onClick={() => setZoom((value) => Math.min(140, value + 10))} className="rounded-lg border border-slate-200 p-2"><Plus className="h-4 w-4" /></button>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center overflow-auto p-4">
            <div ref={canvasRef} className="relative aspect-square w-full max-w-[600px] shrink-0 bg-white shadow-lg" style={{ transform: `scale(${zoom / 100})` }} onPointerDown={() => setActiveId(null)}>
              {/* Keep the inset small so print zones stay aligned to the
                  garment while the collar remains inside the canvas. */}
              <div className="absolute inset-3">
                <Image src={side === "front" ? color.image : color.backImage} alt={`${product.name} in ${color.name}, ${side} view`} fill sizes="600px" className="object-contain" />
              </div>
              {printAreas.map(({ rect, label }) => (
                <div key={label} className="pointer-events-none absolute border-2 border-dashed border-slate-400/80" style={{ left: `${rect.left}%`, top: `${rect.top}%`, width: `${rect.width}%`, height: `${rect.height}%` }}>
                  {[[0, 0], [100, 0], [0, 100], [100, 100]].map(([left, top]) => (
                    <span key={`${left}-${top}`} className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-400 bg-white shadow-sm" style={{ left: `${left}%`, top: `${top}%` }} />
                  ))}
                  {/* Label sits inside the zone so it never covers the collar. */}
                  <span className="absolute left-1.5 top-1 bg-white/80 px-1 text-[9px] font-bold text-slate-500">{label}</span>
                </div>
              ))}
              {layers.map((layer) => (
                <div
                  key={layer.id}
                  onPointerDown={(event) => beginDrag(event, layer, "move")}
                  className={`absolute cursor-move select-none ${activeId === layer.id ? "outline outline-2 outline-[#ff5a2a]" : ""}`}
                  style={{ left: `${layer.x}%`, top: `${layer.y}%`, width: `${layer.width}%`, transform: `translate(-50%, -50%) rotate(${layer.rotation}deg)` }}
                >
                  {layer.kind === "logo" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={layer.content} alt="Design logo" className="w-full" style={{ filter: design.printColor === "white" ? "brightness(0) invert(1)" : design.printColor === "black" ? "brightness(0)" : design.removeBackground ? `contrast(${1 + design.bgStrength / 100})` : undefined, clipPath: `inset(${design.trims.top}% ${design.trims.right}% ${design.trims.bottom}% ${design.trims.left}%)` }} />
                  ) : layer.kind === "text" ? (
                    <div className="w-full break-words text-center font-extrabold" style={{ color: layer.color, fontSize: `${layer.fontSize ?? 18}px` }}>{layer.content}</div>
                  ) : (
                    <div className="h-8 w-full" style={{ background: layer.color, borderRadius: layer.shape === "circle" || layer.shape === "ring" ? "50%" : layer.shape === "rounded" ? "12px" : 0, clipPath: layer.shape === "triangle" ? "polygon(50% 0,100% 100%,0 100%)" : layer.shape === "ring" ? "polygon(0 0,100% 0,100% 35%,35% 35%,35% 100%,0 100%)" : undefined }} />
                  )}
                  {activeId === layer.id ? (
                    <>
                      <button type="button" aria-label="Resize" onPointerDown={(event) => beginDrag(event, layer, "resize")} className="absolute -bottom-2 -right-2 h-4 w-4 rounded-full border-2 border-[#ff5a2a] bg-white" />
                      <button type="button" aria-label="Rotate" onPointerDown={(event) => beginDrag(event, layer, "rotate")} className="absolute -top-7 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full bg-[#ff5a2a] text-white"><RotateCw className="h-3 w-3" /></button>
                      <button type="button" aria-label="Delete layer" onClick={() => setLayers(layers.filter((item) => item.id !== layer.id))} className="absolute -left-2 -top-2 rounded-full bg-white p-1 text-red-500 shadow"><Trash2 className="h-3 w-3" /></button>
                    </>
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          <aside className="hidden border-t border-slate-200 bg-white px-5 py-3 text-xs text-slate-500 lg:block">
            Click any layer on the product to edit it. Drag to move · corners to resize · top handle to rotate. Double-tip: add text from the <strong>Text &amp; add</strong> tab.
          </aside>
        </main>
      </div>
    </div>
  );
}
