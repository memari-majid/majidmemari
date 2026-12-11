import Link from "next/link";
import { notFound } from "next/navigation";
import { hciCourse } from "@/lib/teaching-catalog";
import { lessonPath, lessons, readerMetadata, readingGuidePath, weekLabel } from "@/lib/hci/course";
import { ReaderFrame } from "../ReaderFrame";
import { ReadingList } from "../ReadingList";
import styles from "../reader.module.css";

type Props = { params: Promise<{ week: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map(({ slug }) => ({ week: slug }));
}

async function getLesson({ params }: Props) {
  const { week } = await params;
  return lessons.find(({ slug }) => slug === week) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const lesson = await getLesson(props);
  return readerMetadata(lesson.title, lesson.summary, lessonPath(lesson.slug));
}

export default async function HciLessonPage(props: Props) {
  const lesson = await getLesson(props);
  const index = lessons.indexOf(lesson);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <ReaderFrame current={weekLabel(lesson.slug)}>
      <article>
        <header className={styles.intro}>
          <h1>{lesson.title}</h1>
          <p>{lesson.summary}</p>
        </header>
        <div className={styles.prose}>
          {lesson.explanation.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <section className={styles.example} aria-labelledby="example">
          <h2 id="example">{lesson.example.title}</h2>
          <p>{lesson.example.text}</p>
          <p className={styles.question}>{lesson.question}</p>
        </section>
        <section className={styles.section} aria-labelledby="readings">
          <h2 id="readings">What to read</h2>
          <ReadingList readings={lesson.readings} />
          <Link className={styles.standalone} href={readingGuidePath + "#week-" + lesson.slug}>Semester reading guide</Link>
        </section>
      </article>
      <nav className={styles.pager} aria-label="Lesson navigation">
        <Link href={previous ? lessonPath(previous.slug) : hciCourse.href}>
          {previous ? "← " + weekLabel(previous.slug) + " · " + previous.title : "← Course overview"}
        </Link>
        <Link href={next ? lessonPath(next.slug) : hciCourse.href + "#curriculum"}>
          {next ? weekLabel(next.slug) + " · " + next.title + " →" : "Return to the semester outline →"}
        </Link>
      </nav>
    </ReaderFrame>
  );
}
