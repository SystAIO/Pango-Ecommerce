"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, Check, PenLine, ReceiptText, ShieldCheck, Star, Truck,
} from "lucide-react";
import type { CorporateProduct, FabricOption, PriceSlab } from "@/lib/products";
import { useCart } from "../cart/CartContext";
import DesignOrderPanel from "./DesignOrderPanel";
import QuantityPanel from "./QuantityPanel";
import DesignStudio from "../studio/DesignStudio";
import type { DesignState } from "../studio/types";
import SeeItInAction from "./SeeItInAction";
import ReviewModal from "./ReviewModal";

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const sampleReviews = [
  { name: "Rohit Sharma", place: "Pune", text: "Logo print was sharp and the fabric felt premium. The whole team loved it.", image: "/images/real/team-highfive.jpg" },
  { name: "Priya Sharma", place: "Gurgaon", text: "Great colour match to our brand and delivered before our offsite.", image: "/images/real/friends-tees.jpg" },
  { name: "Aditya Kumar", place: "Udaipur", text: "Easy design process and the GST invoice came with the shipment.", image: "/images/real/office-team.jpg" },
  { name: "Rahul Verma", place: "Dehradun", text: "Quality exceeded what we expected at this price. Ordering again.", image: "/images/real/group-streetwear.jpg" },
];

