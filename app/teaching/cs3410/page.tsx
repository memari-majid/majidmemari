import type { Metadata } from "next";
import Link from "next/link";
import { lessonPath, phases, readingGuidePath, weekLabel } from "@/lib/hci/course";
import { hciCourse } from "@/lib/teaching-catalog";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";

const { title, summary: subtitle, href: path } = hciCourse;
const description = "Which problem is worth solving, and how will you know your design helps? You’ll interview four people, sketch alternatives, and test a mobile workflow in two rounds with users. AI can help you explore options and turn a sketch into a working prototype. You’ll use what you observe to decide what to change, where people need control, and whether AI belongs in the final design.";

export const metadata: Metadata = {
  title: `CS 3410 · ${title}`,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
  twitter: { card: "summary_large_image", title, description, images: ["/majid-memari.png"] },
};

export default function HumanFactorsCourse() {
  return (
    <CoursePageFrame title="CS 3410" href={path}>
      <CourseOverview
        title={title}
        subtitle={subtitle}
        eyebrow="CS 3410 · Utah Valley University course design"
        description={description}
        audience="Upper-division computer science students"
        format="15 weeks plus finals · 3 credits"
        facts={[
          { label: "UVU catalog title", value: "Human Factors in Software Development" },
          { label: "Prerequisite", value: "University Advanced Standing" },
          { label: "Project", value: "One individual mobile workflow" },
        ]}
        action={{ label: "Start with Week 1", href: lessonPath("01") }}
        outcomes={[
          "Explain how cognition, social context and emotion influence a person's use of an interface.",
          "Identify what makes an interface effective for a particular user and task.",
          "Turn user evidence into low-fidelity wireframes and compare alternative designs.",
          "Evaluate a peer's work using established usability and accessibility criteria.",
          "Build and test an interactive prototype with current tools, and justify a design decision with observed behavior.",
        ]}
        curriculum={
          <div className="space-y-7">
            {phases.map((phase) => (
              <div key={phase.title}>
                <h3 className="mb-2">{phase.title}</h3>
                <ul className="divide-y divide-slate-200 border-y border-slate-200">
                  {phase.lessons.map((lesson) => (
                    <li className="py-2" key={lesson.slug}>
                      <Link href={lessonPath(lesson.slug)} className="inline-flex min-h-11 flex-wrap items-center gap-x-3 font-semibold">
                        <span className="min-w-14 text-xs">{weekLabel(lesson.slug)}</span>
                        <span>{lesson.title}</span>
                      </Link>
                      <p className="pb-1 text-sm leading-relaxed text-slate-600 sm:pl-[4.25rem]">{lesson.summary}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        }
        resources={
          <div className="space-y-4">
            <p><Link href={readingGuidePath} className="font-semibold">Browse the week-by-week reading guide</Link> for the selected chapters, research papers, and a question to guide each week’s reading.</p>
            <p><a href="https://introductiontohci.org/">Introduction to Human-Computer Interaction</a> is the open core textbook. Selected chapters connect cognition, interviewing, prototyping, automation and evaluation to the project.</p>
            <p>The free <a href="https://rosenfeldmedia.com/sample-chapter-sentient-design/">opening chapter of Sentient Design</a> introduces AI interactions. The <a href="https://www.microsoft.com/en-us/haxtoolkit/playbook/">Microsoft HAX Playbook</a> helps anticipate how those interactions can fail. The <a href="https://www.w3.org/WAI/WCAG22/quickref/">WCAG quick reference</a> supports accessibility checks.</p>
            <p>Optional selections from Don Norman’s <cite>The Design of Everyday Things</cite> connect feedback, signifiers and errors to familiar interfaces.</p>
            <p>The project progression draws on <a href="https://hci.stanford.edu/courses/cs147/2026/au/calendar.html">Stanford CS 147</a>. Comparing alternatives and documenting AI’s contribution draw on Carnegie Mellon’s <a href="https://nikmartelaro.com/ai-augmented-designer/">The AI Augmented Designer</a>.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
