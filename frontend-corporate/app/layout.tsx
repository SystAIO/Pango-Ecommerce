import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { CORPORATE } from "@/lib/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3101"),
  title: {
    default: `${CORPORATE.name} — ${CORPORATE.tagline}`,
    template: `%s | ${CORPORATE.name}`,
  },
  description:
    "Customized printed t-shirts and hoodies with your company logo. Print-on-demand corporate merchandise, made in India and delivered pan-India.",
  keywords: [
    "customized t-shirts",
    "customized hoodies",
    "corporate gifts",
    "company logo merchandise",
    "print on demand India",
  ],
  openGraph: {
    title: `${CORPORATE.name} — ${CORPORATE.tagline}`,
    description: "Customized printed t-shirts and hoodies with your company logo.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/pango-logo.png", alt: CORPORATE.name }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
