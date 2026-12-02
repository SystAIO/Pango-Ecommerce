import type { NextConfig } from "next";

/**
 * Corporate subdomain app. It has its own port (3101) but shares the same
 * backend as the retail store: browser-side /api/* calls are rewritten to
 * BACKEND_URL server-side, so cookies stay same-origin on this hostname.
 */
const BACKEND_URL = process.env.BACKEND_URL ?? "http://127.0.0.1:4100";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` }];
  },
};

export default nextConfig;
