import type { VideoNotes as Notes } from "@/lib/ai-evals-course";

// Companion notes shown under each video. They add what video does badly (formulas, numbers to work through,
// terms to look up, an exercise) instead of repeating the narration.
export function VideoNotes({ notes }: { notes: Notes }) {
  return (
    <div className="mt-6 space-y-6 text-[1.02rem] leading-relaxed">
      <p className="text-lg text-slate-700">{notes.summary}</p>

      {notes.formulas.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold">Formulas</h3>
          <div className="mt-2 space-y-3">
            {notes.formulas.map((f) => (
              <div key={f.label} className="rounded-md border border-slate-200 bg-white px-4 py-3">
                <p className="text-sm font-semibold text-teal-800">{f.label}</p>
                <div className="my-2 overflow-x-auto overflow-y-hidden py-1 text-lg" dangerouslySetInnerHTML={{ __html: f.mathml }} />
                {f.note && <p className="text-sm text-slate-600">{f.note}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {notes.example && (
        <div className="rounded-md border-l-4 border-teal-700 bg-[#e7efeb] p-4">
          <h3 className="text-lg font-semibold">Worked example: {notes.example.title}</h3>
          <p className="mt-1">{notes.example.setup}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {notes.example.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <p className="mt-2"><strong>So:</strong> {notes.example.result}</p>
        </div>
      )}

      {notes.terms.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold">Key terms</h3>
          <dl className="mt-2 space-y-1 text-[0.97rem]">
            {notes.terms.map((t) => (
              <div key={t.term}><dt className="inline font-semibold">{t.term}.</dt> <dd className="inline">{t.def}</dd></div>
            ))}
          </dl>
        </div>
      )}

      {notes.exercise && (
        <details className="rounded-md border border-slate-200 p-4">
          <summary className="cursor-pointer font-semibold">Try it: {notes.exercise.q}</summary>
          <p className="mt-2">{notes.exercise.a}</p>
        </details>
      )}

      {notes.pitfalls.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold">Watch out for</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">{notes.pitfalls.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      )}

      {notes.connects && <p className="text-[0.97rem] text-slate-600"><strong>How it connects.</strong> {notes.connects}</p>}
    </div>
  );
}
