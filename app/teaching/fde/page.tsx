import type { Metadata } from "next";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { PilotDemo } from "./PilotDemo";

const title = "Forward Deployed Engineering";
const path = "/teaching/fde";
const description = "Explore how a customer-facing engineer turns a service-desk problem into a pilot decision. Try a routing simulation and see how coverage changes the cost of mistakes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

export default function FdeCourse() {
  return (
    <CoursePageFrame title={title} href={path}>
      <CourseOverview
        title={title}
        description={description}
        audience="Learners interested in customer-facing AI engineering"
        format="Course preview with an interactive demo"
        action={{ label: "Try the routing demo", href: "#demo" }}
        outcomes={[
          "Identify the decision an operator makes and the evidence needed to change it.",
          "Compare coverage with the consequences of an incorrect suggestion.",
          "Describe the conditions that would justify a limited pilot.",
        ]}
        curriculum={
          <div className="space-y-5">
            <p>The course follows a fictional IT service desk from customer discovery through prototyping, evaluation, and handoff. This sample takes place during pilot review.</p>
            <PilotDemo />
          </div>
        }
        resources={<p>Small samples leave room for uncertainty. Use the example in <a href="https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm">NIST’s guide to confidence intervals for proportions</a> to explore how much confidence a reviewer can place in a success rate.</p>}
      />
    </CoursePageFrame>
  );
}
