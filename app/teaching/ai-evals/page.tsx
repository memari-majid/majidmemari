import type { Metadata } from "next";
import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { aiEvalsCourse } from "@/lib/teaching-catalog";
import {
  aiEvalsCover, aiEvalsInstructor, aiEvalsModules, courseJsonLd, moduleHref, moduleMinutes, totalHours, totalVideos,
} from "@/lib/ai-evals-course";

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
            <p>Each module opens with a short introduction, then alternates video and reading. Every video stands on its own and ends with a key takeaway and a check question, so you can skip around or revisit a single topic.</p>
            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {aiEvalsModules.map((m) => (
                <li key={m.slug} className="py-3">
                  <Link href={moduleHref(m)} className="font-semibold">{m.number}. {m.title}</Link>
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
            <p>Prefer YouTube? Watch every video in order in the <a href="https://www.youtube.com/playlist?list=PLGphLmRa7K-I">Trustworthy AI Evaluation playlist</a>.</p>
            <p>This is an original course. The narration, examples and visuals are original, and the facts come from the papers, standards and reports cited on each module page.</p>
            <p>The <a href="https://www.nist.gov/itl/ai-risk-management-framework">NIST AI Risk Management Framework</a> is a good companion read. Each module page lists the papers behind every video.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
