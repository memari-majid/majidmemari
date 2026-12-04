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
          {section.paragraphs.map((p, i) =>
            p.startsWith("WITH ") || p.startsWith("{") ? (
              <pre key={i}>
                <code>
                  {p.startsWith("{")
                    ? JSON.stringify(JSON.parse(p), null, 2)
                    : p}
                </code>
              </pre>
            ) : (
              <p key={i}>{p}</p>
            ),
          )}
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
        <a href={base + "/field-workbook.md"} download>
          Download the field workbook
        </a>
      </section>
      {["06", "08"].includes(lesson.id) && (
        <aside className={s.panel}>
          <h3>
            {lesson.id === "06"
              ? "Run your first baseline"
              : "Test your release decision"}
          </h3>
          <p>
            {lesson.id === "06"
              ? "Download the lab and run the starter on the development cases. Pick a suggestion whose citation looks valid but whose reasoning is weak."
              : "Freeze your candidate policy and evaluate it on the held-out tickets. Compare coverage, precision, and required abstentions before recommending a pilot."}
          </p>
          <a href={base + "/service-desk-lab.zip"} download>
            Download the runnable lab
          </a>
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
