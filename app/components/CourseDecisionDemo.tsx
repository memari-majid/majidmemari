type Choice = { label: string; feedback: string };

export function CourseDecisionDemo({ title, scenario, question, choices }: {
  title: string;
  scenario: string;
  question: string;
  choices: Choice[];
}) {
  return (
    <section id="demo" aria-labelledby="demo-title" className="scroll-mt-24 space-y-3 rounded-md border border-teal-900/20 bg-teal-50/60 p-5">
      <h3 id="demo-title">{title}</h3>
      <p>{scenario}</p>
      <p className="font-semibold">{question}</p>
      {choices.map(({ label, feedback }) => (
        <details key={label} name="demo-decision" className="rounded border border-slate-300 bg-white px-4">
          <summary className="cursor-pointer py-3 font-semibold text-teal-800 focus-visible:outline focus-visible:outline-2">{label}</summary>
          <p className="pb-4">{feedback}</p>
        </details>
      ))}
    </section>
  );
}
