import Link from "next/link";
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
    <>
      <header className={s.hero}>
        <div>
          <h1>Forward Deployed Engineering</h1>
          <p className={s.subtitle}>From Discovery to Deployment</p>
          <p>
            Learn to work alongside a customer team, turn a messy workflow into
            a small working system, and decide whether it is ready for a pilot.
            Follow a fictional IT service desk from its first interview through
            an engineering handoff.
          </p>
          <div className={s.links}>
            <Link className={s.button} href={base + "/01"}>
              Start the first lesson
            </Link>
            <a href="#curriculum">Browse the curriculum</a>
          </div>
        </div>
        <aside className={s.panel}>
          <h2>Study at your pace</h2>
          <p>
            Free independent course by Majid Memari. Plan for about{" "}
            {Math.round(minutes / 60)} hours across 12 lessons, plus 4–6 hours
            for the capstone.
          </p>
          <p>
            Bring Python 3.9 or later, familiarity with tables, and a terminal.
            The downloadable lab runs locally with the Python standard library.
          </p>
        </aside>
      </header>
      <section>
        <h2>Your field assignment</h2>
        <p>
          A service-desk lead wants help routing tickets. You’ll decide which
          tickets qualify, build a read-only queue suggestion with a runbook
          citation, and measure where it fails. A human makes the routing
          decision. Your final deliverable is an evidence-backed pilot
          recommendation.
        </p>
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
      <section id="curriculum">
        <h2>Curriculum</h2>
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
      </section>
      <section className={s.panel}>
        <h2>Practice with a coach</h2>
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
  );
}
