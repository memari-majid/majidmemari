import type { Metadata } from "next";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";

const companionPath = "/teaching/agentic-llm";
const overviewPath = `${companionPath}/overview`;
const title = "Building Agentic AI Applications with LLMs";
const description =
  "Explore the lab sequence for NVIDIA’s Deep Learning Institute workshop and open Dr. Majid Memari’s companion for notebook questions and troubleshooting.";
const nvidiaCourse =
  "https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+C-FX-25+V1";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: overviewPath },
  openGraph: { title: `${title} | Majid Memari`, description, url: overviewPath },
};

const topics = [
  {
    title: "Start with simple agents",
    description: "Build a chat chain, track state, and work with a dataset that exceeds the context window.",
  },
  {
    title: "Structure responses and call tools",
    description: "Constrain outputs with schemas and practice passing arguments to functions.",
  },
  {
    title: "Route a workflow with LangGraph",
    description: "Model state and branches, then trace a workflow that routes between personas.",
  },
  {
    title: "Retrieve evidence for an answer",
    description: "Search for passages, rerank them for relevance, and compose an answer with citations.",
  },
];

export default function AgenticLlmOverviewPage() {
  return (
    <CoursePageFrame title={title} href={overviewPath}>
      <CourseOverview
        title={title}
        description={description}
        audience="Workshop participants working through the LLM agent labs"
        format="Instructor-led workshop with an online companion"
        facts={[
          { label: "Duration", value: "8 hours" },
        ]}
        action={{ label: "Open the workshop companion", href: companionPath }}
        outcomes={[
          "Track state in a chat workflow and manage context limits.",
          "Return structured outputs and call tools with defined arguments.",
          "Route an agent workflow with LangGraph.",
          "Retrieve and rank sources to support an answer.",
        ]}
        curriculum={
          <ol className="list-decimal space-y-3 pl-5">
            {topics.map((topic) => (
              <li key={topic.title}>
                <strong className="font-semibold text-slate-900">{topic.title}.</strong>{" "}
                {topic.description}
              </li>
            ))}
          </ol>
        }
        resources={
          <div className="space-y-3">
            <p>
              Use the workshop companion for questions about notebook steps,
              environment errors, or a TODO. If your instructor gives you a
              workshop code, enter it in the companion.
            </p>
            <a
              href={nvidiaCourse}
              className="font-semibold text-teal-800 underline underline-offset-4"
            >
              View the official NVIDIA course details
            </a>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