export default function ProductDetail({
  product,
  categoryLabel,
  fabrics,
  gallery: galleryProp,
  slabs,
  fabricPrices,
  ctaLabel,
  assurance,
  sampleMode,
}: {
  product: CorporateProduct;
  categoryLabel?: string;
  fabrics?: FabricOption[];
  gallery?: string[];
  slabs?: PriceSlab[];
  fabricPrices?: Record<string, number[]>;
  ctaLabel?: string;
  assurance?: string;
  sampleMode?: boolean;
}) {
  const [colorIndex, setColorIndex] = useState(1);
  const [fabricIndex, setFabricIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioImage, setStudioImage] = useState<string | undefined>();
  const [designPreview, setDesignPreview] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const [logoDataUrl, setLogoDataUrl] = useState("");
  const [zoom, setZoom] = useState<{ x: number; y: number; active: boolean }>({ x: 50, y: 50, active: false });
  const { addItems } = useCart();
  const router = useRouter();

  const color = product.colors[colorIndex];
  const savePct = Math.round((1 - product.basePrice / product.mrp) * 100);

  // Each fabric can have its own price table; the selected fabric drives both
  // the quantity palette and the price shown in the cart.
  const selectedFabricName = fabrics?.[fabricIndex]?.name.toLowerCase() ?? "";
  const fabricPriceList = fabricPrices?.[selectedFabricName];
  const activeSlabs =
    fabricPriceList && slabs?.length
      ? slabs.map((slab, index) => ({ ...slab, price: fabricPriceList[index] ?? slab.price }))
      : slabs;

  // Restore the colour chosen in a previously saved design.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(`pango-design-${product.slug}`);
      if (raw) {
        const saved = JSON.parse(raw) as DesignState;
        const index = product.colors.findIndex((option) => option.slug === saved.colorSlug);
        if (index >= 0) setColorIndex(index);
      }
    } catch { /* storage optional */ }
  }, [product.slug, product.colors]);

  // Polo and Round-neck offer different fabric lists — reset to the first one
  // when the category changes.
  useEffect(() => {
    setFabricIndex(0);
  }, [fabrics]);

  const gallery = useMemo(() => {
    // The first image always follows the selected colour. Admin gallery images
    // fill the remaining slots so clicking a swatch visibly swaps the garment.
    const defaults = [
      color.image,
      product.slug === "tshirts" ? "/images/real/tee-lifestyle.jpg" : "/images/real/hoodie-lifestyle.jpg",
      product.slug === "tshirts" ? "/images/real/tee-flatlay.jpg" : "/images/real/hoodie-pair.jpg",
    ];
    const base = defaults.map((image, index) => (index === 0 ? color.image : galleryProp?.[index] ?? image));
    return [designPreview ?? base[0], ...base.slice(1)];
  }, [color.image, product.slug, designPreview, galleryProp]);

  const cycleGallery = (direction: number) =>
    setGalleryIndex((index) => (index + direction + gallery.length) % gallery.length);

  return (
    <>
      <div className="bg-white">
        <div className="site-wrap py-5">
          <nav className="flex items-center gap-2 text-xs text-[var(--muted)]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[var(--orange)]">Home</Link>
            <span>/</span>
            <Link href="/#corporate" className="hover:text-[var(--orange)]">Corporate</Link>
            <span>/</span>
            <span className="font-semibold text-[var(--navy)]">{categoryLabel ? `${categoryLabel} T-Shirts` : product.kind}</span>
          </nav>
        </div>

        <div className="site-wrap grid gap-10 pb-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          {/* Gallery */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-white p-4">
              <div
                className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[var(--soft)]"
                onMouseMove={(event) => {
                  const bounds = event.currentTarget.getBoundingClientRect();
                  setZoom({
                    x: ((event.clientX - bounds.left) / bounds.width) * 100,
                    y: ((event.clientY - bounds.top) / bounds.height) * 100,
                    active: true,
                  });
                }}
                onMouseLeave={() => setZoom((value) => ({ ...value, active: false }))}
              >
                <Image
                  key={gallery[galleryIndex]}
                  src={gallery[galleryIndex]}
                  alt={`${product.name} in ${color.name}`}
                  width={1000}
                  height={1000}
                  priority
                  className="h-full w-full object-contain transition-transform duration-300"
                  style={zoom.active ? { transform: "scale(1.35)" } : undefined}
                />
                {zoom.active ? (
                  <div
                    className="pointer-events-none absolute inset-0 hidden bg-no-repeat lg:block"
                    style={{
                      backgroundImage: `url(${gallery[galleryIndex]})`,
                      backgroundSize: "220% 220%",
                      backgroundPosition: `${zoom.x}% ${zoom.y}%`,
                      backgroundColor: "#fff",
                    }}
                    aria-hidden
                  />
                ) : null}
              </div>
              <button type="button" onClick={() => cycleGallery(-1)} aria-label="Previous image" className="absolute left-6 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--line)] bg-white shadow-md">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => cycleGallery(1)} aria-label="Next image" className="absolute right-6 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--line)] bg-white shadow-md">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex items-center gap-3">
              {gallery.map((image, index) => (
                <button
                  key={image + index}
                  type="button"
                  onClick={() => setGalleryIndex(index)}
                  aria-label={`View image ${index + 1}`}
                  className={`h-20 w-20 overflow-hidden rounded-xl border-2 bg-white ${index === galleryIndex ? "border-[var(--orange)]" : "border-[var(--line)]"}`}
                >
                  <Image src={image} alt="" width={80} height={80} className="h-full w-full object-contain" />
                </button>
              ))}
              <div className="ml-auto text-center">
                <p className="text-[11px] font-semibold text-[var(--muted)]">Available Sizes</p>
                <div className="mt-1 flex flex-wrap justify-end gap-1">
                  {product.sizes.map((option) => (
                    <span key={option.label} className="rounded border border-[var(--line)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--navy)]">{option.label}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Purchase panel */}
          <div>
            {categoryLabel ? (
              <p className="eyebrow mb-2">{categoryLabel} T-Shirts</p>
            ) : null}
            <h1 className="text-xl font-bold leading-snug text-[#2c324e] sm:text-[26px]">{product.title} | Pango Apparels</h1>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className={`h-4 w-4 ${star <= Math.round(product.rating) ? "fill-orange-500 text-orange-500" : "fill-gray-200 text-gray-200"}`} />
                ))}
              </span>
              <strong className="text-[var(--navy)]">{product.rating}</strong>
              <span className="text-[var(--muted)]">({product.reviewCount.toLocaleString("en-IN")} Reviews)</span>
            </div>
            <p className="mt-1 text-sm text-[var(--muted)]">{product.orders}</p>

            <div className="mt-5 flex flex-wrap items-end gap-3">
              <span className="text-[32px] font-extrabold leading-none text-[#2c324e]">{inr(product.basePrice)}</span>
              <span className="pb-1 text-base text-gray-400 line-through">{inr(product.mrp)}</span>
              <span className="mb-1 rounded bg-[var(--orange)] px-2 py-1 text-[11px] font-bold text-white">SAVE {savePct}%</span>
            </div>
            <p className="mt-1 text-xs text-[var(--muted)]">Inclusive of all Taxes</p>

            {/* Fabric first — its price table drives the quantity palette */}
            {fabrics && fabrics.length > 0 ? (
              <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[#fbfbfc] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[var(--navy)]">Select Fabric</h2>
                  <span className="rounded-lg bg-[var(--navy)] px-3 py-1.5 text-xs font-semibold text-white">
                    {fabrics[fabricIndex]?.name}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {fabrics.map((fabric, index) => (
                    <button
                      key={fabric.slug}
                      type="button"
                      disabled={sampleMode}
                      onClick={() => setFabricIndex(index)}
                      aria-pressed={index === fabricIndex}
                      className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2.5 text-xs font-bold transition-all disabled:opacity-50 ${
                        index === fabricIndex
                          ? "border-[var(--orange)] bg-white text-[var(--orange)] shadow-md"
                          : "border-[var(--line)] bg-white text-[var(--navy)] hover:border-[var(--orange)]"
                      }`}
                    >
                      {index === fabricIndex ? <Check className="h-3.5 w-3.5" /> : null}
                      {fabric.name}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-[var(--muted)]">
                  {categoryLabel || "Polo"} fabrics · final selection is confirmed with your design preview.
                </p>
              </div>
            ) : null}

            {/* Colours — the garment image changes with the selected swatch */}
            <div className="mt-4 rounded-2xl border border-[var(--line)] bg-[#fbfbfc] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[var(--navy)]">Select Colour</h2>
                <span className="rounded-lg bg-[var(--navy)] px-3 py-1.5 text-xs font-semibold text-white">{color.name}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {product.colors.map((option, index) => (
                  <button
                    key={option.slug}
                    type="button"
                    disabled={sampleMode}
                    onClick={() => { setColorIndex(index); setGalleryIndex(0); }}
                    aria-label={`Select ${option.name}`}
                    className={`relative flex w-[74px] flex-col items-center gap-1.5 rounded-xl border-2 bg-white p-2 text-center transition-all sm:w-[80px] disabled:opacity-50 ${index === colorIndex ? "border-[var(--orange)] shadow-md" : "border-transparent hover:border-[var(--line)]"}`}
                  >
                    <span
                      className="block h-9 w-9 rounded-full border border-black/10 shadow-inner sm:h-10 sm:w-10"
                      style={{ backgroundColor: /^#[0-9a-f]{6}$/i.test(option.hex) ? option.hex : "#e5e7eb" }}
                    />
                    <span className="block w-full truncate text-[10px] font-semibold text-[var(--navy)]">{option.name}</span>
                    {index === colorIndex ? (
                      <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--orange)] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>

            <div className={sampleMode ? "pointer-events-none opacity-60" : ""}>
              <QuantityPanel product={product} slabs={activeSlabs} />
            </div>
            {sampleMode ? (
              <p className="mt-2 text-[11px] font-semibold text-emerald-700">Sample mode · options locked to 1 piece.</p>
            ) : null}

            <DesignOrderPanel
              product={product}
              slabs={activeSlabs}
              ctaLabel={ctaLabel}
              assurance={assurance}
              sampleMode={sampleMode}
              onLogoSelected={setLogoDataUrl}
              onOpenStudio={(image) => { setStudioImage(image); setStudioOpen(true); }}
              onAddToCart={(items, message, voiceNoteDataUrl) => {
                const count = items.reduce((sum, item) => sum + item.quantity, 0);
                const fabric = fabrics?.[fabricIndex]?.name ?? "";
                addItems(
                  items.map((line) => ({
                    productSlug: product.slug,
                    productName: product.name,
                    title: product.title,
                    color: color.name,
                    colorImage: color.image,
                    fabric,
                    size: line.size,
                    quantity: line.quantity,
                    mrp: product.mrp,
                    slabs: activeSlabs ?? [],
                    isSample: sampleMode === true,
                    logoDataUrl: logoDataUrl || designPreview || "",
                    voiceNoteDataUrl,
                    additionalMessage: message,
                  }))
                );
                if (sampleMode) {
                  // Samples go straight to the details form — no cart bar or drawer.
                  router.push("/checkout");
                  return;
                }
                setToast(`${fabric ? `${fabric} fabric, ` : ""}${count} pcs added to cart${voiceNoteDataUrl ? " with voice note" : ""}${message ? " with your message" : ""}`);
              }}
            />

            <DesignStudio
              product={product}
              open={studioOpen}
              initialImage={studioImage}
              onClose={() => { setStudioOpen(false); setStudioImage(undefined); }}
              onDone={(design, preview) => {
                setDesignPreview(preview);
                setLogoDataUrl(design.logoDataUrl || preview);
                setColorIndex(Math.max(0, product.colors.findIndex((option) => option.slug === design.colorSlug)));
                setStudioOpen(false);
                setStudioImage(undefined);
                setToast("Your design is ready - preview updated.");
              }}
            />

            {toast ? (
              <p className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">{toast}</p>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-medium text-[var(--muted)]">
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-[var(--orange)]" /> Secure payments</span>
              <span className="flex items-center gap-1.5"><ReceiptText className="h-4 w-4 text-[var(--orange)]" /> GST invoice</span>
              <span className="flex items-center gap-1.5"><Truck className="h-4 w-4 text-[var(--orange)]" /> Pan-India delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <section className="section-pad bg-[var(--band)]">
        <div className="site-wrap grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">Product details</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[var(--navy)]">Built for your brand</h2>
            <ul className="mt-5 space-y-3">
              {product.details.map((detail) => (
                <li key={detail} className="flex gap-2.5 text-sm text-[var(--muted)]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--orange)]" /> {detail}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Size chart (inches)</p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--line)] bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-[var(--soft)] text-[var(--navy)]">
                  <tr><th className="px-4 py-3">Size</th><th className="px-4 py-3">Length</th><th className="px-4 py-3">Chest</th></tr>
                </thead>
                <tbody>
                  {product.sizes.map((option, index) => (
                    <tr key={option.label} className="border-t border-[var(--line)]">
                      <td className="px-4 py-2.5 font-semibold text-[var(--navy)]">{option.label}</td>
                      <td className="px-4 py-2.5 text-[var(--muted)]">{25 + index}</td>
                      <td className="px-4 py-2.5 text-[var(--muted)]">{36 + index * 2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <SeeItInAction videos={product.videos} />

      {/* Reviews */}
      <section id="reviews" className="section-pad bg-[var(--band)]">
        <div className="site-wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Reviews</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[var(--navy)] sm:text-[32px]">What teams are saying</h2>
              <div className="mt-2 flex items-center gap-2 text-sm">
                <span className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</span>
                <strong className="text-[var(--navy)]">{product.rating}</strong>
                <span className="text-[var(--muted)]">({product.reviewCount.toLocaleString("en-IN")} reviews)</span>
              </div>
            </div>
            <button type="button" onClick={() => setReviewOpen(true)} className="btn-accent text-sm">
              <PenLine className="h-4 w-4" /> Write a review
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sampleReviews.map((review) => (
              <figure key={review.name} className="panel overflow-hidden">
                <div className="aspect-[4/3]">
                  <Image src={review.image} alt={review.name} width={400} height={300} className="h-full w-full object-cover" />
                </div>
                <figcaption className="p-4">
                  <p className="text-[13px] leading-relaxed text-[var(--muted)]">â€œ{review.text}â€</p>
                  <p className="mt-3 text-sm font-bold text-[var(--navy)]">{review.name}</p>
                  <p className="text-[11px] text-[var(--muted)]">{review.place} Â· Verified buyer</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ReviewModal open={reviewOpen} onClose={() => setReviewOpen(false)} productName={product.name} />
    </>
  );
}
