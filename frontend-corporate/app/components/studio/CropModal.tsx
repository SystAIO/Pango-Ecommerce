"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X, ZoomIn } from "lucide-react";

type Rect = { x: number; y: number; w: number; h: number };
type Corner = "tl" | "tr" | "bl" | "br";

export default function CropModal({
  image,
  onCancel,
  onUse,
}: {
  image: string;
  onCancel: () => void;
  onUse: (dataUrl: string) => void;
}) {
  const [crop, setCrop] = useState<Rect>({ x: 10, y: 12, w: 80, h: 76 });
  const [zoom, setZoom] = useState(1);
  const [mode, setMode] = useState<"logo" | "full">("logo");
  const boxRef = useRef<HTMLDivElement>(null);
  const active = useRef<Corner | null>(null);
  const start = useRef({ px: 0, py: 0, rect: { ...crop } });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (!active.current || !boxRef.current) return;
      const bounds = boxRef.current.getBoundingClientRect();
      const dx = ((event.clientX - start.current.px) / bounds.width) * 100;
      const dy = ((event.clientY - start.current.py) / bounds.height) * 100;
      const r = start.current.rect;
      let { x, y, w, h } = r;
      if (active.current === "tl") { x = r.x + dx; y = r.y + dy; w = r.w - dx; h = r.h - dy; }
      if (active.current === "tr") { y = r.y + dy; w = r.w + dx; h = r.h - dy; }
      if (active.current === "bl") { x = r.x + dx; w = r.w - dx; h = r.h + dy; }
      if (active.current === "br") { w = r.w + dx; h = r.h + dy; }
      setCrop({
        x: Math.min(Math.max(x, 0), 98),
        y: Math.min(Math.max(y, 0), 98),
        w: Math.min(Math.max(w, 4), 100 - Math.max(x, 0)),
        h: Math.min(Math.max(h, 4), 100 - Math.max(y, 0)),
      });
    };
    const up = () => { active.current = null; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  }, []);

  const startDrag = (corner: Corner, event: React.PointerEvent) => {
    event.preventDefault();
    event.stopPropagation();
    active.current = corner;
    start.current = { px: event.clientX, py: event.clientY, rect: { ...crop } };
  };

  const chooseMode = (next: "logo" | "full") => {
    setMode(next);
    setCrop(next === "full" ? { x: 0, y: 0, w: 100, h: 100 } : { x: 10, y: 12, w: 80, h: 76 });
  };

  const finish = (full: boolean) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 600;
      canvas.height = 600;
      const ctx = canvas.getContext("2d");
      if (!ctx) { onUse(image); return; }
      ctx.clearRect(0, 0, 600, 600);
      const rect = full ? { x: 0, y: 0, w: 100, h: 100 } : crop;
      ctx.drawImage(img, (rect.x / 100) * img.width, (rect.y / 100) * img.height, (rect.w / 100) * img.width, (rect.h / 100) * img.height, 0, 0, 600, 600);
      onUse(canvas.toDataURL("image/png"));
    };
    img.src = image;
  };

  const corners: { key: Corner; style: React.CSSProperties }[] = [
    { key: "tl", style: { left: -9, top: -9 } },
    { key: "tr", style: { right: -9, top: -9 } },
    { key: "bl", style: { left: -9, bottom: -9 } },
    { key: "br", style: { right: -9, bottom: -9 } },
  ];

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-start justify-between px-7 pt-7">
          <div>
            <h2 className="text-2xl font-extrabold text-[#14213d]">Crop your logo</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
              <Check className="h-4 w-4" /> We found your logo — drag the corners to adjust
            </p>
          </div>
          <button type="button" onClick={onCancel} aria-label="Close" className="rounded-full bg-slate-100 p-2.5 text-slate-600 hover:bg-slate-200"><X className="h-5 w-5" /></button>
        </div>

        <div className="px-7 pt-6">
          <div ref={boxRef} className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="Your uploaded logo" className="h-full w-full object-cover transition-transform" style={{ transform: `scale(${zoom})` }} />
            <div className="absolute inset-0 bg-slate-900/25" />
            <div
              className="absolute border-[3px] border-[#ff5a2a]"
              style={{ left: `${crop.x}%`, top: `${crop.y}%`, width: `${crop.w}%`, height: `${crop.h}%` }}
            >
              <span className="absolute left-1/3 top-0 h-full w-px bg-white/45" />
              <span className="absolute left-2/3 top-0 h-full w-px bg-white/45" />
              <span className="absolute left-0 top-1/3 h-px w-full bg-white/45" />
              <span className="absolute left-0 top-2/3 h-px w-full bg-white/45" />
              {corners.map((corner) => (
                <button
                  key={corner.key}
                  type="button"
                  aria-label={`Drag ${corner.key} corner`}
                  onPointerDown={(event) => startDrag(corner.key, event)}
                  className="absolute z-10 h-6 w-6 cursor-grab rounded-full border-[3px] border-[#ff5a2a] bg-white shadow-md active:cursor-grabbing"
                  style={corner.style}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setZoom((value) => (value >= 1.5 ? 1 : value + 0.25))}
              className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-lg"
            >
              <ZoomIn className="h-4 w-4" /> {zoom > 1 ? "Reset zoom" : "Zoom in"}
            </button>
          </div>

          <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Suggestions</p>
          <div className="mt-3 flex gap-3">
            <button type="button" onClick={() => chooseMode("logo")} className={`flex items-center gap-2 rounded-xl border-2 px-3 py-2 text-left ${mode === "logo" ? "border-[#ff5a2a] bg-orange-50" : "border-slate-200"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" className="h-9 w-9 rounded object-cover" />
              <span><span className="block text-xs font-bold text-[#14213d]">Logo</span><span className="block text-[10px] font-bold text-[#ff5a2a]">Recommended</span></span>
            </button>
            <button type="button" onClick={() => chooseMode("full")} className={`flex items-center gap-2 rounded-xl border-2 px-3 py-2 text-left ${mode === "full" ? "border-[#ff5a2a] bg-orange-50" : "border-slate-200"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" className="h-9 w-9 rounded object-cover" />
              <span className="text-xs font-bold text-[#14213d]">Full image</span>
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 pb-7">
            <button type="button" onClick={() => finish(true)} className="rounded-xl border-2 border-slate-200 px-4 py-3.5 text-sm font-bold text-[#14213d] hover:border-slate-400">Use full image</button>
            <button type="button" onClick={() => finish(false)} className="rounded-xl bg-[#ff5a2a] px-4 py-3.5 text-sm font-bold text-white hover:bg-[#e3461c]">Crop &amp; use</button>
          </div>
        </div>
      </div>
    </div>
  );
}
