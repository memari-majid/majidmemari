import course from "@/content/ai-measurement-course.json";
import { SITE_URL } from "@/lib/site";
import { aiMeasurementCourse } from "@/lib/teaching-catalog";

export type MeasurementLesson = {
  id: string;
  title: string;
  youtube: string;
  summary: string;
  terms: string[];
  /** html holds inline tags only (sub, sup, em, b), written by the course exporter. */
  notes: { title: string; html: string }[];
  question: string;
  takeaway: string;
  references: string[];
};

export type RegionId = "model" | "trust" | "use";

export type MeasurementPart = {
  number: number;
  slug: string;
  title: string;
  region: RegionId;
  question: string;
  intro: string;
  leadsTo: string;
  lessons: MeasurementLesson[];
};

export const measurementParts = course.parts as MeasurementPart[];
export const measurementPlaylist = `https://www.youtube.com/playlist?list=${course.playlist}`;
export const measurementCover = "/ai-measurement/cover.jpg";
export const totalLessons = measurementParts.reduce((t, p) => t + p.lessons.length, 0);

export const regions: { id: RegionId; name: string; question: string }[] = [
  { id: "model", name: "Model the scores", question: "What hidden ability could produce these answers?" },
  { id: "trust", name: "Trust the scores", question: "Is the number stable, and does it mean what we think?" },
  { id: "use", name: "Use the scores", question: "What changes once people act on the number?" },
];

export function partHref(p: MeasurementPart) {
  return `${aiMeasurementCourse.href}/${p.slug}`;
}

export function findPart(slug: string) {
  return measurementParts.find((p) => p.slug === slug);
}

/** Turn a reference into text plus a link, when it names an arXiv paper or the course textbook. */
export function referenceLink(ref: string) {
  const arxiv = ref.match(/arXiv:(\d{4}\.\d{4,5})/);
  if (arxiv) return `https://arxiv.org/abs/${arxiv[1]}`;
  return ref.includes("aimsbook.org") ? "https://aimsbook.org" : undefined;
}

const provider = { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Dr. Majid Memari", url: SITE_URL };
const courseId = `${SITE_URL}${aiMeasurementCourse.href}#course`;

/** schema.org Course for the overview page. */
export function courseJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": courseId,
    name: aiMeasurementCourse.title,
    description: aiMeasurementCourse.summary,
    url: `${SITE_URL}${aiMeasurementCourse.href}`,
    image: `${SITE_URL}${measurementCover}`,
    inLanguage: "en",
    educationalLevel: "Advanced",
    teaches: measurementParts.map((p) => p.title),
    provider,
    instructor: provider,
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "PT2H30M", instructor: provider },
    hasPart: measurementParts.map((p) => ({ "@type": "Course", name: p.title, url: `${SITE_URL}${partHref(p)}`, description: p.intro, provider })),
  };
}

/** schema.org breadcrumb and videos for one part. */
export function partJsonLd(p: MeasurementPart) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Teaching", item: `${SITE_URL}/teaching` },
          { "@type": "ListItem", position: 2, name: aiMeasurementCourse.title, item: `${SITE_URL}${aiMeasurementCourse.href}` },
          { "@type": "ListItem", position: 3, name: p.title, item: `${SITE_URL}${partHref(p)}` },
        ],
      },
      ...p.lessons.map((v) => ({
        "@type": "VideoObject",
        name: v.title,
        description: v.summary,
        thumbnailUrl: [`https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`],
        uploadDate: "2026-12-24",
        embedUrl: `https://www.youtube.com/embed/${v.youtube}`,
        url: `${SITE_URL}${partHref(p)}#${v.id}`,
        inLanguage: "en",
        isPartOf: { "@id": courseId },
        creator: provider,
      })),
    ],
  };
}
