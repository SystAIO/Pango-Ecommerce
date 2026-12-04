import type { NextConfig } from "next";

/**
 * Corporate subdomain app. It has its own port (3101) but shares the same
 * backend as the retail store: browser-side /api/* calls are rewritten to
 * BACKEND_URL server-side, so cookies stay same-origin on this hostname.
 */
const BACKEND_URL = process.env.BACKEND_URL ?? "http://127.0.0.1:4100";

// Admin-edited card images are uploaded through /api/upload. When local disk
// storage is active those URLs point at the main domain, so next/image must
// allow it (plus R2/Cloudinary when those are configured later).
const r2Public =
  process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? process.env.R2_PUBLIC_URL ?? "";
let r2Hostname = "";
try {
  if (r2Public) r2Hostname = new URL(r2Public).hostname;
} catch {
  r2Hostname = r2Public.replace(/^https?:\/\//, "").split("/")[0];
}

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      ...(r2Hostname ? [{ hostname: r2Hostname }] : []),
      { hostname: "pangoapparels.com" },
      { hostname: "www.pangoapparels.com" },
      { hostname: "corporate.pangoapparels.com" },
      { hostname: "res.cloudinary.com" },
    ],
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` }];
  },
};

export default nextConfig;
