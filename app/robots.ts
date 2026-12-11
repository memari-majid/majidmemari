import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/teaching/agentic-llm/overview"],
      disallow: "/teaching/agentic-llm",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
