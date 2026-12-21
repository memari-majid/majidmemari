import type { Metadata } from "next";
import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { aiEvalsCourse } from "@/lib/teaching-catalog";
import {
  aiEvalsCover, aiEvalsInstructor, aiEvalsModules, courseJsonLd, moduleHref, moduleMinutes, totalHours, totalVideos,
} from "@/lib/ai-evals-course";
import { courseIntroVideo, moduleStory, runningCase } from "@/lib/ai-evals-storyline";
import { OpenerVideo } from "./OpenerVideo";
import { CourseMap } from "./CourseMap";

const { title, summary, href } = aiEvalsCourse;
const description =
  "A course by Dr. Majid Memari (Ph.D. in Computer Science). Learn to evaluate AI systems with scientific rigor, from measurement, validity and statistics to judges, RAG and agent evaluation, truthfulness, fairness, robustness, privacy, governance and evals in production. Each module pairs short narrated videos with a reading you can study at your own pace.";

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
        format={`Self-paced · ${aiEvalsModules.length} modules · ${totalVideos} videos · about ${Math.round(totalHours * 2) / 2} hours of video`}
        facts={[{ label: "Instructor", value: "Dr. Majid Memari, Ph.D. in Computer Science, about 10 years in AI" }, { label: "Prerequisites", value: "Basic statistics and some experience with language models" }]}
        action={{ label: "Start the first module", href: moduleHref(first) }}
        outcomes={[
          "Turn product goals into valid, reliable metrics, and report every score with honest uncertainty.",
          "Build eval sets from error analysis, run human evaluation, and validate LLM judges against human labels.",
          "Evaluate RAG systems and agents, including trajectories, cost, reliability and multi-agent failures.",
          "Measure truthfulness, calibration, fairness, robustness, privacy and explanation faithfulness.",
          "Map evidence to NIST and EU AI Act duties, write evaluation reports, and run evals in CI and production.",
        ]}
        curriculum={
          <div className="space-y-5">
            <p>The course follows one path in five stages. Each stage answers a question you have to settle before you can trust an AI system, and each module answers one part of it. Read the map from top to bottom: every stage builds on the evidence from the one before, and the last module loops back to the start.</p>
            <OpenerVideo video={courseIntroVideo} title="Evaluating AI Systems: how the course fits together" label="Start here: how the course fits together" />
            <CourseMap />
            <p className="rounded-md border-l-4 border-teal-700 bg-[#e7efeb] p-4"><strong>One system, start to finish.</strong> {runningCase}</p>
            <p>Each module opens with a two minute video that shows where it sits on the map, recaps what came before and sets the question. Then come the lesson videos and readings. Each lesson also works on its own, so you can come back to a single topic later.</p>
            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {aiEvalsModules.map((m) => (
                <li key={m.slug} className="py-3">
                  <Link href={moduleHref(m)} className="font-semibold">{m.number}. {m.title}</Link>
                  <span className="block text-sm text-slate-700">{moduleStory[m.number].question}</span>
                  <span className="block text-sm text-slate-600">
                    {m.videos.length} videos · about {Math.round(moduleMinutes(m))} min
                  </span>
                </li>
              ))}
            </ol>
          </div>
        }
        resources={
          <div className="space-y-3">
            <p><strong>About the instructor.</strong> {aiEvalsInstructor} <a href="/about">More about Majid</a>.</p>
            <p>Prefer YouTube? Watch every video in order in the <a href="https://www.youtube.com/playlist?list=PLGphLmRa7K-I">Evaluating AI Systems playlist</a>.</p>
            <p>This is an original course. The narration, examples and visuals are original, and the facts come from the papers, standards and reports cited on each module page.</p>
            <p>The <a href="https://www.nist.gov/itl/ai-risk-management-framework">NIST AI Risk Management Framework</a> is a good companion read. Each module page lists the papers behind every video.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
