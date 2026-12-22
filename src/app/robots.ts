import type { MetadataRoute } from "next";

// Keeps the unfinished site out of search engines. Change at launch (Phase 10).
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
