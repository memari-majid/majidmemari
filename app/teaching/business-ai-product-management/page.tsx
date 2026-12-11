import type { Metadata } from "next";
import Link from "next/link";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { book, leadershipBook, lessonPath, phases, universityCourses } from "@/lib/business-ai-product-management";
import { businessPmCourse } from "@/lib/teaching-catalog";

const { title, summary, href } = businessPmCourse;
const description = "A software company sees a chance to help retail support teams handle returns. Would a support director pay for an assistant that drafts replies? What happens when it quotes the wrong refund policy? Follow Relay, a fictional vendor, from its first customer interview to the decision to launch, revise, or stop.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: href },
  openGraph: { title, description, url: href },
  twitter: { card: "summary_large_image", title, description, images: ["/majid-memari.png"] },
};

export default function BusinessAiProductManagement() {
  return (
    <CoursePageFrame title={title} href={href}>
      <CourseOverview
        title={title}
        subtitle={summary}
        description={description}
        audience="Business students, product managers, and founders"
        format="15 weekly lessons with a worked case and guided readings"
        facts={[
          { label: "Prerequisites", value: "No coding experience required" },
          { label: "Access", value: "Free weekly readings. No paid AI tools required." },
        ]}
        action={{ label: "Start with Week 1", href: lessonPath("01") }}
        outcomes={[
          "Identify the buyer, the daily user, and the decision each needs the product to support.",
          "Compare an AI product idea with the current workflow and a simpler alternative using customer evidence.",
          "Estimate the cost per successful outcome and explain how pricing, demand, and human review affect the business case.",
          "Define acceptable performance, test costly mistakes, and decide when a person should take over.",
          "Use pilot results to recommend a wider launch, another trial, or a stop, and name the evidence that would change that decision.",
        ]}
        curriculum={
          <div className="space-y-7">
            {phases.map((phase) => (
              <div key={phase.title}>
                <h3 className="mb-2">{phase.title}</h3>
                <ul className="divide-y divide-slate-200 border-y border-slate-200">
                  {phase.weeks.map((week) => (
                    <li key={week.slug} className="py-2">
                      <Link href={lessonPath(week.slug)} className="inline-flex min-h-11 flex-wrap items-center gap-x-3 font-semibold">
                        <span className="min-w-14 text-xs">Week {Number(week.slug)}</span>
                        <span>{week.title}</span>
                      </Link>
                      <p className="pb-1 text-sm leading-relaxed text-slate-600 sm:pl-[4.25rem]">{week.summary}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        }
        resources={
          <div className="space-y-6">
            <div className="space-y-2">
              <h3>Recommended textbook</h3>
              <p><a href={book.href}><cite>{book.title}</cite></a> by {book.author} ({book.publisher}, {book.year}). {book.reason}</p>
              <p>The book is optional. Each lesson pairs a free reading with a chapter for readers who have access to the book.</p>
            </div>
            <div className="space-y-2">
              <h3>For product leaders</h3>
              <p><a href={leadershipBook.href}><cite>{leadershipBook.title}</cite></a> by {leadershipBook.author} ({leadershipBook.publisher}, {leadershipBook.year}). {leadershipBook.reason}</p>
            </div>
            <div className="space-y-2">
              <h3>University course references</h3>
              <ul className="space-y-3">
                {universityCourses.map((course) => (
                  <li key={course.href}>
                    <a href={course.href}>{course.school} · {course.title}</a>
                    <p>{course.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
