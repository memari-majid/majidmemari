import type { Metadata } from "next";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { CourseDecisionDemo } from "@/app/components/CourseDecisionDemo";
import { hciCourse } from "@/lib/teaching-catalog";

const { title, summary, href } = hciCourse;
const description = "How do you know an interface helps the person using it? Explore a mobile design problem and compare ways to help someone recover from an uncertain recommendation.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: href },
  openGraph: { title, description, url: href },
  twitter: { card: "summary_large_image", title, description, images: ["/majid-memari.png"] },
};

export default function HciPreview() {
  return (
    <CoursePageFrame title={title} href={href}>
      <CourseOverview
        title={title}
        subtitle={summary}
        description={description}
        audience="Upper-division students interested in interface design"
        format="15-week design course · Public interaction demo"
        action={{ label: "Try the design decision", href: "#demo" }}
        outcomes={[
          "Use interviews and observations to identify a problem worth solving.",
          "Design a mobile workflow with clear feedback, accessible controls, and a way to recover from an error.",
          "Compare prototypes with users and explain which design decisions the evidence supports.",
        ]}
        curriculum={
          <div className="space-y-5">
            <p>Students investigate a real problem, sketch alternatives, and test a mobile prototype in two rounds. They decide where AI belongs by observing what people need to understand, change, or do for themselves.</p>
            <CourseDecisionDemo
              title="A room recommendation with a missing detail"
              scenario="A student needs step-free access for a meeting. A campus booking assistant suggests an available room, but the room record says nothing about the entrance."
              question="What should the student see next?"
              choices={[
                { label: "Show the available room with a Book button", feedback: "Availability answers only one part of the request. In a usability test, watch whether the student reads the suggestion as confirmation that the entrance is accessible." },
                { label: "Identify the missing detail and offer verified rooms", feedback: "A message such as “Entrance accessibility is unconfirmed” gives the student a concrete reason to check. A link to rooms with verified step-free access lets them keep working." },
                { label: "Ask the student to start the search again", feedback: "Restarting lets the student choose another room but costs them their dates and filters. Retaining those selections makes it easier to recover." },
              ]}
            />
          </div>
        }
        resources={
          <div className="space-y-3">
            <p>The open textbook <a href="https://introductiontohci.org/"><cite>Introduction to Human-Computer Interaction</cite></a> covers user research, prototyping, and evaluation.</p>
            <p>The <a href="https://www.microsoft.com/en-us/haxtoolkit/playbook/">Microsoft HAX Playbook</a> offers a way to anticipate AI failures and design how people recover.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
