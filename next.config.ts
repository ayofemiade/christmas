import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The story used to open on its own page.
  redirects: async () => [{ source: "/story", destination: "/", permanent: false }],
  // The number in the path changes whenever the pictures do, so browsers may keep them.
  headers: async () => [
    // Private message pages: never indexed, never cached by others, and the address never passed on.
    ...["/m", "/send", "/yours", "/take-back"].map((source) => ({
      source,
      headers: [
        { key: "X-Robots-Tag", value: "noindex, nofollow" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "Cache-Control", value: "private, no-store" },
      ],
    })),
    {
      source: "/pictures/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
  ],
};

export default nextConfig;
