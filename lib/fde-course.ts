import course from "@/content/fde/lessons.json";

export const base = "/teaching/fde";
export const courseTitle =
  "Forward Deployed Engineering: From Discovery to Deployment";
export const description =
  "A free, self-paced FDE course with twelve lessons, a runnable Python lab, and a capstone on taking a customer workflow from discovery to handoff.";
export const coaching =
  "https://www.joinleland.com/majid-memari/ai-ml-engineering";
export const source =
  "https://github.com/memari-majid/majidmemari/tree/main/docs/fde";
export const lessons = course.map((lesson, index) => ({
  ...lesson,
  id: String(index + 1).padStart(2, "0"),
}));

export function courseMetadata(title: string, summary: string, path: string) {
  return {
    title,
    description: summary,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: summary,
      url: path,
      type: "website" as const,
    },
    twitter: { card: "summary" as const, title, description: summary },
  };
}
