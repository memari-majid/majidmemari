import Link from "next/link";
import { measurementParts, partHref, regions } from "@/lib/ai-measurement-course";

// The three regions of the course map that opens every lecture, with the parts in each.
export function CourseMap({ current }: { current?: number }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-3" aria-label="Course map">
      {regions.map((r) => (
        <li key={r.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="font-semibold text-teal-800">{r.name}</p>
          <p className="mt-1 text-sm leading-snug text-slate-600">{r.question}</p>
          <ol className="mt-3 space-y-1 text-sm">
            {measurementParts.filter((p) => p.region === r.id).map((p) => (
              <li key={p.slug}>
                {p.number === current
                  ? <span aria-current="page" className="block rounded bg-teal-800 px-2 py-0.5 font-semibold text-white">{p.number}. {p.title}</span>
                  : <Link href={partHref(p)} className="block px-2 py-0.5 text-teal-800 underline underline-offset-4">{p.number}. {p.title}</Link>}
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
