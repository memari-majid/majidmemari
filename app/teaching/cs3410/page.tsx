import type { Metadata } from "next";
import { hciCourse } from "@/lib/teaching-catalog";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";

const { title, summary: subtitle, href: path } = hciCourse;
const description = "How do you know a mobile interface works for the person using it? Follow one design from four interviews through paper sketches, two rounds of testing, and a final prototype. Along the way, investigate where AI helps designers and when it belongs in the product itself.";

export const metadata: Metadata = {
  title: `CS 3410 · ${title}`,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
  twitter: { card: "summary_large_image", title, description, images: ["/majid-memari.png"] },
};

const weeks = [
  ["1", "Human-centered design", "Read an everyday interface through the user's goal, available actions and feedback."],
  ["2", "Perception, attention and memory", "Compare mobile layouts under distraction and interruption."],
  ["3", "Mental models, emotion and social context", "Consider how a voice interaction changes in a shared space and how a text alternative serves the same goal."],
  ["4", "Accessible feedback and recovery", "Examine slips, mistaken expectations and recommendations that sound more certain than their evidence warrants."],
  ["5", "Human factors in practice", "Bring the first four weeks together through an individual midterm on an unfamiliar interface."],
  ["6", "Research questions and recruitment", "Identify a feasible problem, a relevant audience and an ethical way to investigate it."],
  ["7", "Interviews and observation", "Use simulation to rehearse interviewing, then learn from four people who know the task firsthand."],
  ["8", "Qualitative analysis", "Trace themes to interview evidence and compare human and AI-assisted interpretations of a prepared sample."],
  ["9", "Requirements and competing concepts", "Translate a finding into two design directions and define what successful task completion looks like."],
  ["10", "Prototyping and AI-assisted critique", "Compare independent and AI-assisted sketches under the same constraints. Pilot a paper flow before building."],
  ["11", "Usability testing and peer critique", "Use a heuristic review and the first user-test round to decide what to revise."],
  ["12", "Human–AI interaction", "Explore uncertainty, verification, user control and recovery when a simulated assistant recommends or acts."],
  ["13", "Inclusive interaction and retesting", "Return to the same core tasks with the revised prototype and examine accessibility across both rounds."],
  ["14", "Eye tracking and visual attention", "Interpret gaze together with observed task behavior. Consider what a small sample and missing data can support."],
  ["15", "Iteration and the portfolio", "Connect the final revision to observed behavior and prepare to explain the tradeoffs."],
  ["Finals", "Individual design defense", "Present the mobile workflow, defend the decision to include or omit AI, and identify what still needs testing."],
];

const phases = [
  { label: "Understand the person", start: 0, end: 5 },
  { label: "Research the problem", start: 5, end: 8 },
  { label: "Prototype and test", start: 8, end: 11 },
  { label: "Revise and defend", start: 11, end: 16 },
];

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
        action={{ label: "Explore the semester", href: "#curriculum" }}
        outcomes={[
          "Explain how cognition, social context and emotion influence a person's use of an interface.",
          "Identify what makes an interface effective for a particular user and task.",
          "Turn user evidence into low-fidelity wireframes and compare alternative designs.",
          "Evaluate a peer's work using established usability and accessibility criteria.",
          "Build and test an interactive prototype with current tools, and justify a design decision with observed behavior.",
        ]}
        curriculum={
          <div className="space-y-7">
            {phases.map(({ label, start, end }) => (
              <div key={label}>
                <h3 className="mb-2">{label}</h3>
                <dl className="divide-y divide-slate-200 border-y border-slate-200">
                  {weeks.slice(start, end).map(([week, topic, detail]) => (
                    <div className="py-3" key={week}>
                      <dt className="flex flex-wrap items-baseline gap-x-3">
                        <span className="min-w-14 text-xs font-semibold text-teal-800">{week === "Finals" ? week : `Week ${week}`}</span>
                        <span className="font-semibold">{topic}</span>
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-slate-600 sm:pl-[4.25rem]">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        }
        resources={
          <div className="space-y-4">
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
