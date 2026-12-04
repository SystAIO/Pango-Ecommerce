"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Building2,
  ExternalLink,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from "lucide-react";
import {
  DEFAULT_CORPORATE_CONFIG,
  type CorporateCard,
  type CorporateConfig,
  type CorporateSiteConfig,
} from "@/lib/corporate-config";

type Section = "site" | "cards";

function cloneDefaults(): CorporateConfig {
  return {
    site: { ...DEFAULT_CORPORATE_CONFIG.site },
    cards: DEFAULT_CORPORATE_CONFIG.cards.map((card) => ({ ...card })),
  };
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  wide,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  wide?: boolean;
}) {
  return (
    <label className={`text-[10px] font-bold uppercase text-slate-500 ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      <input
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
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
      const res = await fetch("/api/upload", {
        method: "POST",
        credentials: "include",
        body: form,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Upload failed");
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
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-slate-300">
              <ImageIcon className="h-6 w-6" />
            </span>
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

export default function CorporateEditor() {
  const [config, setConfig] = useState<CorporateConfig>(cloneDefaults);
  const [section, setSection] = useState<Section>("site");
  const [notice, setNotice] = useState("");
  const ref = useRef(config);
  ref.current = config;

  useEffect(() => {
    fetch("/api/corporate-config")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: CorporateConfig | null) => {
        if (data?.site && Array.isArray(data.cards) && data.cards.length >= 4) {
          setConfig({
            site: { ...DEFAULT_CORPORATE_CONFIG.site, ...data.site },
            cards: data.cards.map((card, index) => ({
              ...DEFAULT_CORPORATE_CONFIG.cards[index],
              ...card,
            })),
          });
        }
      })
      .catch(() => setNotice("Could not load corporate settings — showing defaults."));
  }, []);

  const patch = useCallback((next: CorporateConfig) => {
    setConfig(next);
    setNotice("Saving…");
  }, []);

  useEffect(() => {
    if (notice !== "Saving…") return;
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/corporate-config", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(ref.current),
        });
        if (!response.ok) throw new Error("save failed");
        setNotice("Saved — the corporate site updates on its next page load.");
        try {
          window.localStorage.setItem("corporate-updated", String(Date.now()));
        } catch {
          /* storage may be disabled */
        }
      } catch {
        setNotice("Could not save — check the backend and try again.");
      }
    }, 600);
    return () => window.clearTimeout(timer);
  }, [notice, config]);

  const patchSite = (key: keyof CorporateSiteConfig, value: string | boolean) =>
    patch({ ...config, site: { ...config.site, [key]: value } });

  const patchCard = (id: string, key: keyof CorporateCard, value: string | boolean) =>
    patch({
      ...config,
      cards: config.cards.map((card) =>
        card.id === id ? { ...card, [key]: value } : card
      ),
    });

  const moveCard = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= config.cards.length) return;
    const cards = [...config.cards];
    [cards[index], cards[target]] = [cards[target], cards[index]];
    patch({ ...config, cards });
  };

  const heroCount = config.cards.filter((card) => card.variant === "hero").length;

  /** Extra hero cards reuse the two existing cards' look — only content differs. */
  const addHeroCard = () => {
    if (heroCount >= 4) return;
    const template = DEFAULT_CORPORATE_CONFIG.cards[0];
    const fresh: CorporateCard = {
      ...template,
      id: `hero-${Date.now()}`,
      title: "New Product",
      detail: "From ₹999 / piece",
      image: "",
      alt: "",
    };
    const cards = [...config.cards];
    let insertAt = cards.length;
    for (let i = 0; i < cards.length; i += 1) {
      if (cards[i].variant === "hero") insertAt = i + 1;
    }
    cards.splice(insertAt, 0, fresh);
    patch({ ...config, cards });
  };

  const removeCard = (id: string) => {
    if (config.cards.length <= 4) return;
    patch({ ...config, cards: config.cards.filter((card) => card.id !== id) });
  };

  const hostname = config.site.hostname || `${config.site.subdomain}.pangoapparels.com`;
  const publicUrl = `https://${hostname}`;

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="rounded-2xl bg-orange-100 p-2.5 text-orange-700">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-black text-slate-900">Manage Corporate</h3>
              <p className="mt-1 max-w-2xl text-[11px] text-slate-500">
                Controls the corporate merchandise subdomain and its four homepage cards.
                Changes save automatically and go live on the next page load.
              </p>
            </div>
          </div>
          <a
            href={publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200 px-3 py-2 text-xs font-bold text-orange-600 hover:bg-orange-50"
          >
            View subdomain <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          {([
            ["site", "Subdomain & Content"],
            ["cards", `Homepage Cards (${config.cards.length})`],
          ] as [Section, string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                section === id
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => patch(cloneDefaults())}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-bold text-slate-500 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset defaults
          </button>
        </div>

        {section === "site" ? (
          <div className="mt-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Subdomain" value={config.site.subdomain} onChange={(v) => patchSite("subdomain", v)} placeholder="corporate" />
              <Field label="Hostname" value={config.site.hostname} onChange={(v) => patchSite("hostname", v)} placeholder="corporate.pangoapparels.com" />
              <Field label="Display name" value={config.site.name} onChange={(v) => patchSite("name", v)} />
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={config.site.enabled}
                  onChange={(event) => patchSite("enabled", event.target.checked)}
                  className="h-4 w-4 accent-orange-600"
                />
                Subdomain live
              </label>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                Uncheck to show a “coming soon” page on <span className="font-mono">{publicUrl}</span> instead of the
                storefront. DNS, the cPanel subdomain, the Apache proxy and AutoSSL are still set up once on the
                server — see <span className="font-mono">frontend-corporate/README.md</span>. This panel controls
                the site content and the retail navbar link, not server DNS records.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-wide text-slate-700">Branding & hero</h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field label="Tagline" value={config.site.tagline} onChange={(v) => patchSite("tagline", v)} wide />
                <Field label="Hero title line 1" value={config.site.heroTitleLead} onChange={(v) => patchSite("heroTitleLead", v)} />
                <Field label="Hero title line 2" value={config.site.heroTitleMiddle} onChange={(v) => patchSite("heroTitleMiddle", v)} />
                <Field label="Hero accent word" value={config.site.heroTitleAccent} onChange={(v) => patchSite("heroTitleAccent", v)} />
                <Field label="Hero paragraph" value={config.site.heroSub} onChange={(v) => patchSite("heroSub", v)} wide />
                <Field label="Primary CTA label" value={config.site.ctaPrimaryLabel} onChange={(v) => patchSite("ctaPrimaryLabel", v)} />
                <Field label="Primary CTA link" value={config.site.ctaPrimaryHref} onChange={(v) => patchSite("ctaPrimaryHref", v)} />
                <Field label="Secondary CTA label" value={config.site.ctaSecondaryLabel} onChange={(v) => patchSite("ctaSecondaryLabel", v)} />
                <Field label="Secondary CTA link" value={config.site.ctaSecondaryHref} onChange={(v) => patchSite("ctaSecondaryHref", v)} />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <ImageField label="Logo" value={config.site.logo} onChange={(v) => patchSite("logo", v)} />
                <ImageField label="Hero background" value={config.site.heroImage} onChange={(v) => patchSite("heroImage", v)} />
              </div>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-wide text-slate-700">Contact & footer</h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Field label="Email" value={config.site.email} onChange={(v) => patchSite("email", v)} />
                <Field label="Phone (display)" value={config.site.phoneDisplay} onChange={(v) => patchSite("phoneDisplay", v)} />
                <Field label="WhatsApp number" value={config.site.whatsappNumber} onChange={(v) => patchSite("whatsappNumber", v)} />
                <Field label="Address" value={config.site.address} onChange={(v) => patchSite("address", v)} />
                <Field label="Instagram URL" value={config.site.instagram} onChange={(v) => patchSite("instagram", v)} />
                <Field label="Facebook URL" value={config.site.facebook} onChange={(v) => patchSite("facebook", v)} />
                <Field label="Footer intro" value={config.site.footerIntro} onChange={(v) => patchSite("footerIntro", v)} wide />
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <p className="max-w-2xl text-[11px] leading-relaxed text-slate-500">
                Hero cards appear in the two-card grid below the hero copy and look exactly like the
                existing pair. The two collection tiles sit further down the page. Every text field,
                image and link is editable. Use the arrows to change a card&apos;s position.
              </p>
              <button
                type="button"
                onClick={addHeroCard}
                disabled={heroCount >= 4}
                className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-[11px] font-bold text-orange-700 hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-3.5 w-3.5" /> Add hero card ({heroCount}/4)
              </button>
            </div>
            {config.cards.map((card, index) => (
              <div key={card.id} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-white">
                      {card.variant === "hero"
                        ? `Hero card ${config.cards.slice(0, index + 1).filter((c) => c.variant === "hero").length}`
                        : `Collection tile ${config.cards.slice(0, index + 1).filter((c) => c.variant === "feature").length}`}
                    </span>
                    <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
                      <input
                        type="checkbox"
                        checked={card.enabled}
                        onChange={(event) => patchCard(card.id, "enabled", event.target.checked)}
                        className="h-3.5 w-3.5 accent-orange-600"
                      />
                      Visible
                    </label>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Move card up"
                      disabled={index === 0}
                      onClick={() => moveCard(index, -1)}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-white disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move card down"
                      disabled={index === config.cards.length - 1}
                      onClick={() => moveCard(index, 1)}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-white disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    {card.id.startsWith("hero-") ? (
                      <button
                        type="button"
                        aria-label="Remove hero card"
                        onClick={() => removeCard(card.id)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-white hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Kicker (tile label)" value={card.kicker} onChange={(v) => patchCard(card.id, "kicker", v)} placeholder="01 / Tees" />
                  <Field label="Title" value={card.title} onChange={(v) => patchCard(card.id, "title", v)} />
                  <Field label="Subtitle (tile)" value={card.subtitle} onChange={(v) => patchCard(card.id, "subtitle", v)} />
                  <Field label="Detail / price line" value={card.detail} onChange={(v) => patchCard(card.id, "detail", v)} placeholder="From ₹761 / piece" />
                  <Field label="Button label" value={card.ctaLabel} onChange={(v) => patchCard(card.id, "ctaLabel", v)} placeholder="Shop now" />
                  <Field label="Link" value={card.href} onChange={(v) => patchCard(card.id, "href", v)} placeholder="/tshirts" />
                  <Field label="Image alt text" value={card.alt} onChange={(v) => patchCard(card.id, "alt", v)} wide />
                </div>
                <div className="mt-4">
                  <ImageField label="Card image" value={card.image} onChange={(v) => patchCard(card.id, "image", v)} />
                </div>
              </div>
            ))}
          </div>
        )}

        {notice ? <p className="mt-5 text-[11px] text-slate-500">{notice}</p> : null}
      </div>
    </section>
  );
}
