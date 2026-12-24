import type { NextConfig } from "next";
import path from "node:path";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.nrinnovative.com"
).replace(/\/+$/, "");

const isProduction = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    // On the production deployment, send every *.vercel.app visit to the
    // custom domain so Google indexes only www.nrinnovative.com.
    // Preview deployments keep working on their vercel.app URLs.
    if (!isProduction) return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
    ];
  },
  async headers() {
    // Safety net: never let any vercel.app URL get indexed.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
