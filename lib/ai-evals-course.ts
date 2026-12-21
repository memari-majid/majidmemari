import course from "@/content/ai-evals-course.json";
import videoMap from "@/content/ai-evals-videos.json";
import { SITE_URL } from "@/lib/site";

// Text fields hold escaped HTML with inline MathML, produced by the course exporter.
export type VideoNotes = {
  summary: string;
  terms: { term: string; def: string }[];
  formulas: { label: string; note: string; mathml: string }[];
  example: { title: string; setup: string; steps: string[]; result: string } | null;
  exercise: { q: string; a: string } | null;
  pitfalls: string[];
  connects: string;
};

export type CourseVideo = {
  id: string;
  title: string;
  intro: string;
  sections: { title: string; text: string }[];
  takeaway: string;
  check: { question: string; answer: string } | null;
  notes: VideoNotes;
  readings: string[];
  words: number;
};

export type CourseModule = {
  number: number;
  slug: string;
  title: string;
  intro: string;
  source_note: string;
  videos: CourseVideo[];
};

/** YouTube video id (unlisted is fine) and the real duration in seconds. */
export type VideoFile = { youtube: string; seconds?: number; uploaded?: string };

export const aiEvalsModules = (course as { modules: CourseModule[] }).modules;
const files = videoMap as Record<string, VideoFile>;

export const aiEvalsHref = "/teaching/ai-evals";

export function moduleHref(m: CourseModule) {
  return `${aiEvalsHref}/${m.slug}`;
}

export function findModule(slug: string) {
  return aiEvalsModules.find((m) => m.slug === slug);
}

export function videoFile(id: string): VideoFile | undefined {
  return files[id];
}

/** Minutes for a video: real duration when uploaded, else an estimate from the narration length. */
export function videoMinutes(v: CourseVideo) {
  const s = files[v.id]?.seconds;
  return s ? s / 60 : v.words / 150;
}

export function moduleMinutes(m: CourseModule) {
  return m.videos.reduce((t, v) => t + videoMinutes(v), 0);
}

export const totalVideos = aiEvalsModules.reduce((t, m) => t + m.videos.length, 0);
export const totalHours = aiEvalsModules.reduce((t, m) => t + moduleMinutes(m), 0) / 60;

/** Turn a plain reference string into text plus an optional trailing https link. */
export function splitReference(ref: string) {
  const m = ref.match(/^(.*?)(https:\/\/\S+?)\.?$/);
  return m ? { text: m[1].trim(), url: m[2] } : { text: ref, url: undefined };
}

export const aiEvalsCover = "/ai-evals/cover.jpg";
export const aiEvalsInstructor =
  "Dr. Majid Memari holds a Ph.D. in Computer Science and has about 10 years of experience in AI. He is an NVIDIA Deep Learning Institute Certified Instructor and was selected for the 2026 AI Utah 100.";

const provider = { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Dr. Majid Memari", url: SITE_URL };

/** schema.org Course for the overview page. */
export function courseJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${SITE_URL}${aiEvalsHref}#course`,
    name: "Evaluating AI Systems",
    description:
      "A self-paced video course on evaluating AI systems you can trust: measurement and validity, statistics, benchmarks, human evaluation, LLM-as-a-judge, RAG and agent evaluation, truthfulness and calibration, fairness, robustness and red teaming, privacy, transparency, governance and evals in production.",
    url: `${SITE_URL}${aiEvalsHref}`,
    image: `${SITE_URL}${aiEvalsCover}`,
    inLanguage: "en",
    isAccessibleForFree: true,
    educationalLevel: "Advanced",
    teaches: aiEvalsModules.map((m) => m.title),
    provider,
    instructor: provider,
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: `PT${Math.round(totalHours)}H`,
      instructor: provider,
    },
    hasPart: aiEvalsModules.map((m) => ({ "@type": "Course", name: m.title, url: `${SITE_URL}${moduleHref(m)}`, description: m.intro, provider })),
  };
}

function isoDuration(sec: number) {
  return `PT${Math.floor(sec / 60)}M${sec % 60}S`;
}

/** schema.org VideoObjects for the uploaded videos on a module page. */
export function moduleJsonLd(m: CourseModule) {
  const videos = m.videos.flatMap((v) => {
    const f = files[v.id];
    if (!f) return [];
    return [{
      "@type": "VideoObject",
      name: v.title,
      description: `${v.intro} ${v.takeaway}`.slice(0, 1000),
      thumbnailUrl: [`https://i.ytimg.com/vi/${f.youtube}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${f.youtube}/hqdefault.jpg`],
      uploadDate: f.uploaded ?? "2026-12-21",
      ...(f.seconds ? { duration: isoDuration(f.seconds) } : {}),
      embedUrl: `https://www.youtube.com/embed/${f.youtube}`,
      contentUrl: `https://www.youtube.com/watch?v=${f.youtube}`,
      url: `${SITE_URL}${moduleHref(m)}#${v.id}`,
      inLanguage: "en",
      isAccessibleForFree: true,
      creator: provider,
    }];
  });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course", name: m.title, description: m.intro, url: `${SITE_URL}${moduleHref(m)}`, provider,
        isPartOf: { "@id": `${SITE_URL}${aiEvalsHref}#course` },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", instructor: provider },
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Teaching", item: `${SITE_URL}/teaching` },
          { "@type": "ListItem", position: 2, name: "Evaluating AI Systems", item: `${SITE_URL}${aiEvalsHref}` },
          { "@type": "ListItem", position: 3, name: m.title, item: `${SITE_URL}${moduleHref(m)}` },
        ],
      },
      ...videos,
    ],
  };
}
