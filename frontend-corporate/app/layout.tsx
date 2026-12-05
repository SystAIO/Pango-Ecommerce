import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { CORPORATE } from "@/lib/site";
import AuthProvider from "./context/AuthContext";
import CartProvider from "./components/cart/CartContext";
import CartDrawer from "./components/cart/CartDrawer";
import CartFloatingBar from "./components/cart/CartFloatingBar";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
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
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full">
        <AuthProvider>
          <CartProvider>
            {children}
            <CartFloatingBar />
            <CartDrawer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
