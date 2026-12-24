import type { Metadata } from "next";
import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { courseJsonLd, measurementCover, measurementParts, measurementPlaylist, partHref, totalLessons } from "@/lib/ai-measurement-course";
import { aiEvalsCourse, aiMeasurementCourse } from "@/lib/teaching-catalog";
import { CourseMap } from "./CourseMap";

const { title, summary, href } = aiMeasurementCourse;
const description =
  "A benchmark score is a measurement, and measurements can be modeled, checked and misused. This course applies the tools of measurement science to AI: item response models, adaptive testing, reliability, validity, distribution shift, leaderboards that people try to win, and decisions based on scores. Each lesson pairs a short animated lecture with a reading that adds the formulas, worked numbers and limits.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: href },
  keywords: ["AI evaluation", "AI measurement", "psychometrics", "item response theory", "Rasch model", "LLM benchmarks", "reliability", "validity", "leaderboards"],
  openGraph: { title, description, url: href, type: "website", images: [{ url: measurementCover, width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", title, description, images: [measurementCover] },
};

export default function AiMeasurementOverview() {
  return (
    <CoursePageFrame title={title} href={href}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd()) }} />
      <CourseOverview
        title={title}
        subtitle={summary}
        description={description}
        audience="Students, researchers and engineers who build, compare or rely on AI evaluations"
        format={`Self-paced · ${measurementParts.length} parts · ${totalLessons} animated lectures of 3 to 5 minutes with readings · about 2.5 hours of lecture`}
        facts={[{ label: "Instructor", value: "Majid Memari, Ph.D. (Computer Science)" }, { label: "Prerequisites", value: "Introductory probability and statistics" }]}
        action={{ label: "Begin Part 1", href: partHref(measurementParts[0]) }}
        outcomes={[
          "Separate the ability of a model from the difficulty of a test with item response models.",
          "Estimate abilities from right and wrong answers, and check the estimate on held-out answers.",
          "Find the sources of noise in a score, and plan a study that spends its budget on the largest one.",
          "Collect evidence that a test measures what it claims, and correct scores for contamination and shift.",
          "Protect a leaderboard from being gamed, and turn a score into a documented decision.",
        ]}
        curriculum={
          <div className="space-y-5">
            <p>The course has three regions. The first builds a model that connects hidden abilities to answers. The second asks if the resulting numbers are stable and mean what we think. The third looks at what happens when people act on them.</p>
            <CourseMap />
            <p className="rounded-md border-l-4 border-teal-700 bg-[#e7efeb] p-4"><strong>Running example.</strong> Maya has to choose an AI model that answers patient questions at a clinic. One candidate is strong on medication, the other on scheduling, and their benchmark scores are equal. The last part puts every tool together in one full audit of that choice.</p>
            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {measurementParts.map((p) => (
                <li key={p.slug} className="py-3">
                  <Link href={partHref(p)} className="font-semibold">{p.number}. {p.title}</Link>
                  <span className="block text-sm text-slate-700">{p.question}</span>
                  <span className="block text-sm text-slate-600">{p.lessons.length} lessons</span>
                </li>
              ))}
            </ol>
          </div>
        }
        resources={
          <div className="space-y-3">
            <p>Each lesson lists its own references. The method follows the textbook <a href="https://aimsbook.org">AI Measurement Science</a> by S. T. Truong and S. Koyejo (<a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>), and the topics follow the public outline of Stanford&rsquo;s <a href="https://web.stanford.edu/class/cs321m/">CS321M</a>. Scripts, examples and animations are original. The course is not affiliated with Stanford University.</p>
            <p>The lectures are also available in course order as a <a href={measurementPlaylist}>YouTube playlist</a>. For the practice of building evaluations, see <Link href={aiEvalsCourse.href}>{aiEvalsCourse.title}</Link>.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
