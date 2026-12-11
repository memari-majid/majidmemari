import type { MetadataRoute } from "next";
import { lessonPath, lessons as hciLessons, readingGuidePath } from "@/lib/hci/course";
import { weeks as businessPmWeeks, lessonPath as businessPmLessonPath } from "@/lib/business-ai-product-management";
import { teachingLinks } from "@/lib/teaching-catalog";
import { analyticsDocuments } from "@/lib/business-analytics";
import { INDEXABLE_PATHS, absoluteUrl } from "@/lib/seo";

import { base as fdeBase, lessons as fdeLessons } from "@/lib/fde-course";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const readerPaths = analyticsDocuments
    .filter(
      ({ sourcePath }) =>
        sourcePath !== "README.md" && sourcePath !== "learning/ROADMAP.md",
    )
    .map(({ href }) => href);
  return [
    ...INDEXABLE_PATHS,
    ...readerPaths,
    ...teachingLinks.map(({ href }) => href),
    ...businessPmWeeks.map(({ slug }) => businessPmLessonPath(slug)),
    readingGuidePath,
    ...hciLessons.map(({ slug }) => lessonPath(slug)),
    ...fdeLessons.map(({ id }) => fdeBase + "/" + id),
    fdeBase + "/capstone",
    fdeBase + "/inventory",
  ].map((path, i) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : Math.max(0.5, 0.8 - i * 0.05),
  }));
}
