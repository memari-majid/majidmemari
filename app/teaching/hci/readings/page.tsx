import Link from "next/link";
import { hciCourse } from "@/lib/teaching-catalog";
import { lessonPath, phases, readerMetadata, readingGuidePath, weekLabel } from "@/lib/hci/course";
import { textbookPdf } from "@/lib/hci/textbook";
import { ReaderFrame } from "../ReaderFrame";
import { ReadingList } from "../ReadingList";
import styles from "../reader.module.css";

const title = "HCI reading guide";
const description = "A week-by-week guide to the open HCI textbook and selected readings on user research, prototyping, human–AI interaction, accessibility and evaluation.";

export const metadata = readerMetadata(title, description, readingGuidePath);

export default function HciReadingGuide() {
  return (
    <ReaderFrame current="Reading guide">
      <header className={styles.intro}>
        <h1>{title}</h1>
        <p>Start with the question for the week. Each entry points to a chapter, article or research paper and explains which part to read and what to look for.</p>
      </header>
      <p className={styles.book}>
        The core text is <a href="https://introductiontohci.org/"><cite>Introduction to Human-Computer Interaction</cite></a> by
        Kasper Hornbæk, Per Ola Kristensson and Antti Oulasvirta (Oxford University Press, 2025). Use the
        {" "}<a href="https://academic.oup.com/book/60808">Oxford chapter list</a> for the online edition or the{" "}
        <a href={textbookPdf}>full-text PDF from Aalto University (45 MB)</a> to read offline.
      </p>
      <nav className={styles.phaseNav} aria-label="Jump to a phase">
        {phases.map((phase) => <a href={"#phase-" + phase.slug} key={phase.title}>{phase.title}</a>)}
      </nav>
      {phases.map((phase) => (
        <section key={phase.title} id={"phase-" + phase.slug} className={styles.phase}>
          <h2>{phase.title}</h2>
          {phase.lessons.map((lesson) => (
            <div id={"week-" + lesson.slug} key={lesson.slug} className={styles.weekReadings}>
              <h3><Link href={lessonPath(lesson.slug)}>{weekLabel(lesson.slug)} · {lesson.title}</Link></h3>
              <p className={styles.readingQuestion}>{lesson.question}</p>
              <ReadingList readings={lesson.readings} />
            </div>
          ))}
        </section>
      ))}
      <Link className={styles.standalone} href={hciCourse.href + "#curriculum"}>Return to the semester outline</Link>
    </ReaderFrame>
  );
}
