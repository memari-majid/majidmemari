import course from "@/content/ai-agents-course.json";
import videoMap from "@/content/ai-agents-videos.json";

export type CourseVideo = {
  id: string;
  title: string;
  intro: string;
  sections: { title: string; text: string }[];
  takeaway: string;
  check: { question: string; answer: string } | null;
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
export type VideoFile = { youtube: string; seconds?: number };

export const aiAgentsModules = (course as { modules: CourseModule[] }).modules;
const files = videoMap as Record<string, VideoFile>;

export const aiAgentsHref = "/teaching/ai-agents";

export function moduleHref(m: CourseModule) {
  return `${aiAgentsHref}/${m.slug}`;
}

export function findModule(slug: string) {
  return aiAgentsModules.find((m) => m.slug === slug);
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

export const totalVideos = aiAgentsModules.reduce((t, m) => t + m.videos.length, 0);
export const totalHours = aiAgentsModules.reduce((t, m) => t + moduleMinutes(m), 0) / 60;

/** Turn a plain reference string into text plus an optional trailing https link. */
export function splitReference(ref: string) {
  const m = ref.match(/^(.*?)(https:\/\/\S+?)\.?$/);
  return m ? { text: m[1].trim(), url: m[2] } : { text: ref, url: undefined };
}
