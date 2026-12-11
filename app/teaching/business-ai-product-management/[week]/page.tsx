import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NavBar } from "@/app/components/NavBar";
import { book, lessonPath, weeks } from "@/lib/business-ai-product-management";
import { businessPmCourse } from "@/lib/teaching-catalog";
import styles from "../../hci/reader.module.css";

type Props = { params: Promise<{ week: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return weeks.map(({ slug }) => ({ week: slug }));
}

async function getWeek({ params }: Props) {
  const { week } = await params;
  return weeks.find(({ slug }) => slug === week) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const week = await getWeek(props);
  const title = week.title + " · " + businessPmCourse.title;
  const description = week.summary;
  const url = lessonPath(week.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
    twitter: { card: "summary_large_image", title, description, images: ["/majid-memari.png"] },
  };
}

export default async function BusinessProductLesson(props: Props) {
  const week = await getWeek(props);
  const index = weeks.indexOf(week);
  const previous = weeks[index - 1];
  const next = weeks[index + 1];
  return (
    <>
      <NavBar />
      <main id="main-content" className={styles.reader}>
        <nav aria-label="Course navigation" className={styles.crumbs}>
          <Link href="/teaching">Teaching</Link>
          <span aria-hidden="true">/</span>
          <Link href={businessPmCourse.href}>{businessPmCourse.title}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Week {Number(week.slug)}</span>
        </nav>
        <article>
          <header className={styles.intro}>
            <h1>{week.title}</h1>
            <p>{week.summary}</p>
          </header>
          <div className={styles.prose}><p>{week.concept}</p></div>
          <section className={styles.example} aria-labelledby="case-heading">
            <h2 id="case-heading">A fictional returns assistant</h2>
            <p>{week.example}</p>
            <p className={styles.question}>{week.question}</p>
          </section>
          <section aria-labelledby="readings">
            <h2 id="readings">What to read</h2>
            <ul className={styles.readings}>
              <li>
                <a href={week.reading.href}>{week.reading.title}</a>
                <p>{week.reading.focus}</p>
              </li>
              <li>
                <p><strong>Optional textbook reading</strong></p>
                <p><a href={book.href}><cite>{book.title}</cite></a> · {week.bookChapter}</p>
              </li>
            </ul>
          </section>
        </article>
        <nav className={styles.pager} aria-label="Lesson navigation">
          <Link href={previous ? lessonPath(previous.slug) : businessPmCourse.href}>
            {previous ? "← Week " + Number(previous.slug) + " · " + previous.title : "← Course overview"}
          </Link>
          <Link href={next ? lessonPath(next.slug) : businessPmCourse.href + "#curriculum"}>
            {next ? "Week " + Number(next.slug) + " · " + next.title + " →" : "Return to the course outline →"}
          </Link>
        </nav>
      </main>
    </>
  );
}
