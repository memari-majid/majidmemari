import type { MetadataRoute } from "next";
import { teachingLinks } from "@/lib/teaching-catalog";
import { aiAgentsModules, moduleHref } from "@/lib/ai-agents-course";
import { aiEvalsModules, moduleHref as evalsModuleHref } from "@/lib/ai-evals-course";
import { measurementParts, partHref } from "@/lib/ai-measurement-course";
import { INDEXABLE_PATHS, absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [...INDEXABLE_PATHS, ...teachingLinks.map(({ href }) => href), ...aiAgentsModules.map(moduleHref), ...aiEvalsModules.map(evalsModuleHref), ...measurementParts.map(partHref)].map((path, i) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : Math.max(0.5, 0.8 - i * 0.05),
  }));
}
