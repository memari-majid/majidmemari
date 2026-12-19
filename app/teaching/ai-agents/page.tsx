import type { Metadata } from "next";
import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { aiAgentsCourse } from "@/lib/teaching-catalog";
import {
  aiAgentsCover, aiAgentsInstructor, aiAgentsModules, courseJsonLd, moduleHref, moduleMinutes, totalHours, totalVideos,
} from "@/lib/ai-agents-course";

const { title, summary, href } = aiAgentsCourse;
const description =
  "A free course by Dr. Majid Memari (Ph.D. in Computer Science). Learn how AI agents work, from language models, retrieval and tools to memory, multi-agent systems, evaluation and safety. Each module pairs short narrated videos with a reading you can study at your own pace.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: href },
  keywords: ["AI agents course", "free AI agents course", "agentic AI", "LLM agents", "RAG", "tool use", "MCP",
    "multi-agent systems", "LLM evaluation", "LLM as a judge", "coding agents", "AI safety", "prompt injection"],
  openGraph: { title: `${title}: free AI agents course`, description, url: href, type: "website", images: [{ url: aiAgentsCover, width: 1280, height: 720 }] },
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
        format={`Self-paced · ${aiAgentsModules.length} modules · ${totalVideos} videos · about ${Math.round(totalHours * 2) / 2} hours of video`}
        facts={[{ label: "Instructor", value: "Dr. Majid Memari, Ph.D. in Computer Science, about 10 years in AI" }, { label: "Cost", value: "Free, no sign-in" }, { label: "Prerequisites", value: "Basic Python and some familiarity with chat models" }]}
        action={{ label: "Start the first module", href: moduleHref(first) }}
        outcomes={[
          "Explain what makes a system an agent, and choose between a workflow and an autonomous agent for a task.",
          "Build agents from retrieval, tools, memory and planning patterns, and compare frameworks and multi-agent designs.",
          "Improve agents through prompt optimization, better training data and careful selection of tasks and trajectories.",
          "Design benchmarks and graders, including model judges, and report results you can trust.",
          "Identify safety risks such as prompt injection, and design proactive agents that respect users' attention and privacy.",
        ]}
        curriculum={
          <div className="space-y-5">
            <p>Each module opens with a short introduction, then alternates video and reading. Every video stands on its own and ends with a key takeaway and a check question, so you can skip around or revisit a single topic.</p>
            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {aiAgentsModules.map((m) => (
                <li key={m.slug} className="py-3">
                  <Link href={moduleHref(m)} className="font-semibold">{m.number}. {m.title}</Link>
                  <span className="block text-sm text-slate-600">
                    {m.videos.length} videos · about {Math.round(moduleMinutes(m))} min
                  </span>
                </li>
              ))}
            </ol>
          </div>
        }
        resources={
          <div className="space-y-3">
            <p>Prefer YouTube? Watch every video in order in the <a href="https://www.youtube.com/playlist?list=PLMvpUhM4szxs">Engineering AI Agents playlist</a>.</p>
            <p><strong>About the instructor.</strong> {aiAgentsInstructor} <a href="/about">More about Majid</a>.</p>
            <p>The topic sequence follows the public lecture series <a href="https://cs329z.stanford.edu/">Engineering AI Agents (CS329Z)</a> at Stanford. The narration, visuals and readings here are original, and this course is not affiliated with or endorsed by Stanford.</p>
            <p>Lilian Weng’s <a href="https://lilianweng.github.io/posts/2023-06-23-agent/">LLM Powered Autonomous Agents</a> is a good free overview to read alongside the first modules. Each module page lists the papers behind every video.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
