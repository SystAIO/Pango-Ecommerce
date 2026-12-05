/**
 * Admin-managed configuration for the corporate subdomain storefront.
 *
 * One JSON document holds both the subdomain/site settings and the four
 * homepage cards. Everything is plain data so the corporate Next app can read
 * it on the server and the retail admin can edit it through /api/corporate-config.
 */

export type CorporateCardVariant = "hero" | "feature";

export type CorporateCard = {
  /** Stable slot id — card-1 … card-4. Admin edits by slot, never by array index. */
  id: string;
  enabled: boolean;
  /** hero = compact card in the hero grid; feature = large collection tile. */
  variant: CorporateCardVariant;
  kicker: string;
  title: string;
  subtitle: string;
  detail: string;
  image: string;
  alt: string;
  href: string;
  ctaLabel: string;
};

export type CorporateSiteConfig = {
  /** False renders a "coming soon" page on the subdomain instead of the storefront. */
  enabled: boolean;
  subdomain: string;
  hostname: string;
  name: string;
  logo: string;
  tagline: string;
  heroTitleLead: string;
  heroTitleMiddle: string;
  heroTitleAccent: string;
  heroSub: string;
  heroImage: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
  email: string;
  phoneDisplay: string;
  whatsappNumber: string;
  address: string;
  instagram: string;
  facebook: string;
  footerIntro: string;
};

export type CorporateConfig = {
  site: CorporateSiteConfig;
  cards: CorporateCard[];
};

/** The four card slots, in display order. */
export const CORPORATE_CARD_SLOTS = ["card-1", "card-2", "card-3", "card-4", "card-5"] as const;

export const DEFAULT_CORPORATE_SITE: CorporateSiteConfig = {
  enabled: true,
  subdomain: "corporate",
  hostname: "corporate.pangoapparels.com",
  name: "Pango Corporate",
  logo: "/pango-logo-crop.png",
  tagline: "Your brand, worn by your team.",
  heroTitleLead: "Your Logo.",
  heroTitleMiddle: "On Your",
  heroTitleAccent: "Hoodies.",
  heroSub: "Custom printed t-shirts and hoodies for teams that want to look the part. Upload your logo, preview it instantly and we'll handle the rest.",
  heroImage: "/images/real/hero-team.jpg",
  ctaPrimaryLabel: "Customize Your Hoodie",
  ctaPrimaryHref: "/hoodies",
  ctaSecondaryLabel: "Shop Collection",
  ctaSecondaryHref: "/tshirts",
  email: "enquiry@pangoapparels.com",
  phoneDisplay: "+91 8877729992",
  whatsappNumber: "918877729992",
  address: "Godhar power house, Dhanbad, Jharkhand 826001",
  instagram: "https://www.instagram.com/pangoapparels?dmpr=MW1kMHAyeGxxYXl3NQ%3D%3D&utm_source=qr",
  facebook: "https://www.facebook.com/share/153Ha4Ydf7K/?mibextid=wwXIfr",
  footerIntro: "Custom printed t-shirts and hoodies for teams that want to look the part. Made in India, delivered everywhere.",
};

export const DEFAULT_CORPORATE_CARDS: CorporateCard[] = [
  {
    id: "card-1",
    enabled: true,
    variant: "hero",
    kicker: "",
    title: "Printed T-Shirts",
    subtitle: "",
    detail: "From ₹761 / piece",
    image: "/images/real/tee-flatlay.jpg",
    alt: "Printed polo t-shirt with a company logo",
    href: "/tshirts",
    ctaLabel: "",
  },
  {
    id: "card-2",
    enabled: true,
    variant: "hero",
    kicker: "",
    title: "Printed Hoodies",
    subtitle: "",
    detail: "From ₹1,120 / piece",
    image: "/images/real/hoodie-portrait.jpg",
    alt: "Printed hoodie with a company logo",
    href: "/hoodies",
    ctaLabel: "",
  },
  {
    id: "card-3",
    enabled: true,
    variant: "hero",
    kicker: "",
    title: "Round Neck T-Shirts",
    subtitle: "",
    detail: "From ₹350 / piece",
    image: "/images/real/friends-tees.jpg",
    alt: "Team wearing custom printed round neck t-shirts",
    href: "/tshirts?category=round-neck",
    ctaLabel: "",
  },
  {
    id: "card-4",
    enabled: true,
    variant: "feature",
    kicker: "01 / Tees",
    title: "Custom printed t-shirts",
    subtitle: "For teams, events and everyday brand visibility.",
    detail: "",
    image: "/images/real/tee-lifestyle.jpg",
    alt: "Team member wearing a custom printed polo t-shirt",
    href: "/tshirts",
    ctaLabel: "Shop now",
  },
  {
    id: "card-5",
    enabled: true,
    variant: "feature",
    kicker: "02 / Hoodies",
    title: "Custom printed hoodies",
    subtitle: "Heavyweight comfort with your logo front and centre.",
    detail: "",
    image: "/images/real/hoodie-lifestyle.jpg",
    alt: "Team wearing custom printed hoodies",
    href: "/hoodies",
    ctaLabel: "Shop now",
  },
];

export const DEFAULT_CORPORATE_CONFIG: CorporateConfig = {
  site: DEFAULT_CORPORATE_SITE,
  cards: DEFAULT_CORPORATE_CARDS,
};

