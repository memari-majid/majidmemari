import Link from "next/link";
import { notFound } from "next/navigation";
import { base, courseMetadata, lessons } from "@/lib/fde-course";
import s from "../course.module.css";

type Props = { params: Promise<{ lesson: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return lessons.map(({ id }) => ({ lesson: id }));
}
async function readLesson({ params }: Props) {
  const { lesson } = await params;
  return lessons.find(({ id }) => id === lesson) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const lesson = await readLesson(props);
  return courseMetadata(
    lesson.title + " | FDE Course",
    lesson.summary,
    base + "/" + lesson.id,
  );
}

function LessonParagraph({ text }: { text: string }) {
  let label;
  let code = text;
  if (text.startsWith("WITH ")) {
    label = "SQL query for first queue assignment";
  } else if (text.startsWith("from pathlib import Path\n")) {
    label = "Python runner for the SQL query";
  } else if (text.startsWith("{")) {
    label = "Example JSON response";
    code = JSON.stringify(JSON.parse(text), null, 2);
  } else {
    return <p>{text}</p>;
  }
  return (
    <pre role="region" aria-label={label} tabIndex={0}>
      <code>{code}</code>
    </pre>
  );
}

export default async function LessonPage(props: Props) {
  const lesson = await readLesson(props);
  const index = lessons.indexOf(lesson);
  const next = lessons[index + 1];
  return (
    <article className={s.article}>
      <p className={s.meta}>
        Lesson {lesson.id} of {lessons.length} · {lesson.minutes} minutes
      </p>
      <h1>{lesson.title}</h1>
      <p>{lesson.summary}</p>
      {lesson.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((text, i) => (
            <LessonParagraph key={i} text={text} />
          ))}
        </section>
      ))}
      <section className={s.panel}>
        <h2>Field exercise</h2>
        <p>{lesson.exercise.prompt}</p>
        <ol>
          {lesson.exercise.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <h3>What to keep</h3>
        <p>{lesson.exercise.deliverable}</p>
        <h3>Working solo</h3>
        <p>{lesson.exercise.solo}</p>
        <a href={base + "/field-workbook.md"} download>
          Download the field workbook
        </a>
      </section>
      <section>
        <h2>Score your field exercise</h2>
        <p>
          Give yourself one point for each item you can point to in your
          deliverable. Revise any item you cannot demonstrate.
        </p>
        <ul>
          {lesson.exercise.criteria.map((criterion) => (
            <li key={criterion}>{criterion}</li>
          ))}
        </ul>
        <details>
          <summary>Compare a worked example</summary>
          {lesson.exercise.example.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </details>
      </section>
      {lesson.id === "05" && (
        <p>
          <Link href={base + "/inventory"}>
            Practice duplicate delivery and reconciliation in the inventory lab
          </Link>
        </p>
      )}
      {lesson.id === "07" && (
        <p>
          <Link href={base + "#model-comparison"}>
            Compare model outputs against the routing evidence
          </Link>
        </p>
      )}
      {["06", "08"].includes(lesson.id) && (
        <aside className={s.panel}>
          <h3>
            {lesson.id === "06"
              ? "Run your first baseline"
              : "Test your candidate on development tickets"}
          </h3>
          <p>
            {lesson.id === "06"
              ? "Download the lab and run the starter on the development cases. Pick a suggestion whose citation looks valid but whose reasoning is weak."
              : "The scorecard above is a paper exercise. For the coding pass, work on the development cases in the learner lab. Record your policy change, check its errors and write down the gate before inspecting any held-out evidence."}
          </p>
          <a href={base + "/service-desk-lab.zip"} download>
            Download the learner lab
          </a>
          {lesson.id === "08" && (
            <details>
              <summary>After you freeze your candidate</summary>
              <p>
                Save your candidate, thresholds and development results. Follow
                the review kit instructions to compare the unchanged baseline
                and frozen candidate on the held-out cases. If you revise the
                candidate after seeing those outcomes, use fresh cases to
                evaluate the revision.
              </p>
              <a href={base + "/fde-review-kit.zip"} download>
                Download the post-freeze review kit
              </a>
            </details>
          )}
        </aside>
      )}
      <section>
        <h2>Check your reasoning</h2>
        <p>{lesson.check.question}</p>
        <details>
          <summary>Compare your answer</summary>
          <p>{lesson.check.answer}</p>
        </details>
      </section>
      <section>
        <h2>Further reading</h2>
        <ul>
          {lesson.sources.map((ref) => (
            <li key={ref.url}>
              <a href={ref.url}>{ref.label}</a>
            </li>
          ))}
        </ul>
      </section>
      <nav className={s.pager} aria-label="Lesson navigation">
        <Link href={index ? base + "/" + lessons[index - 1].id : base}>
          {index ? "Previous lesson" : "Course overview"}
        </Link>
        <Link href={next ? base + "/" + next.id : base + "/capstone"}>
          {next ? "Next: " + next.title : "Continue to the capstone"}
        </Link>
      </nav>
    </article>
  );
}
