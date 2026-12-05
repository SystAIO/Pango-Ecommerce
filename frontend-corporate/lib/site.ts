/**
 * Identity for the corporate subdomain.
 *
 * Pango's own visual language (navy + orange, card-based) for the corporate
 * storefront, using the Pango logo and contact details.
 * Edit the values here rather than hunting through components.
 */
export const CORPORATE = {
  name: "Pango Corporate",
  /** The logo rendered in the navbar/footer — the Pango wordmark (whitespace cropped). */
  logo: "/pango-logo-crop.png",
  logoCircle: "/pango-logo-circle.png",

  tagline: "Your brand, worn by your team.",
  heroTitleLead: "Your Logo.",
  heroTitleMiddle: "On Your",
  heroTitleAccent: "Hoodies.",
  heroSub: "We print, pack and deliver for you. Minimum order just 2 pcs.",

  // Contact details are shared with the retail store (see frontend/lib/site.ts).
  email: "enquiry@pangoapparels.com",
  phoneDisplay: "+91 8877729992",
  whatsappNumber: "918877729992",
  address: "Godhar power house, Dhanbad, Jharkhand 826001",
  instagram: "https://www.instagram.com/pangoapparels?dmpr=MW1kMHAyeGxxYXl3NQ%3D%3D&utm_source=qr",
  facebook: "https://www.facebook.com/share/153Ha4Ydf7K/?mibextid=wwXIfr",

  /**
   * Founder block copy for Pango. The "about" button was intentionally removed
   * from this section (only "Talk to us" remains).
   */
  founder: {
    name: "Harsh Vardhan Agrawal",
    role: "Founder & CEO, Pango Apparels · Dhanbad, Jharkhand",
    badge: "Built for Indian teams",
    image: "/images/real/founder.jpg",
    paragraphs: [
      "Hi, I'm Harsh Vardhan Agrawal, Founder & CEO of Pango Apparels.",
      "I started Pango Apparels with a simple idea — to make customization easy and accessible. What began with everyday winterwear has today grown into a brand offering customized corporate merchandise with your company logo to businesses across India.",
      "For me, Pango Apparels is more than just printing a logo. It's about helping businesses showcase their brand through products their teams and customers can proudly use.",
      "With every order, we continue to learn, improve, and build with the same focus — quality products, reliable service, and easy customization.",
    ],
    quote:
      "Our goal is simple — to make it the first name businesses think of when they want to see their logo on a product.",
  },
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${CORPORATE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
