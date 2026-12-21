import data from "@/content/ai-agents-course.json";

export type AgentLesson = {
  id: string;
  file: string;
  title: string;
  seconds: number | null;
  intro: string;
  sections: { title: string; text: string }[];
  takeaway: string;
  quiz: { question: string; answer: string } | null;
  sources: string[];
};

export type AgentModule = {
  number: number;
  slug: string;
  title: string;
  intro: string;
  credit: string;
  videos: AgentLesson[];
};

export const agentModules = data as AgentModule[];

/** Public folder that holds <module>/<lesson>.mp4. Empty until the videos are uploaded. */
export const AI_AGENTS_VIDEO_BASE = "";

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export const moduleMinutes = (module: AgentModule) =>
  Math.round(module.videos.reduce((total, video) => total + (video.seconds ?? 0), 0) / 60);
