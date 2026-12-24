import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoursePageFrame } from "@/app/components/CourseOverview";
import { findPart, measurementCover, measurementParts, partHref, partJsonLd, referenceLink } from "@/lib/ai-measurement-course";
import { aiMeasurementCourse } from "@/lib/teaching-catalog";
import { CourseMap } from "../CourseMap";

type Props = { params: Promise<{ part: string }> };

const link = "text-teal-800 underline underline-offset-4";
const label = "text-sm font-semibold uppercase tracking-wide text-slate-500";

export function generateStaticParams() {
  return measurementParts.map((p) => ({ part: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findPart((await params).part);
  if (!p) return {};
  const title = `${p.title} | ${aiMeasurementCourse.title}`;
  return {
    title, description: p.intro, alternates: { canonical: partHref(p) },
    keywords: ["AI evaluation", "AI measurement", ...p.lessons.flatMap((v) => v.terms)],
    openGraph: { title, description: p.intro, url: partHref(p), type: "website", images: [{ url: measurementCover, width: 1280, height: 720 }] },
    twitter: { card: "summary_large_image", title, description: p.intro, images: [measurementCover] },
  };
}

export default async function PartPage({ params }: Props) {
  const p = findPart((await params).part);
  if (!p) notFound();
  const prev = measurementParts[p.number - 2];
  const next = measurementParts[p.number];

  return (
    <CoursePageFrame title={aiMeasurementCourse.title} href={aiMeasurementCourse.href}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(partJsonLd(p)) }} />
      <article className="mx-auto max-w-3xl text-[#203955]">
        <header className="border-b border-slate-200 pb-8">
          <p className="text-sm font-semibold text-teal-800">Part {p.number} of {measurementParts.length}</p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{p.intro}</p>
          <p className="mt-4"><strong>Central question.</strong> {p.question}</p>
          <div className="mt-6"><CourseMap current={p.number} /></div>
          <nav aria-label="Lessons in this part" className="mt-6">
            <ol className="space-y-1 text-[0.95rem]">
              {p.lessons.map((v, k) => (
                <li key={v.id}>
                  <span className="mr-2 tabular-nums text-slate-500">{p.number}.{k + 1}</span>
                  <a href={`#${v.id}`} className={link}>{v.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        {p.lessons.map((v, k) => (
          <section key={v.id} id={v.id} aria-labelledby={`${v.id}-h`} className="scroll-mt-24 border-b border-slate-200 py-10">
            <p className="text-sm font-semibold text-teal-800">Lesson {p.number}.{k + 1}</p>
            <h2 id={`${v.id}-h`} className="mt-1 font-serif text-3xl font-medium tracking-tight">{v.title}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{v.summary}</p>
            <div className="mt-5 overflow-hidden rounded-lg bg-slate-900 shadow-sm">
              <iframe
                className="aspect-video w-full"
                src={`https://www.youtube-nocookie.com/embed/${v.youtube}?rel=0`}
                title={v.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed">
              {v.notes.map((n) => (
                <div key={n.title}>
                  <h3 className="text-lg font-semibold">{n.title}</h3>
                  <p className="mt-1 break-words" dangerouslySetInnerHTML={{ __html: n.html }} />
                </div>
              ))}
              <p className="rounded-md border-l-4 border-teal-700 bg-[#e7efeb] p-4"><strong>Key idea.</strong> {v.takeaway}</p>
              <p><strong>Check yourself.</strong> {v.question}</p>
              <div>
                <h3 className={label}>References</h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-[0.95rem]">
                  {v.references.map((r) => {
                    const url = referenceLink(r);
                    return <li key={r}>{r} {url && <a href={url} className={`break-all ${link}`}>{url}</a>}</li>;
                  })}
                </ol>
              </div>
            </div>
          </section>
        ))}

        <section aria-labelledby="next-h" className="mt-10 rounded-lg border-l-4 border-teal-700 bg-[#e7efeb] p-5">
          <h2 id="next-h" className="text-lg font-semibold">{next ? "Next part" : "Conclusion"}</h2>
          <p className="mt-1">{p.leadsTo}</p>
        </section>
        <nav aria-label="Part navigation" className="mt-8 flex flex-wrap justify-between gap-4">
          {prev ? <Link href={partHref(prev)} className={link}>← {prev.number}. {prev.title}</Link> : <span />}
          {next ? <Link href={partHref(next)} className={link}>{next.number}. {next.title} →</Link>
            : <Link href={aiMeasurementCourse.href} className={link}>Back to the course overview</Link>}
        </nav>
      </article>
    </CoursePageFrame>
  );
}
