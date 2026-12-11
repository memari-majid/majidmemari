import type { Metadata } from "next";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";

const title = "AI in Business Analytics";
const path = "/teaching/ai-in-business-analytics/overview";
const description = "Explore how an analyst decides whether a model changes a business outcome. Inspect a fictional retailer’s retention experiment and decide whether its offer is worth expanding.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

export default function AnalyticsOverviewPage() {
  return (
    <CoursePageFrame title={title} href={path}>
      <CourseOverview
        title={title}
        description={description}
        audience="Business analysts, AI practitioners, and business-school instructors"
        format="Course preview with a worked business case"
        action={{ label: "Explore the retention case", href: "#demo" }}
        outcomes={[
          "Distinguish predicting a customer outcome from changing it.",
          "Choose a comparison that answers the business question.",
          "Translate an observed difference into a decision about cost and benefit.",
        ]}
        curriculum={
          <div className="space-y-5">
            <p>The course connects measurement, prediction, experiments, and operational decisions. This sample starts where a retention model hands a marketing team a list of customers.</p>
            <div id="demo" className="scroll-mt-24 space-y-3 border-l-2 border-teal-700 pl-4">
              <h3>Should the retailer expand its offer?</h3>
              <p>A fictional retailer randomly splits 1,000 customers flagged by its churn model into equal groups. It sends a retention offer to one group. After a month, 410 of those 500 customers stay. In the other group, 400 of 500 stay.</p>
              <details>
                <summary className="cursor-pointer py-2 font-semibold text-teal-800">Compare the outcomes</summary>
                <p>The retention rates were 82% and 80%. The observed difference was two percentage points, or ten additional customers in the offer group. Random assignment makes the comparison informative. Another month or another sample could produce a different estimate.</p>
              </details>
              <details>
                <summary className="cursor-pointer py-2 font-semibold text-teal-800">Check the business case</summary>
                <p>Suppose each additional retained customer contributes $40 and the campaign costs $600. The observed lift implies $400 in additional contribution, leaving a $200 shortfall. The campaign would need 15 additional retained customers to break even. What evidence would justify another trial?</p>
              </details>
            </div>
          </div>
        }
        resources={<p>For background on random assignment and success measures, read <a href="https://ai.stanford.edu/~ronnyk/GuideControlledExperiments.pdf">Practical Guide to Controlled Experiments on the Web (PDF)</a> by Ron Kohavi and colleagues.</p>}
      />
    </CoursePageFrame>
  );
}
