import Link from "next/link";
import { aiAgentsModules, moduleHref } from "@/lib/ai-agents-course";
import { stages } from "@/lib/ai-agents-storyline";

// A map of the course: six stages, each a question, with the modules that answer it.
// Full form (overview): stacked stages joined by arrows. Compact form (module pages):
// one row of stages with the current module highlighted.
export function CourseMap({ current, compact = false }: { current?: number; compact?: boolean }) {
  if (compact) {
    return (
      <ol className="flex flex-wrap items-stretch gap-1 text-xs" aria-label="Course map">
        {stages.map((s, i) => {
          const active = current !== undefined && s.modules.includes(current);
          return (
            <li key={s.id} className="flex items-center gap-1">
              <span className={`rounded-md border px-2 py-1 ${active ? "border-teal-700 bg-teal-800 font-semibold text-white" : "border-slate-200 bg-white text-slate-600"}`}>
                {i + 1}. {s.name}
                {active && <span className="font-normal"> · module {current}</span>}
              </span>
              {i < stages.length - 1 && <span aria-hidden className="text-slate-400">→</span>}
            </li>
          );
        })}
      </ol>
    );
  }
  return (
    <ol className="space-y-2" aria-label="Course map">
      {stages.map((s, i) => (
        <li key={s.id}>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">Stage {i + 1} · {s.name}</p>
            <p className="mt-1 font-semibold leading-snug">{s.question}</p>
            <p className="mt-2 flex flex-wrap gap-2 text-sm">
              {s.modules.map((n) => {
                const m = aiAgentsModules[n - 1];
                return (
                  <Link key={n} href={moduleHref(m)} className="rounded-full border border-teal-700/40 bg-[#e7efeb] px-3 py-1 text-teal-900 no-underline hover:bg-teal-100">
                    {n}. {m.title}
                  </Link>
                );
              })}
            </p>
          </div>
          {i < stages.length - 1 ? (
            <p aria-hidden className="py-1 text-center text-slate-400">↓</p>
          ) : (
            <p className="pt-2 text-center text-sm text-slate-500">Each stage relies on the capabilities and evidence of the stages above it.</p>
          )}
        </li>
      ))}
    </ol>
  );
}
