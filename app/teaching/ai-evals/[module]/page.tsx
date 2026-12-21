import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoursePageFrame } from "@/app/components/CourseOverview";
import { aiEvalsCourse } from "@/lib/teaching-catalog";
import {
  aiEvalsCover, aiEvalsModules, findModule, moduleJsonLd, moduleHref, moduleMinutes, splitReference, videoFile, videoMinutes,
} from "@/lib/ai-evals-course";
import { moduleOpener, moduleStory, stageNumber, stageOf } from "@/lib/ai-evals-storyline";
import { OpenerVideo } from "../OpenerVideo";
import { LessonNotes } from "@/app/components/LessonNotes";
import { CourseMap } from "../CourseMap";

type Props = { params: Promise<{ module: string }> };

export function generateStaticParams() {
  return aiEvalsModules.map((m) => ({ module: m.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = findModule((await params).module);
  if (!m) return {};
  const title = `${m.title}: AI evaluation lessons | ${aiEvalsCourse.title}`;
  const description = `${m.intro} ${m.videos.length} video lessons with notes by Dr. Majid Memari.`;
  return {
    title, description, alternates: { canonical: moduleHref(m) },
    keywords: ["AI evaluation", "LLM evaluation", m.title, ...m.videos.map((v) => v.title)],
    openGraph: { title, description, url: moduleHref(m), type: "website", images: [{ url: aiEvalsCover, width: 1280, height: 720 }] },
    twitter: { card: "summary_large_image", title, description, images: [aiEvalsCover] },
  };
}

function fmt(min: number) {
  const s = Math.round(min * 60);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default async function ModulePage({ params }: Props) {
  const m = findModule((await params).module);
  if (!m) notFound();
  const i = aiEvalsModules.indexOf(m);
  const prev = aiEvalsModules[i - 1];
  const next = aiEvalsModules[i + 1];
  const story = moduleStory[m.number];
  const stage = stageOf(m.number);
  const opener = moduleOpener(m.number);
  const eqStart = m.videos.map((_, k) => 1 + m.videos.slice(0, k).reduce((a, v) => a + v.notes.formulas.length, 0));

  return (
    <CoursePageFrame title={aiEvalsCourse.title} href={aiEvalsCourse.href}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(moduleJsonLd(m)) }} />
      <article className="mx-auto max-w-3xl text-[#203955]">
        <header className="border-b border-slate-200 pb-8">
          <p className="text-sm font-semibold text-teal-800">Module {m.number} of {aiEvalsModules.length}</p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight sm:text-5xl">{m.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{m.intro}</p>
          <section aria-labelledby="fit-h" className="mt-6 rounded-lg border border-slate-200 bg-white p-5">
            <h2 id="fit-h" className="text-lg font-semibold">Context</h2>
            <p className="mt-1 text-sm text-slate-600">Stage {stageNumber(stage.id)}: {stage.name}. {stage.question}</p>
            <div className="mt-4"><CourseMap current={m.number} compact /></div>
            <p className="mt-4"><strong>Central question.</strong> {story.question}</p>
            <p className="mt-2"><strong>Builds on.</strong> {story.buildsOn}</p>
            <p className="mt-2"><strong>Case study.</strong> {story.example}</p>
            {opener && (
              <div className="mt-5">
                <OpenerVideo video={opener} title={`Module ${m.number} opener: ${m.title}`} label="Introductory lecture" />
              </div>
            )}
          </section>
          <p className="mt-3 text-sm text-slate-500">{m.videos.length} lessons · {Math.round(moduleMinutes(m))} min of recorded lecture</p>
          <nav aria-label="Lessons in this module" className="mt-6">
            <ol className="space-y-1 text-[0.95rem]">
              {m.videos.map((v, k) => (
                <li key={v.id}>
                  <span className="mr-2 tabular-nums text-slate-500">{m.number}.{k + 1}</span>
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
              {n > 0 && story.bridges[n - 1] && (
                <p className="mb-4 text-[0.95rem] italic text-slate-600">{story.bridges[n - 1]}</p>
              )}
              <p className="text-sm font-semibold text-teal-800">Lesson {m.number}.{n + 1}</p>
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
                    Video coming soon.
                  </div>
                )}
              </div>
              <LessonNotes notes={v.notes} module={m.number} firstEquation={eqStart[n]} />
              <div className="mt-6 text-[1.02rem] leading-relaxed">
                {v.readings.length > 0 && (
                  <div>
                    <h3 className="mt-6 text-lg font-semibold">References</h3>
                    <ol className="mt-2 list-decimal space-y-1 pl-5 text-[0.95rem]">
                      {v.readings.map((r) => {
                        const { text, url } = splitReference(r);
                        return (
                          <li key={r}>
                            {text}{" "}
                            {url && <a href={url} className="break-all text-teal-800 underline underline-offset-4">{url}</a>}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}
              </div>
            </section>
          );
        })}

        <section aria-labelledby="next-h" className="mt-10 rounded-lg border-l-4 border-teal-700 bg-[#e7efeb] p-5">
          <h2 id="next-h" className="text-lg font-semibold">{next ? "Next module" : "Conclusion"}</h2>
          <p className="mt-1">{story.leadsTo}</p>
          {next && <p className="mt-2"><Link href={moduleHref(next)} className="font-semibold text-teal-800 underline underline-offset-4">Continue to {next.number}. {next.title} →</Link></p>}
        </section>

        <p className="mt-3 text-sm italic text-slate-500">{m.source_note}</p>
        <nav aria-label="Module navigation" className="mt-8 flex flex-wrap justify-between gap-4">
          {prev ? <Link href={moduleHref(prev)} className="text-teal-800 underline underline-offset-4">← {prev.number}. {prev.title}</Link> : <span />}
          {next ? <Link href={moduleHref(next)} className="text-teal-800 underline underline-offset-4">{next.number}. {next.title} →</Link>
            : <Link href={aiEvalsCourse.href} className="text-teal-800 underline underline-offset-4">Back to the course overview</Link>}
        </nav>
      </article>
    </CoursePageFrame>
  );
}
