import type { Metadata } from "next";
import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import coreReferences from "@/content/ai-agents-core-references.json";
import { moduleStory, runningCase } from "@/lib/ai-agents-storyline";
import { CourseMap } from "./CourseMap";
import { aiAgentsCourse } from "@/lib/teaching-catalog";
import {
  aiAgentsCover, aiAgentsModules, courseJsonLd, moduleHref, moduleMinutes, splitReference, totalHours, totalVideos,
} from "@/lib/ai-agents-course";

const { title, summary, href } = aiAgentsCourse;
const description =
  "This course studies language model agents as engineered systems. It covers the agent loop and its components, the language model at its core, retrieval and tool use, frameworks and design patterns, memory, multi-agent coordination, optimization of prompts and weights, the construction of environments, data and benchmarks, grading with tests and model judges, coding agents, safety under accidents and attacks, and proactive agents. Each lesson pairs a recorded lecture with written notes: definitions, numbered equations, a worked example, an exercise and references.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: href },
  keywords: ["AI agents course", "agentic AI", "LLM agents", "RAG", "tool use", "MCP",
    "multi-agent systems", "LLM evaluation", "LLM as a judge", "coding agents", "AI safety", "prompt injection"],
  openGraph: { title: `${title}: an AI agents course`, description, url: href, type: "website", images: [{ url: aiAgentsCover, width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", title, description, images: [aiAgentsCover] },
};

export default function AiAgentsOverview() {
  const first = aiAgentsModules[0];
  return (
    <CoursePageFrame title={title} href={href}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd()) }} />
      <CourseOverview
        title={title}
        subtitle={summary}
        description={description}
        audience="Developers, students and technical professionals who use language models and want to build agents"
        format={`Self-paced · ${aiAgentsModules.length} modules · ${totalVideos} lectures with written notes · about ${Math.round(totalHours * 2) / 2} hours of recorded lecture`}
        facts={[{ label: "Instructor", value: "Majid Memari, Ph.D. (Computer Science)" }, { label: "Prerequisites", value: "Programming in Python; introductory probability; working familiarity with language models" }]}
        action={{ label: "Begin Module 1", href: moduleHref(first) }}
        outcomes={[
          "Explain what makes a system an agent, and choose between a workflow and an autonomous agent for a task.",
          "Build agents from retrieval, tools, memory and planning patterns, and compare frameworks and multi-agent designs.",
          "Improve agents through prompt optimization, better training data and careful selection of tasks and trajectories.",
          "Design benchmarks and graders, including model judges, and report results you can trust.",
          "Identify safety risks such as prompt injection, and design proactive agents that respect users' attention and privacy.",
        ]}
        curriculum={
          <div className="space-y-5">
            <p>The course follows one path in six stages. Each stage answers a question about how an agent is built or judged, and each module answers one part of it. Each stage relies on the capabilities and evidence established in the stages before it.</p>
            <CourseMap />
            <p className="rounded-md border-l-4 border-teal-700 bg-[#e7efeb] p-4"><strong>Running case study.</strong> {runningCase}</p>
            <p>Each lesson consists of a recorded lecture and written notes. The notes do not repeat the lecture: they give definitions, equations, a worked example on the running case, an exercise with a solution, common errors and references. Lessons are numbered by module (for example, Lesson 3.2) and can be studied independently.</p>
            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {aiAgentsModules.map((m) => (
                <li key={m.slug} className="py-3">
                  <Link href={moduleHref(m)} className="font-semibold">{m.number}. {m.title}</Link>
                  <span className="block text-sm text-slate-700">{moduleStory[m.number].question}</span>
                  <span className="block text-sm text-slate-600">
                    {m.videos.length} lessons · {Math.round(moduleMinutes(m))} min of lecture
                  </span>
                </li>
              ))}
            </ol>
          </div>
        }
        resources={
          <div className="space-y-3">
            <p>Each lesson lists its own references. The works below are the core sources for the course as a whole.</p>
            <ol className="list-decimal space-y-1 pl-5 text-[0.95rem]">
              {coreReferences.map((r) => {
                const { text, url } = splitReference(r);
                return <li key={r}>{text} {url && <a href={url} className="break-all">{url}</a>}</li>;
              })}
            </ol>
            <p>The topic sequence follows the public lecture series <a href="https://cs329z.stanford.edu/">Engineering AI Agents (CS329Z)</a> at Stanford. Lectures, examples, notes and figures here are original, and this course is not affiliated with or endorsed by Stanford.</p>
            <p>The recorded lectures are also available, in course order, as a <a href="https://www.youtube.com/playlist?list=PLMvpUhM4szxs">YouTube playlist</a>.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
