import type { MetadataRoute } from "next";

// Open at launch, 23 December 2026. Private message pages and the API stay out of search engines.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/m", "/take-back", "/yours"],
    },
  };
}
