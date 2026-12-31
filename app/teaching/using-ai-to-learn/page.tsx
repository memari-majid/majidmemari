import type { Metadata } from "next";
import { CourseOverview, CoursePageFrame } from "@/app/components/CourseOverview";
import { CourseDecisionDemo } from "@/app/components/CourseDecisionDemo";
import { usingAiToLearnCourse } from "@/lib/teaching-catalog";

const { title, href } = usingAiToLearnCourse;
const description = "Use AI so that you do more of the thinking, not less. This guide shows which uses help you learn, which get in the way, and how to check what you can do on your own.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: href },
  openGraph: { title, description, url: href },
  twitter: { card: "summary_large_image", title, description, images: ["/majid-memari.png"] },
};

const uses = [
  { task: "Reading", helps: "“Ask me questions about this chapter, one at a time.”", hurts: "“Summarize this so I don’t have to read it.”" },
  { task: "Writing", helps: "“What are the two weakest points? Don’t suggest fixes.”", hurts: "“Write a first draft for me.”" },
  { task: "Solving a problem", helps: "“Give me one hint about my next step.”", hurts: "“Solve this and show the steps.”" },
  { task: "Fixing code", helps: "“Explain this error. Don’t rewrite my code.”", hurts: "Pasting in the whole task and running what comes back" },
  { task: "Studying for an exam", helps: "“Here are the questions I wrote. What did I miss?”", hurts: "Reading AI questions and answers side by side" },
];

const prompts = [
  { name: "Find my weak spots", text: "Here is my draft answer. Tell me which parts are weakest and why. Do not fix them or rewrite anything." },
  { name: "Quiz me", text: "Ask me five questions about [topic], one at a time. Wait for my answer and my reason before you respond. Make them harder when I get one right." },
  { name: "Mix the problems", text: "Give me four short problems that need different methods from this list: [methods]. Don’t tell me which method fits each one. Ask me to choose and explain why." },
];

export default function UsingAiToLearnPage() {
  return (
    <CoursePageFrame title={title} href={href}>
      <CourseOverview
        title={title}
        eyebrow="Full course in development"
        description={description}
        audience="Students in any subject"
        format="One-page guide with a short study decision"
        action={{ label: "Try the study decision", href: "#demo" }}
        outcomes={[
          "Make a first attempt before asking AI for help.",
          "Ask for questions, hints and weak spots instead of finished answers.",
          "Check important AI claims against course materials or original sources.",
          "Show what you can do with the AI closed, and say clearly how you used it.",
        ]}
        curriculum={
          <div className="space-y-8">
            <p>The full course is still being developed. The guide below is ready to use now.</p>
            <CourseDecisionDemo
              title="Two days before the exam"
              scenario="A student asks AI for a practice exam with solutions. They read each question, then its solution, and every step makes sense."
              question="What should the student do next?"
              choices={[
                { label: "Move on, because every solution made sense", feedback: "Following a solution shows that you understand it. It does not show that you can produce it. The exam asks for the second." },
                { label: "Ask AI for an easier explanation of each solution", feedback: "This can help with a step that was unclear. It is still reading, though, so the student has not yet tested what they can do." },
                { label: "Close the solutions and solve new questions first", feedback: "Now the student finds out what they can do alone. Writing a few questions first helps too, because it means deciding what matters in the course." },
              ]}
            />
            <div className="space-y-3">
              <h3>Try it first</h3>
              <p>Write your own answer before you open an AI tool, even if it is rough or wrong. For an essay, write your main claim. For a problem, write your first step. For code, write what each part should do.</p>
            </div>
            <div className="space-y-3">
              <h3 id="uses-title">Uses that help and uses that hurt</h3>
              <dl aria-labelledby="uses-title" className="divide-y divide-slate-300 border-y border-slate-300">
                {uses.map(({ task, helps, hurts }) => (
                  <div key={task} className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-[8rem_1fr_1fr]">
                    <dt className="font-semibold">{task}</dt>
                    <dd><span className="block text-sm font-semibold text-teal-800">Helps you learn</span>{helps}</dd>
                    <dd><span className="block text-sm font-semibold text-slate-600">Gets in the way</span>{hurts}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="space-y-3">
              <h3>Prompts you can copy</h3>
              {prompts.map(({ name, text }) => (
                <div key={name}>
                  <p className="font-semibold">{name}</p>
                  <blockquote className="mt-1 border-l-4 border-teal-800/40 pl-4">{text}</blockquote>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              <h3>Check what it tells you</h3>
              <p>AI can sound sure and still be wrong. It can also agree with you when you are wrong. Check important claims against your course materials or the original source. Open every source it cites and make sure it says what AI claims. For code or math, test the result yourself.</p>
            </div>
            <div className="space-y-3">
              <h3>Close the AI and check yourself</h3>
              <p>Before you turn in your work, put the AI and your notes away for five minutes. Then say or write:</p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>My main point or answer, in my own words.</li>
                <li>Why I believe it is right.</li>
                <li>How I would handle a similar problem with different details.</li>
              </ol>
              <p>If you get stuck on one, go back to that part.</p>
            </div>
            <div className="space-y-3">
              <h3>Say how you used it</h3>
              <p>Name the tool, say what it helped with, and say how you checked the result. “I used AI” is too vague. This is clear: “I used [tool and version] to point out weak spots in my draft. I made the changes myself and checked both sources it questioned.”</p>
              <p>Each class and assignment can have its own AI rules. Follow those first.</p>
            </div>
          </div>
        }
        resources={
          <div className="space-y-3">
            <p><a href="https://doi.org/10.1073/pnas.2422633122">Bastani et al. (2025)</a> studied nearly a thousand high school math students. Those who practiced with a plain chatbot did worse than students without one after access ended. A version with learning safeguards largely avoided this.</p>
            <p><a href="https://doi.org/10.1038/s41598-025-97652-6">Kestin et al. (2025)</a> compared a carefully designed AI tutor with an active physics class. Students learned more with the tutor.</p>
            <p><a href="https://doi.org/10.1177/1529100612453266">Dunlosky et al. (2013)</a> reviewed ten study methods. Practice testing and spreading out practice were rated most useful.</p>
            <p>The guide was inspired in part by <a href="https://www.youtube.com/watch?v=RMt6D0oxBDg">Cynthia Bailey’s lecture on AI and learning</a> from Stanford’s CS193T, Thinking with AI. This page is independent and not affiliated with Stanford.</p>
          </div>
        }
      />
    </CoursePageFrame>
  );
}
