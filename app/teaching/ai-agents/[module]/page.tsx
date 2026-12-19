import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoursePageFrame } from "@/app/components/CourseOverview";
import { aiAgentsCourse } from "@/lib/teaching-catalog";
import {
  aiAgentsCover, aiAgentsInstructor, aiAgentsModules, findModule, moduleJsonLd, moduleHref, moduleMinutes, splitReference, videoFile, videoMinutes,
} from "@/lib/ai-agents-course";

type Props = { params: Promise<{ module: string }> };

export function generateStaticParams() {
  return aiAgentsModules.map((m) => ({ module: m.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = findModule((await params).module);
  if (!m) return {};
  const title = `${m.title}: free AI agents lessons | ${aiAgentsCourse.title}`;
  const description = `${m.intro} ${m.videos.length} free video lessons with notes by Dr. Majid Memari.`;
  return {
    title, description, alternates: { canonical: moduleHref(m) },
    keywords: ["AI agents", m.title, ...m.videos.map((v) => v.title)],
    openGraph: { title, description, url: moduleHref(m), type: "website", images: [{ url: aiAgentsCover, width: 1280, height: 720 }] },
    twitter: { card: "summary_large_image", title, description, images: [aiAgentsCover] },
  };
}

function fmt(min: number) {
  const s = Math.round(min * 60);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default async function ModulePage({ params }: Props) {
  const m = findModule((await params).module);
  if (!m) notFound();
  const i = aiAgentsModules.indexOf(m);
  const prev = aiAgentsModules[i - 1];
  const next = aiAgentsModules[i + 1];

  return (
    <CoursePageFrame title={aiAgentsCourse.title} href={aiAgentsCourse.href}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(moduleJsonLd(m)) }} />
      <article className="mx-auto max-w-3xl text-[#203955]">
        <header className="border-b border-slate-200 pb-8">
          <p className="text-sm font-semibold text-teal-800">Module {m.number} of {aiAgentsModules.length}</p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight sm:text-5xl">{m.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{m.intro}</p>
          <p className="mt-3 text-sm text-slate-500">{m.videos.length} videos · about {Math.round(moduleMinutes(m))} min of video</p>
          <nav aria-label="Topics in this module" className="mt-6">
            <ol className="list-decimal space-y-1 pl-5 text-[0.95rem]">
              {m.videos.map((v) => (
                <li key={v.id}>
                  <a href={`#${v.id}`} className="text-teal-800 underline underline-offset-4">{v.title}</a>
                  <span className="text-slate-500"> · {fmt(videoMinutes(v))}</span>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        {m.videos.map((v, n) => {
          const file = videoFile(v.id);
          return (
            <section key={v.id} id={v.id} aria-labelledby={`${v.id}-h`} className="scroll-mt-24 border-b border-slate-200 py-10">
              <p className="text-sm font-semibold text-teal-800">Topic {n + 1}</p>
              <h2 id={`${v.id}-h`} className="mt-1 font-serif text-3xl font-medium tracking-tight">{v.title}</h2>
              <div className="mt-5 overflow-hidden rounded-lg bg-slate-900 shadow-sm">
                {file ? (
                  <iframe
                    className="aspect-video w-full"
                    src={`https://www.youtube-nocookie.com/embed/${file.youtube}?rel=0`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex aspect-video w-full items-center justify-center p-6 text-center text-slate-300">
                    Video coming soon. The reading below covers the same material.
                  </div>
                )}
              </div>
              <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed">
                <p>{v.intro}</p>
                {v.sections.map((s) => (
                  <div key={s.title}>
                    <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-1">{s.text}</p>
                  </div>
                ))}
                <p className="mt-6 rounded-md border-l-4 border-teal-700 bg-[#e7efeb] p-4"><strong>Key takeaway.</strong> {v.takeaway}</p>
                {v.check && (
                  <details className="rounded-md border border-slate-200 p-4">
                    <summary className="cursor-pointer font-semibold">Check your understanding: {v.check.question}</summary>
                    <p className="mt-2">{v.check.answer}</p>
                  </details>
                )}
                {v.readings.length > 0 && (
                  <div>
                    <h3 className="mt-6 text-lg font-semibold">Further reading</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.95rem]">
                      {v.readings.map((r) => {
                        const { text, url } = splitReference(r);
                        return (
                          <li key={r}>
                            {text}{" "}
                            {url && <a href={url} className="break-all text-teal-800 underline underline-offset-4">{url}</a>}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          );
        })}

        <p className="mt-8 text-sm text-slate-600"><strong>About the instructor.</strong> {aiAgentsInstructor} <a href="/about" className="text-teal-800 underline underline-offset-4">About Majid</a></p>
        <p className="mt-3 text-sm italic text-slate-500">{m.source_note} Not affiliated with or endorsed by Stanford.</p>
        <nav aria-label="Module navigation" className="mt-8 flex flex-wrap justify-between gap-4">
          {prev ? <Link href={moduleHref(prev)} className="text-teal-800 underline underline-offset-4">← {prev.number}. {prev.title}</Link> : <span />}
          {next ? <Link href={moduleHref(next)} className="text-teal-800 underline underline-offset-4">{next.number}. {next.title} →</Link>
            : <Link href={aiAgentsCourse.href} className="text-teal-800 underline underline-offset-4">Back to the course overview</Link>}
        </nav>
      </article>
    </CoursePageFrame>
  );
}