function obj(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function str(value: unknown, fallback: string, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : fallback;
}

function bool(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

/**
 * Only allow site-relative paths and http(s) URLs. Blocks javascript:/data:
 * URLs from ever being rendered as an image source or link target.
 */
function safeUrl(value: unknown, fallback: string, max = 2000): string {
  const raw = str(value, fallback, max);
  if (!raw) return fallback;
  if (/^(https?:\/\/|\/)/i.test(raw)) return raw;
  return fallback;
}

/** The homepage starts with two hero cards; admin may add up to four total. */
export const MAX_HERO_CARDS = 4;
export const MAX_FEATURE_CARDS = 2;

function mergeCard(
  value: unknown,
  fallback: CorporateCard,
  index: number,
  id: string,
  variant: CorporateCardVariant
): CorporateCard {
  const raw = obj(value);
  return {
    id,
    enabled: bool(raw.enabled, fallback.enabled),
    variant,
    kicker: str(raw.kicker, fallback.kicker, 80),
    title: str(raw.title, fallback.title, 160),
    subtitle: str(raw.subtitle, fallback.subtitle, 300),
    detail: str(raw.detail, fallback.detail, 160),
    image: safeUrl(raw.image, fallback.image),
    alt: str(raw.alt, fallback.alt, 240),
    href: safeUrl(raw.href, fallback.href, 300),
    ctaLabel: str(raw.ctaLabel, fallback.ctaLabel, 80),
  };
}

/**
 * Merge a partial/unknown payload over the defaults. Lenient by design: a
 * malformed field falls back instead of rejecting the whole admin save.
 */
export function mergeCorporateConfig(value: unknown): CorporateConfig {
  const raw = obj(value);
  const s = obj(raw.site);
  const d = DEFAULT_CORPORATE_SITE;
  const site: CorporateSiteConfig = {
    enabled: bool(s.enabled, d.enabled),
    subdomain: str(s.subdomain, d.subdomain, 60).toLowerCase().replace(/[^a-z0-9-]/g, "") || d.subdomain,
    hostname: str(s.hostname, d.hostname, 200).toLowerCase().replace(/[^a-z0-9.-]/g, "") || d.hostname,
    name: str(s.name, d.name, 120),
    logo: safeUrl(s.logo, d.logo),
    tagline: str(s.tagline, d.tagline, 240),
    heroTitleLead: str(s.heroTitleLead, d.heroTitleLead, 120),
    heroTitleMiddle: str(s.heroTitleMiddle, d.heroTitleMiddle, 120),
    heroTitleAccent: str(s.heroTitleAccent, d.heroTitleAccent, 120),
    heroSub: str(s.heroSub, d.heroSub, 800),
    heroImage: safeUrl(s.heroImage, d.heroImage),
    ctaPrimaryLabel: str(s.ctaPrimaryLabel, d.ctaPrimaryLabel, 80),
    ctaPrimaryHref: safeUrl(s.ctaPrimaryHref, d.ctaPrimaryHref, 300),
    ctaSecondaryLabel: str(s.ctaSecondaryLabel, d.ctaSecondaryLabel, 80),
    ctaSecondaryHref: safeUrl(s.ctaSecondaryHref, d.ctaSecondaryHref, 300),
    email: str(s.email, d.email, 160),
    phoneDisplay: str(s.phoneDisplay, d.phoneDisplay, 60),
    whatsappNumber: str(s.whatsappNumber, d.whatsappNumber, 30).replace(/[^0-9]/g, "") || d.whatsappNumber,
    address: str(s.address, d.address, 300),
    instagram: safeUrl(s.instagram, d.instagram),
    facebook: safeUrl(s.facebook, d.facebook),
    footerIntro: str(s.footerIntro, d.footerIntro, 500),
  };

  const incoming = Array.isArray(raw.cards) ? raw.cards : [];
  const cards: CorporateCard[] = [];
  let heroCount = 0;
  let featureCount = 0;

  for (let index = 0; index < DEFAULT_CORPORATE_CARDS.length || index < incoming.length; index += 1) {
    const value = incoming[index];
    if (!value && index >= DEFAULT_CORPORATE_CARDS.length) break;

    const base = DEFAULT_CORPORATE_CARDS[index] ?? DEFAULT_CORPORATE_CARDS[0];
    const rawCard = obj(value);
    // A missing card keeps its bundled slot's role. An explicitly saved card
    // keeps the role the admin chose.
    const requested: CorporateCardVariant = value
      ? rawCard.variant === "feature" ? "feature" : "hero"
      : base.variant;
    const variant: CorporateCardVariant =
      requested === "hero" && heroCount >= MAX_HERO_CARDS ? "feature"
      : requested === "feature" && featureCount >= MAX_FEATURE_CARDS ? "hero"
      : requested;
    if (variant === "hero" && heroCount >= MAX_HERO_CARDS) break;
    if (variant === "feature" && featureCount >= MAX_FEATURE_CARDS) break;

    const fallback = base.variant === variant ? base : DEFAULT_CORPORATE_CARDS[variant === "hero" ? 0 : 2];
    const id = index < CORPORATE_CARD_SLOTS.length ? CORPORATE_CARD_SLOTS[index] : `${variant}-${index + 1}`;
    cards.push(mergeCard(value, fallback, index, id, variant));
    if (variant === "hero") heroCount += 1;
    else featureCount += 1;
  }

  return { site, cards };
}
