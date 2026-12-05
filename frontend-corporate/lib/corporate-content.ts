/**
 * Server-side loader for the admin-managed corporate configuration.
 *
 * The retail admin saves to the shared backend at /api/corporate-config. The
 * corporate app reads it on every request (no-store) so admin edits show up on
 * the next page load. If the backend is unavailable (e.g. during a build with
 * no backend running), the bundled site copy is used instead.
 */

import { CORPORATE } from "./site";

export type CorporateCardVariant = "hero" | "feature";

export type CorporateCard = {
  id: string;
  enabled: boolean;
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

export type CorporateSite = {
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

export type CorporateConfig = { site: CorporateSite; cards: CorporateCard[] };

export const DEFAULT_SITE: CorporateSite = {
  enabled: true,
  subdomain: "corporate",
  hostname: "corporate.pangoapparels.com",
  name: CORPORATE.name,
  logo: CORPORATE.logo,
  tagline: CORPORATE.tagline,
  heroTitleLead: CORPORATE.heroTitleLead,
  heroTitleMiddle: CORPORATE.heroTitleMiddle,
  heroTitleAccent: CORPORATE.heroTitleAccent,
  heroSub: "Custom printed t-shirts and hoodies for teams that want to look the part. Upload your logo, preview it instantly and we'll handle the rest.",
  heroImage: "/images/real/hero-team.jpg",
  ctaPrimaryLabel: "Customize Your Hoodie",
  ctaPrimaryHref: "/hoodies",
  ctaSecondaryLabel: "Shop Collection",
  ctaSecondaryHref: "/tshirts",
  email: CORPORATE.email,
  phoneDisplay: CORPORATE.phoneDisplay,
  whatsappNumber: CORPORATE.whatsappNumber,
  address: CORPORATE.address,
  instagram: CORPORATE.instagram,
  facebook: CORPORATE.facebook,
  footerIntro: "Custom printed t-shirts and hoodies for teams that want to look the part. Made in India, delivered everywhere.",
};

const DEFAULT_CARDS: CorporateCard[] = [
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

export const FALLBACK_CORPORATE_CONFIG: CorporateConfig = {
  site: DEFAULT_SITE,
  cards: DEFAULT_CARDS,
};

export async function getCorporateConfig(): Promise<CorporateConfig> {
  const backend = process.env.BACKEND_URL ?? "http://127.0.0.1:4100";
  try {
    const response = await fetch(`${backend}/api/corporate-config`, {
      cache: "no-store",
    });
    if (!response.ok) return FALLBACK_CORPORATE_CONFIG;
    const data = (await response.json()) as Partial<CorporateConfig> | null;
    if (!data?.site || !Array.isArray(data.cards) || data.cards.length !== 4) {
      return FALLBACK_CORPORATE_CONFIG;
    }
    return {
      site: { ...DEFAULT_SITE, ...data.site },
      cards: data.cards.map((card, index) => ({
        ...DEFAULT_CARDS[index],
        ...card,
      })),
    };
  } catch {
    return FALLBACK_CORPORATE_CONFIG;
  }
}

/** WhatsApp deep link built from the admin-managed number. */
export function whatsappHref(site: CorporateSite, message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
