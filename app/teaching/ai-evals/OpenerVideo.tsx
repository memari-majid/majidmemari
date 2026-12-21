import type { Opener } from "@/lib/ai-evals-storyline";

export function OpenerVideo({ video, title, label }: { video: Opener; title: string; label: string }) {
  const min = Math.floor(video.seconds / 60);
  const sec = String(video.seconds % 60).padStart(2, "0");
  return (
    <figure className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="bg-slate-900">
        <iframe
          className="aspect-video w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtube}?rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <figcaption className="px-4 py-3 text-sm text-slate-600">
        <strong className="text-[#203955]">{label}</strong> · {min}:{sec}
      </figcaption>
    </figure>
  );
}
