import type { Metadata } from "next";
import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { agentModules, moduleMinutes } from "@/lib/ai-agents-course";
import { aiAgentsCourse } from "@/lib/teaching-catalog";

const { title, summary, href } = aiAgentsCourse;
const description = "Learn how AI agents work and how to build, evaluate, and secure them. Each topic pairs a short narrated video with a reading and a check question.";
const lessons = agentModules.reduce((total, { videos }) => total + videos.length, 0);

export const metadata: Metadata = {
  title, description, alternates: { canonical: href },
  openGraph: { title, description, url: href },
  twitter: { card: "summary_large_image", title, description, images: ["/majid-memari.png"] },
};

export default function AiAgentsCoursePage() {
  return (
    <CoursePageFrame title={title} href={href}>
      <CourseOverview
        title={title}
        subtitle={summary}
        description={description}
        audience="Graduate students and developers who can read basic Python"
        format={`${agentModules.length} self-paced modules · ${lessons} short videos with readings`}
        facts={[{ label: "Access", value: "Free, no sign-in. Draft edition." }]}
        action={{ label: "Start with module 1", href: `${href}/${agentModules[0].slug}` }}
        outcomes={[
          "Explain what makes a system an agent, and decide when a fixed workflow is the better choice.",
          "Build agents that retrieve knowledge, use tools, keep memory, and work in teams.",
          "Evaluate agents with benchmarks, tests, and model judges, and report the results honestly.",
          "Improve agents through better context, better data, and training.",
          "Recognize attacks and accidents, and design guardrails against them.",
        ]}
        curriculum={
          <ol className="m-0 list-none divide-y divide-slate-200 p-0">
            {agentModules.map((module) => {
              const minutes = moduleMinutes(module);
              return (
                <li key={module.slug} className="py-4 first:pt-0">
                  <Link href={`${href}/${module.slug}`} className="font-semibold">{module.number}. {module.title}</Link>
                  <span className="ml-2 text-sm text-slate-600">{module.videos.length} videos{minutes > 0 && `, ${minutes} min`}</span>
                  <p className="mt-1 text-sm text-slate-700">{module.intro}</p>
                </li>
              );
            })}
          </ol>
        }
        resources={
          <div className="space-y-3">
            <p>Every topic ends with the papers and articles behind it.</p>
            <p>The topic outline follows the public schedule of <a href="https://cs329z.stanford.edu/">Stanford CS329Z, Engineering AI Agents</a> (Fall 2026), taught by Diyi Yang, Michael Ryan and John Yang. The narration and visuals here are original. This course is not affiliated with or endorsed by Stanford.</p>
            <p>The videos are narrated with a synthetic version of Majid Memari’s voice.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
