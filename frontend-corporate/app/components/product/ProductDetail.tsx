"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, Check, Minus, PenLine, Plus,
  ReceiptText, ShieldCheck, Star, Truck, Upload,
} from "lucide-react";
import { qtySlabs, slabFor, type CorporateProduct } from "@/lib/products";
import SeeItInAction from "./SeeItInAction";
import ReviewModal from "./ReviewModal";

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const sampleReviews = [
  { name: "Rohit Sharma", place: "Pune", text: "Logo print was sharp and the fabric felt premium. The whole team loved it.", image: "/images/real/team-highfive.jpg" },
  { name: "Priya Sharma", place: "Gurgaon", text: "Great colour match to our brand and delivered before our offsite.", image: "/images/real/friends-tees.jpg" },
  { name: "Aditya Kumar", place: "Udaipur", text: "Easy design process and the GST invoice came with the shipment.", image: "/images/real/office-team.jpg" },
  { name: "Rahul Verma", place: "Dehradun", text: "Quality exceeded what we expected at this price. Ordering again.", image: "/images/real/group-streetwear.jpg" },
];

export default function ProductDetail({ product }: { product: CorporateProduct }) {
  const [colorIndex, setColorIndex] = useState(1);
  const [sizeIndex, setSizeIndex] = useState(2);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [quantityInput, setQuantityInput] = useState("4");
  const [customising, setCustomising] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);

  const color = product.colors[colorIndex];
  const size = product.sizes[sizeIndex];
  const quantity = Math.max(2, Number.parseInt(quantityInput, 10) || 2);
  const slab = slabFor(quantity);
  const discount = Math.min(size.discount + slab.discount, 60);
  const perPiece = Math.round(product.basePrice * (1 - discount / 100));
  const total = perPiece * quantity;
  const mrpTotal = product.mrp * quantity;
  const savePct = Math.round((1 - product.basePrice / product.mrp) * 100);

  const gallery = useMemo(() => [
    color.image,
    product.slug === "tshirts" ? "/images/real/tee-lifestyle.jpg" : "/images/real/hoodie-lifestyle.jpg",
    product.slug === "tshirts" ? "/images/real/tee-flatlay.jpg" : "/images/real/hoodie-pair.jpg",
  ], [color.image, product.slug]);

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
            <span className="font-semibold text-[var(--navy)]">{product.kind}</span>
          </nav>
        </div>

        <div className="site-wrap grid gap-10 pb-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          {/* Gallery */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-white p-4">
              <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[var(--soft)]">
                <Image
                  key={gallery[galleryIndex]}
                  src={gallery[galleryIndex]}
                  alt={`${product.name} in ${color.name}`}
                  width={1000}
                  height={1000}
                  priority
                  className="h-full w-full object-contain"
                />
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
              <span className="text-[32px] font-extrabold leading-none text-[#2c324e]">{inr(perPiece)}</span>
              <span className="pb-1 text-base text-gray-400 line-through">{inr(product.mrp)}</span>
              <span className="mb-1 rounded bg-[var(--orange)] px-2 py-1 text-[11px] font-bold text-white">SAVE {savePct}%</span>
            </div>
            <p className="mt-1 text-xs text-[var(--muted)]">Inclusive of all Taxes</p>

            {/* Colours */}
            <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[#fbfbfc] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-[var(--navy)]">Select Colour</h2>
                <span className="rounded-lg bg-[var(--navy)] px-3 py-1.5 text-xs font-semibold text-white">{color.name}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {product.colors.map((option, index) => (
                  <button
                    key={option.slug}
                    type="button"
                    onClick={() => { setColorIndex(index); setGalleryIndex(0); }}
                    aria-label={`Select ${option.name}`}
                    className={`relative w-[68px] rounded-xl border-2 bg-white p-1 text-center transition-all sm:w-[74px] ${index === colorIndex ? "border-[var(--orange)] shadow-md" : "border-transparent hover:border-[var(--line)]"}`}
                  >
                    <span className="relative mx-auto block aspect-square w-full overflow-hidden rounded-lg bg-[var(--soft)]">
                      <Image src={option.image} alt={option.name} fill sizes="74px" className="object-cover" />
                    </span>
                    <span className="mt-1 block truncate text-[10px] font-semibold text-[var(--navy)]">{option.name}</span>
                    {index === colorIndex ? (
                      <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--orange)] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes — discount increases with size */}
            <div className="mt-4 rounded-2xl border border-[var(--line)] bg-[#fbfbfc] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-bold text-[var(--navy)]">Select Size</h2>
                <span className="text-[11px] text-[var(--muted)]">Bigger sizes, bigger savings</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.sizes.map((option, index) => (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => setSizeIndex(index)}
                    className={`relative min-w-[58px] rounded-lg border px-3 py-2 text-center transition-colors ${index === sizeIndex ? "border-[var(--orange)] bg-[#fff2ec]" : "border-[var(--line)] bg-white hover:border-[var(--orange)]"}`}
                  >
                    <span className="block text-sm font-bold text-[var(--navy)]">{option.label}</span>
                    {option.discount > 0 ? (
                      <span className="block text-[9px] font-bold text-[var(--orange-dark)]">+{option.discount}%</span>
                    ) : (
                      <span className="block text-[9px] text-gray-400">base</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity — writable field + incremental discount slabs */}
            <div className="mt-4 rounded-2xl border border-[var(--line)] bg-[#fbfbfc] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-bold text-[var(--navy)]">Quantity</h2>
                <span className="rounded-lg bg-[var(--orange)] px-3 py-1.5 text-xs font-bold text-white">{quantity} pcs</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center overflow-hidden rounded-xl border border-[var(--line)] bg-white">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQuantityInput(String(Math.max(2, quantity - 1)))} className="px-4 py-3 text-lg font-bold text-[var(--navy)] hover:bg-[var(--soft)]">
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    min={2}
                    inputMode="numeric"
                    value={quantityInput}
                    onChange={(event) => setQuantityInput(event.target.value)}
                    onBlur={() => setQuantityInput(String(Math.max(2, Number.parseInt(quantityInput, 10) || 2)))}
                    aria-label="Quantity"
                    className="w-16 border-x border-[var(--line)] py-3 text-center text-base font-bold text-[var(--navy)] outline-none"
                  />
                  <button type="button" aria-label="Increase quantity" onClick={() => setQuantityInput(String(quantity + 1))} className="px-4 py-3 text-lg font-bold text-[var(--navy)] hover:bg-[var(--soft)]">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#2c324e]">{inr(perPiece)} <span className="text-xs font-normal text-[var(--muted)]">per piece</span></p>
                  <p className="text-xs text-[var(--muted)]"><span className="font-semibold text-[var(--navy)]">{inr(total)}</span> total <span className="ml-1 line-through">{inr(mrpTotal)}</span></p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-7">
                {qtySlabs.map((slabOption) => (
                  <button
                    key={slabOption.label}
                    type="button"
                    onClick={() => setQuantityInput(String(slabOption.min))}
                    className={`rounded-lg border px-1 py-2 text-center text-[10px] transition-colors ${slab.label === slabOption.label ? "border-[var(--orange)] bg-[#fff2ec] text-[var(--orange-dark)]" : "border-[var(--line)] bg-white text-[var(--muted)]"}`}
                  >
                    <span className="block font-semibold">{slabOption.label}</span>
                    <span className="block font-bold">{slabOption.discount}%</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-[var(--muted)]">
                Current discount: <strong className="text-[var(--orange-dark)]">{discount}%</strong> ({size.label} size +{size.discount}% · {slab.label} +{slab.discount}%)
              </p>
            </div>

            {customising ? (
              <div className="mt-4 rounded-2xl border border-dashed border-[var(--orange)] bg-[#fff8f5] p-5">
                <p className="text-sm font-bold text-[var(--navy)]">Customise yours</p>
                <p className="mt-1 text-xs text-[var(--muted)]">Upload your logo and our team will send a free digital preview before printing.</p>
                <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--orange)] bg-white px-4 py-2 text-xs font-semibold text-[var(--orange-dark)]">
                  <Upload className="h-4 w-4" /> Upload logo
                  <input type="file" accept="image/*" className="hidden" />
                </label>
              </div>
            ) : null}

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => setCustomising((value) => !value)} className="btn-ghost text-sm">
                <PenLine className="h-4 w-4" /> Customise Yours Now
              </button>
              <button type="button" className="btn-accent text-sm">ADD TO CART</button>
            </div>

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
                  <p className="text-[13px] leading-relaxed text-[var(--muted)]">“{review.text}”</p>
                  <p className="mt-3 text-sm font-bold text-[var(--navy)]">{review.name}</p>
                  <p className="text-[11px] text-[var(--muted)]">{review.place} · Verified buyer</p>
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
