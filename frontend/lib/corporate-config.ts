/**
 * Corporate subdomain settings, mirrored from backend/lib/corporate-config.ts.
 * The backend is authoritative: the admin editor loads and saves through
 * /api/corporate-config. These defaults are only the offline fallback.
 */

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

export type CorporateSiteConfig = {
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
