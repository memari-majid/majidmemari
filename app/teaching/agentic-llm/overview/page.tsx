import type { Metadata } from "next";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";

const companionPath = "/teaching/agentic-llm";
const overviewPath = `${companionPath}/overview`;
const title = "Building Agentic AI Applications with LLMs";
const description =
  "Preview an instructor-led NVIDIA Deep Learning Institute workshop on agent workflows, tool use, and retrieval. Try a short routing decision from the perspective of a workflow designer.";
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
        audience="Developers exploring agent workflows with large language models"
        format="Instructor-led workshop"
        facts={[
          { label: "Duration", value: "8 hours" },
        ]}
        action={{ label: "Try the routing example", href: "#routing-example" }}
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
            <section id="routing-example" aria-labelledby="routing-heading" className="scroll-mt-24 space-y-2">
              <h3 id="routing-heading">A shipment with two tracking numbers</h3>
              <p>A customer asks “Where is my order?” The lookup tool finds two shipments for the same purchase. One has arrived and the other is still in transit. What should the agent do before giving the customer a delivery date?</p>
              <details>
                <summary className="cursor-pointer py-2 font-semibold">Compare your routing decision</summary>
                <p>Show the status of each shipment using its own tracking record. If the customer wants a date for one item, ask which item they mean and look up that shipment. A date without the matching item and tracking record could describe the wrong delivery.</p>
              </details>
            </section>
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
