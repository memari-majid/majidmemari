import Link from "next/link";
import { CourseOverview } from "@/app/components/CourseOverview";
import {
  base,
  coaching,
  courseMetadata,
  courseTitle,
  description,
  lessons,
  source,
} from "@/lib/fde-course";
import s from "./course.module.css";

export const metadata = courseMetadata(courseTitle, description, base);
const phases = [
  "Understand the customer",
  "Build the first useful version",
  "Test the system and its boundaries",
  "Roll out, hand off, and defend the decision",
];

export default function FdeCourse() {
  const minutes = lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
  return (
    <CourseOverview
      eyebrow="From Discovery to Deployment"
      title="Forward Deployed Engineering"
      description="Practice scoping a customer workflow, build and test a local Python routing prototype, and decide whether to recommend a pilot. Follow a fictional IT service desk from its first interview through an engineering handoff."
      audience="Learners interested in customer-facing AI engineering"
      format="Free, self-paced course by Majid Memari"
      facts={[
        {
          label: "Time",
          value: `About ${Math.round(minutes / 60)} hours across ${lessons.length} lessons, plus 4–6 hours for the capstone`,
        },
        {
          label: "Prerequisites",
          value: "Python 3.9 or later, familiarity with tables, and a terminal",
        },
      ]}
      action={{ label: "Start the first lesson", href: base + "/01" }}
      outcomes={[
        "Scope a customer workflow from interviews and observations, and define what a pilot must prove.",
        "Build a read-only routing suggestion that cites a runbook and leaves the decision with a human.",
        "Evaluate where the prototype fails and defend a pilot recommendation with evidence.",
        "Prepare an engineering handoff with a rollout plan and operating boundaries.",
      ]}
      curriculum={
        <>
          <section>
            <h3>Your field assignment</h3>
            <p>
              A service-desk lead wants help routing tickets. You’ll decide which
              tickets qualify, build a read-only queue suggestion with a runbook
              citation, and measure where it fails. A human makes the routing
              decision. Your final deliverable is an evidence-backed pilot
              recommendation.
            </p>
          </section>
          {phases.map((phase, index) => (
            <div className={s.track} key={phase}>
              <h3>{phase}</h3>
              <ol className={s.list} start={index * 3 + 1}>
                {lessons.slice(index * 3, index * 3 + 3).map((lesson) => (
                  <li key={lesson.id}>
                    <Link className={s.row} href={base + "/" + lesson.id}>
                      <span>{lesson.id}</span>
                      <strong>{lesson.title}</strong>
                      <small>{lesson.minutes} min</small>
                    </Link>
                    <p>{lesson.summary}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <section className={s.panel}>
            <h3>Working solo</h3>
            <p>
              Use the 12-ticket observation in lesson 1, the three timed
              walkthroughs in lesson 2, and the 30-ticket review in lesson 12 as
              your customer evidence. Label simulated observations. Take the
              analyst’s and sponsor’s perspectives in separate passes. Try each
              exercise first, then compare your artifact with its worked example and
              score the evidence you actually produced.
            </p>
            <p>
              Lessons 1–3 and 9–12 focus on design, communication, and decisions.
              Run the SQL in lesson 4, design the API in lesson 5, build a local
              Python command-line prototype in lesson 6, and evaluate it in lesson 8
              and the capstone. Lesson 7 practices retrieval on paper and offers an
              optional model comparison. Access controls, live integrations, and
              operational monitoring are design exercises. An optional transfer lab
              adds local database writes and reconciliation.
            </p>
            <Link href={base + "/inventory"}>
              Practice a warehouse integration after lesson 5
            </Link>
          </section>
        </>
      }
      resources={
        <>
          <section>
            <h3>Field assignment materials</h3>
            <p>The Python lab runs locally with the Python standard library.</p>
            <div className={s.links}>
              <a href={base + "/service-desk-lab.zip"} download>
                Download the Python lab
              </a>
              <a href={base + "/field-workbook.md"} download>
                Download the field workbook
              </a>
              <Link href={base + "/capstone"}>View the capstone and rubric</Link>
            </div>
          </section>
          <section id="model-comparison" className={s.article}>
            <h3>Optional lab · Compare a language model with your routing rule</h3>
            <p>
              After lesson 7, use a language model you already have access to. Can
              it recognize a paraphrase while declining a resolved issue? Save the
              script below beside <code>lab.py</code> in the extracted starter. It
              creates a prompt from synthetic development tickets and approved
              runbook scopes. Gold labels stay out of the prompt.
            </p>
            <a href={base + "/model_trial.py"} download>
              Download the model comparison script
            </a>
            <pre tabIndex={0} aria-label="Model comparison commands">
              <code>
                {
                  "python3 model_trial.py prompt > prompt.txt\npython3 lab.py evaluate --policy baseline --split dev"
                }
              </code>
            </pre>
            <p>
              Give the contents of <code>prompt.txt</code> to your chosen model.
              Save its JSON array as <code>predictions.json</code>. Record the
              model, date, settings, prompt version, and any formatting repair. Run{" "}
              <code>python3 model_trial.py score predictions.json</code>. Each
              predicted runbook designates its associated queue. Inspect one valid
              but unsupported citation and one abstention if present. Compare
              coverage and supported precision against the baseline on the same
              tickets.
            </p>
            <p>
              Change one instruction, such as asking the model to identify the
              current request before choosing a source. Repeat the comparison and
              count which decisions changed. Report any invalid IDs or malformed
              output as failures. These are development results. A live integration
              would also need permission-filtered retrieval, schema validation,
              human review, latency and cost measurements, and independent
              evaluation.
            </p>
          </section>
          <section className={s.panel}>
            <h3>Practice with a coach</h3>
            <p>
              Bring a role description, a design decision, or your pilot
              recommendation to a free 15-minute intro call with Majid.
            </p>
            <div className={s.links}>
              <a href={coaching}>Explore FDE coaching on Leland</a>
              <a href={source}>Browse the course materials on GitHub</a>
            </div>
          </section>
        </>
      }
    />
  );
}
