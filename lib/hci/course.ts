import type { Metadata } from "next";
import { hciCourse } from "@/lib/teaching-catalog";
import { foundations } from "./foundations";
import { researchDesign } from "./research-design";
import { evaluation } from "./evaluation";

export const lessons = [...foundations, ...researchDesign, ...evaluation];
export const readingGuidePath = hciCourse.href + "/readings";

const phaseStarts = [
  { title: "Understand the person", slug: "01" },
  { title: "Research the problem", slug: "06" },
  { title: "Prototype and test", slug: "09" },
  { title: "Revise and defend", slug: "12" },
];

export const phases = phaseStarts.map((phase, index) => {
  const start = lessons.findIndex((lesson) => lesson.slug === phase.slug);
  const next = phaseStarts[index + 1];
  const end = next ? lessons.findIndex((lesson) => lesson.slug === next.slug) : lessons.length;
  return { ...phase, lessons: lessons.slice(start, end) };
});

export function weekLabel(slug: string) {
  return slug === "finals" ? "Finals" : "Week " + Number(slug);
}

export function lessonPath(slug: string) {
  return hciCourse.href + "/" + slug;
}

export function readerMetadata(title: string, description: string, path: string): Metadata {
  const pageTitle = title + " · CS 3410";
  return {
    title: pageTitle,
    description,
    alternates: { canonical: path },
    openGraph: { title: pageTitle, description, url: path },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: ["/majid-memari.png"],
    },
  };
}
