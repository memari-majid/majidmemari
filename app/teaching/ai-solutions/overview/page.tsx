import type { Metadata } from "next";
import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";

const coursePath = "/teaching/ai-solutions";
const overviewPath = `${coursePath}/overview`;
const title = "AI Solution Studio";
const description =
  "A self-paced course on finding a real need, building a useful AI solution, testing it with users, and preparing it for real use.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: overviewPath },
  openGraph: { title: `${title} | Majid Memari`, description, url: overviewPath },
};

const phases = [
  {
    title: "Find a worthwhile problem",
    description: "Identify the people and task, gather evidence, and scope a feasible solution.",
  },
  {
    title: "Make a usable solution",
    description: "Design the workflow and build a version people can try.",
  },
  {
    title: "Test and improve",
    description: "Plan a fair test, observe use, and revise and retest the workflow.",
  },
  {
    title: "Prepare for real use",
    description: "Estimate impact and effort, then plan adoption and ongoing use.",
  },
  {
    title: "Deliver and defend",
    description: "Demonstrate the result, explain the evidence, and prepare a dependable handoff.",
  },
];

export default function AiSolutionStudioPage() {
  return (
    <CoursePageFrame title={title} href={overviewPath}>
      <CourseOverview
        title={title}
        description={description}
        audience="People developing their first practical AI solution"
        format="Self-paced online course"
        facts={[
          { label: "Structure", value: "12 units and one capstone" },
          { label: "Prerequisites", value: "None" },
        ]}
        action={{ label: "Open the course", href: `${coursePath}/index.html` }}
        outcomes={[
          "Use evidence to choose a problem and decide where AI can help.",
          "Build a usable workflow that combines AI assistance with human judgment.",
          "Observe a user completing a task, then revise the solution and retest it.",
          "Explain the costs and benefits, plan for adoption, and prepare a handoff.",
        ]}
        curriculum={
          <ol className="list-decimal space-y-3 pl-5">
            {phases.map((phase) => (
              <li key={phase.title}>
                <strong className="font-semibold text-slate-900">{phase.title}.</strong>{" "}
                {phase.description}
              </li>
            ))}
          </ol>
        }
        resources={
          <p>
            The course portal includes assigned readings, interactive lessons, and
            the fictional Cedar Desk case for learners who need a project starting
            point.{" "}
            <Link
              href={`${coursePath}/demo`}
              className="font-semibold text-teal-800 underline underline-offset-4"
            >
              Try the Cedar Desk simulation
            </Link>
            .
          </p>
        }
      />
    </CoursePageFrame>
  );
}
