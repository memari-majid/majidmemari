import type { Metadata } from "next";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { CourseDecisionDemo } from "@/app/components/CourseDecisionDemo";
import { businessPmCourse } from "@/lib/teaching-catalog";

const { title, href } = businessPmCourse;
const description = "Would a retail support director pay for an AI returns assistant? Explore the business case and try a sample launch decision.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: href },
  openGraph: { title, description, url: href },
  twitter: { card: "summary_large_image", title, description, images: ["/majid-memari.png"] },
};

export default function BusinessAiProductManagement() {
  return (
    <CoursePageFrame title={title} href={href}>
      <CourseOverview
        title={title}
        subtitle="Customer discovery, pricing, and launch decisions"
        description={description}
        audience="Business students, product managers, and founders"
        format="15-week course · Public case demo"
        action={{ label: "Try the launch decision", href: "#demo" }}
        outcomes={[
          "Distinguish the buyer’s reason to pay from the daily user’s reason to adopt a product.",
          "Compare the cost of delivering a reliable outcome with the value it creates for the customer.",
          "Use pilot results and the consequences of an error to decide whether to expand a release.",
        ]}
        curriculum={
          <div className="space-y-5">
            <p>The course follows one product from customer interviews through design, pricing, evaluation, and launch. This sample starts at the meeting where the team decides who gets access next.</p>
            <CourseDecisionDemo
              title="Would you launch the returns assistant?"
              scenario="In this fictional pilot, support reps save 80 seconds per return. Repeat contacts hold steady. One draft promises a refund on a final-sale order, even though the retailer required zero unsupported refund promises."
              question="Which release would you recommend to the support director?"
              choices={[
                { label: "Expand to every return", feedback: "The time saving supports a business case. The unsupported promise breaks an agreed launch condition. Before widening access, the director needs to know how often that error occurs and who would catch it." },
                { label: "Continue with routine returns", feedback: "A narrower pilot could preserve the time saving if the team can reliably identify exceptions and hand them to a rep. Test that handoff on fresh cases before expanding." },
                { label: "Pause drafting and keep policy search", feedback: "This is defensible if the team cannot reliably identify exceptions yet. Comparing policy search with drafting would show how much of the benefit comes from finding the right rule." },
              ]}
            />
          </div>
        }
        resources={
          <div className="space-y-3">
            <p>Marily Nika’s <a href="https://books.google.com/books/about/Building_AI_Powered_Products.html?id=ycZGEQAAQBAJ"><cite>Building AI-Powered Products</cite></a> is the recommended textbook. Its chapters on strategy and measurement connect product decisions to evidence.</p>
            <p>For a public university perspective, explore <a href="https://web.stanford.edu/class/msande203/syllabus/">Stanford’s Building and Evaluating AI Products and Agents</a> and <a href="https://ocw.mit.edu/courses/15-390-new-enterprises-spring-2013/pages/lecture-notes/">MIT Sloan’s New Enterprises lecture notes</a>.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
