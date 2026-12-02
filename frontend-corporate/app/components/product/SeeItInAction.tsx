"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import type { SampleVideo } from "@/lib/products";

export default function SeeItInAction({ videos }: { videos: SampleVideo[] }) {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : videos[active];

  return (
    <section className="section-pad bg-white">
      <div className="site-wrap">
        <div className="text-center">
          <p className="eyebrow">See it in action</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--navy)] sm:text-[32px]">
            Watch your logo come to life
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Real prints, real teams, real feedback — from our community.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {videos.map((video, index) => (
            <button
              key={video.title}
              type="button"
              onClick={() => setActive(index)}
              className="group relative aspect-video overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--soft)] text-left"
            >
              <Image src={video.poster} alt={video.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[var(--navy)] shadow-lg">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </span>
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8 text-sm font-semibold text-white">
                {video.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {current ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3">
              <h3 className="font-bold text-[var(--navy)]">{current.title}</h3>
              <button type="button" onClick={() => setActive(null)} aria-label="Close video" className="rounded-full p-1.5 hover:bg-[var(--soft)]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-black">
              {current.src ? (
                <video src={current.src} controls autoPlay className="h-full w-full" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-white">
                  <Image src={current.poster} alt="" fill className="object-cover opacity-40" />
                  <div className="relative z-10">
                    <Play className="mx-auto h-12 w-12 opacity-80" />
                    <p className="mt-3 text-sm font-semibold">Sample video slot</p>
                    <p className="mt-1 max-w-sm text-xs text-white/70">
                      Videos will be managed from the dashboard. Add the URL in <code>lib/products.ts</code> for now.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
