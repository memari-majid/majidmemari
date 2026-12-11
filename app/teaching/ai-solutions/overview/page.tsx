import type { Metadata } from "next";
import { appliedAiCourse } from "@/lib/teaching-catalog";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";

const coursePath = "/teaching/ai-solutions";
const { title, href: overviewPath } = appliedAiCourse;
const description =
  "Follow one project from a real need to a tested AI workflow. In the Cedar Desk demo, you can see how a change to the workflow affects what a customer is told.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: overviewPath },
  openGraph: { title: `${title} | Majid Memari`, description, url: overviewPath },
  twitter: { card: "summary_large_image", title, description, images: ["/majid-memari.png"] },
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
        action={{ label: "Try the Cedar Desk demo", href: `${coursePath}/demo` }}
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
            In the fictional Cedar Desk case, a staff member reviews a message about a booking. Run the workflow, inspect the response, and compare what happens after the review step changes.
          </p>
        }
      />
    </CoursePageFrame>
  );
}
