// Text fields hold escaped HTML with inline MathML, produced by each course's exporter.
export type LessonNotesData = {
  summary: string;
  terms: { term: string; def: string }[];
  formulas: { label: string; note: string; mathml: string }[];
  example: { title: string; setup: string; steps: string[]; result: string } | null;
  exercise: { q: string; a: string } | null;
  pitfalls: string[];
  connects: string;
};

// Written notes for each lesson. They complement the recorded lecture with what is better read than heard:
// definitions, numbered equations, a worked example, an exercise. Equations are numbered within the module.
export function LessonNotes({ notes, module, firstEquation }: { notes: LessonNotesData; module: number; firstEquation: number }) {
  return (
    <div className="mt-6 space-y-6 text-[1.02rem] leading-relaxed">
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Summary</h3>
        <p className="mt-1" dangerouslySetInnerHTML={{ __html: notes.summary }} />
      </div>

      {notes.terms.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Definitions</h3>
          <dl className="mt-2 space-y-2">
            {notes.terms.map((t) => (
              <div key={t.term}>
                <dt className="inline font-semibold">{t.term}.</dt> <dd className="inline" dangerouslySetInnerHTML={{ __html: t.def }} />
              </div>
            ))}
          </dl>
        </div>
      )}

      {notes.formulas.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Equations</h3>
          <div className="mt-2 space-y-4">
            {notes.formulas.map((f, k) => (
              <div key={f.label}>
                <p className="text-[0.97rem] italic">{f.label}</p>
                <div className="flex items-center gap-4">
                  <div className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden py-1 text-lg" dangerouslySetInnerHTML={{ __html: f.mathml }} />
                  <span className="shrink-0 tabular-nums text-slate-600">({module}.{firstEquation + k})</span>
                </div>
                {f.note && <p className="text-[0.95rem] text-slate-600" dangerouslySetInnerHTML={{ __html: f.note }} />}
              </div>
            ))}
          </div>
        </div>
      )}

      {notes.example && (
        <div className="border-l-2 border-slate-400 pl-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Worked example</h3>
          <p className="mt-1 font-semibold">{notes.example.title}</p>
          <p className="mt-1" dangerouslySetInnerHTML={{ __html: notes.example.setup }} />
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {notes.example.steps.map((s) => <li key={s} dangerouslySetInnerHTML={{ __html: s }} />)}
          </ol>
          <p className="mt-2"><em>Result.</em> <span dangerouslySetInnerHTML={{ __html: notes.example.result }} /></p>
        </div>
      )}

      {notes.exercise && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Exercise</h3>
          <p className="mt-1" dangerouslySetInnerHTML={{ __html: notes.exercise.q }} />
          <details className="mt-2">
            <summary className="cursor-pointer text-[0.95rem] text-teal-800">Show solution</summary>
            <p className="mt-1" dangerouslySetInnerHTML={{ __html: notes.exercise.a }} />
          </details>
        </div>
      )}

      {notes.pitfalls.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Common errors</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">{notes.pitfalls.map((p) => <li key={p} dangerouslySetInnerHTML={{ __html: p }} />)}</ul>
        </div>
      )}

      {notes.connects && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Relation to other lessons</h3>
          <p className="mt-1" dangerouslySetInnerHTML={{ __html: notes.connects }} />
        </div>
      )}
    </div>
  );
}
