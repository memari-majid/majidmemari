import type { Metadata } from "next";
import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { aiEvalsCourse } from "@/lib/teaching-catalog";
import {
  aiEvalsCover, aiEvalsModules, courseJsonLd, moduleHref, moduleMinutes, totalHours, totalVideos,
} from "@/lib/ai-evals-course";
import { courseIntroVideo, moduleStory, runningCase } from "@/lib/ai-evals-storyline";
import { OpenerVideo } from "./OpenerVideo";
import { CourseMap } from "./CourseMap";
import coreReferences from "@/content/ai-evals-core-references.json";
import { splitReference } from "@/lib/ai-evals-course";

const { title, summary, href } = aiEvalsCourse;
const description =
  "This course treats the evaluation of AI systems as a problem of scientific measurement. It covers construct validity and reliability, statistical inference for evaluation results, benchmark design, human and model-based grading, the evaluation of retrieval-augmented and agentic systems, truthfulness and calibration, fairness, robustness, privacy, and the use of evaluation evidence in governance and production. Each lesson pairs a recorded lecture with written notes: definitions, numbered equations, a worked example, an exercise and references.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: href },
  keywords: ["AI evaluation course", "LLM evaluation", "trustworthy AI", "AI evals", "LLM as a judge", "benchmarks",
    "agent evaluation", "RAG evaluation", "hallucination", "calibration", "AI fairness", "red teaming", "NIST AI RMF", "EU AI Act"],
  openGraph: { title: `${title}: an AI evaluation course`, description, url: href, type: "website", images: [{ url: aiEvalsCover, width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", title, description, images: [aiEvalsCover] },
};

export default function AiEvalsOverview() {
  const first = aiEvalsModules[0];
  return (
    <CoursePageFrame title={title} href={href}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd()) }} />
      <CourseOverview
        title={title}
        subtitle={summary}
        description={description}
        audience="AI engineers, researchers, students and technical leaders who build or assess language model systems"
        format={`Self-paced · ${aiEvalsModules.length} modules · ${totalVideos} lectures with written notes · about ${Math.round(totalHours * 2) / 2} hours of recorded lecture`}
        facts={[{ label: "Instructor", value: "Majid Memari, Ph.D. (Computer Science)" }, { label: "Prerequisites", value: "Introductory probability and statistics; working familiarity with large language models" }]}
        action={{ label: "Begin Module 1", href: moduleHref(first) }}
        outcomes={[
          "Turn product goals into valid, reliable metrics, and report every score with honest uncertainty.",
          "Build eval sets from error analysis, run human evaluation, and validate LLM judges against human labels.",
          "Evaluate RAG systems and agents, including trajectories, cost, reliability and multi-agent failures.",
          "Measure truthfulness, calibration, fairness, robustness, privacy and explanation faithfulness.",
          "Map evidence to NIST and EU AI Act duties, write evaluation reports, and run evals in CI and production.",
        ]}
        curriculum={
          <div className="space-y-5">
            <p>The course follows one path in five stages. Each stage answers a question you have to settle before you can trust an AI system, and each module answers one part of it. Each stage depends on the evidence established in the one before, and the final module returns to the second stage.</p>
            <OpenerVideo video={courseIntroVideo} title="Evaluating AI Systems: course structure" label="Introductory lecture: course structure" />
            <CourseMap />
            <p className="rounded-md border-l-4 border-teal-700 bg-[#e7efeb] p-4"><strong>Running case study.</strong> {runningCase}</p>
            <p>Each module begins with a short introductory lecture that places it within this structure and states its central question. The lessons follow, each consisting of a recorded lecture and written notes. Lessons are numbered by module (for example, Lesson 3.2) and can be studied independently.</p>
            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {aiEvalsModules.map((m) => (
                <li key={m.slug} className="py-3">
                  <Link href={moduleHref(m)} className="font-semibold">{m.number}. {m.title}</Link>
                  <span className="block text-sm text-slate-700">{moduleStory[m.number].question}</span>
                  <span className="block text-sm text-slate-600">
                    {m.videos.length} lessons · {Math.round(moduleMinutes(m))} min of lecture
                  </span>
                </li>
              ))}
            </ol>
          </div>
        }
        resources={
          <div className="space-y-3">
            <p>Each lesson lists its own references. The works below are the core sources for the course as a whole.</p>
            <ol className="list-decimal space-y-1 pl-5 text-[0.95rem]">
              {coreReferences.map((r) => {
                const { text, url } = splitReference(r);
                return <li key={r}>{text} {url && <a href={url} className="break-all">{url}</a>}</li>;
              })}
            </ol>
            <p>The recorded lectures are also available, in course order, as a <a href="https://www.youtube.com/playlist?list=PLGphLmRa7K-I">YouTube playlist</a>. Lectures, examples and figures are original; factual claims are drawn from the cited sources.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
