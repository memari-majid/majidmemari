import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoursePageFrame } from "@/app/components/CourseOverview";
import { AI_AGENTS_VIDEO_BASE, agentModules, clock } from "@/lib/ai-agents-course";
import { aiAgentsCourse } from "@/lib/teaching-catalog";
import styles from "./module.module.css";

type Props = { params: Promise<{ module: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => agentModules.map(({ slug }) => ({ module: slug }));

const find = async ({ params }: Props) => {
  const { module: slug } = await params;
  return agentModules.find((item) => item.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title: name, intro, slug } = await find(props);
  const title = `${name} | ${aiAgentsCourse.title}`;
  const url = `${aiAgentsCourse.href}/${slug}`;
  return { title, description: intro, alternates: { canonical: url }, openGraph: { title, description: intro, url } };
}

function Linked({ text }: { text: string }) {
  return text.split(/(https?:\/\/\S+?)(?=[.,;)]*(?:\s|$))/).map((part, i) =>
    i % 2 ? <a key={i} href={part}>{part}</a> : part);
}

export default async function AiAgentsModulePage(props: Props) {
  const current = await find(props);
  const previous = agentModules[current.number - 2];
  const next = agentModules[current.number];
  return (
    <CoursePageFrame title={aiAgentsCourse.title} href={aiAgentsCourse.href}>
      <article className={styles.module}>
        <p className={styles.eyebrow}>Module {current.number} of {agentModules.length}</p>
        <h1>{current.title}</h1>
        <p className={styles.intro}>{current.intro}</p>
        <nav aria-label="Topics in this module" className={styles.topics}>
          <ol>
            {current.videos.map(({ id, title, seconds }) => (
              <li key={id}><a href={`#${id}`}>{title}</a>{seconds && <span> {clock(seconds)}</span>}</li>
            ))}
          </ol>
        </nav>
        {current.videos.map((video) => (
          <section key={video.id} id={video.id} aria-labelledby={`${video.id}-title`} className={styles.topic}>
            <h2 id={`${video.id}-title`}>{video.title}</h2>
            {AI_AGENTS_VIDEO_BASE && video.seconds && (
              <video controls preload="none" playsInline poster={`/teaching/ai-agents/${video.file}.jpg`} aria-label={video.title}>
                <source src={`${AI_AGENTS_VIDEO_BASE}/${video.file}.mp4`} type="video/mp4" />
                <track kind="captions" srcLang="en" label="English" src={`/teaching/ai-agents/${video.file}.vtt`} />
              </video>
            )}
            <p>{video.intro}</p>
            {video.sections.map((section) => (
              <div key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
              </div>
            ))}
            <p className={styles.takeaway}><strong>Key takeaway.</strong> {video.takeaway}</p>
            {video.quiz && (
              <details className={styles.check}>
                <summary><strong>Check your understanding.</strong> {video.quiz.question}</summary>
                <p>{video.quiz.answer}</p>
              </details>
            )}
            <details className={styles.sources}>
              <summary>Further reading</summary>
              <ul>{video.sources.map((source) => <li key={source}><Linked text={source} /></li>)}</ul>
            </details>
          </section>
        ))}
        <p className={styles.credit}><Linked text={current.credit} /> Not affiliated with or endorsed by Stanford.</p>
        <nav aria-label="Modules" className={styles.pager}>
          {previous ? <Link href={`${aiAgentsCourse.href}/${previous.slug}`}>← {previous.title}</Link> : <span />}
          {next && <Link href={`${aiAgentsCourse.href}/${next.slug}`}>{next.title} →</Link>}
        </nav>
      </article>
    </CoursePageFrame>
  );
}
