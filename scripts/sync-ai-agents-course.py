#!/usr/bin/env python3
"""Build content/ai-agents-course.json, captions and posters for /teaching/ai-agents.

  python3 scripts/sync-ai-agents-course.py <my_courses checkout> <finished video folder> [--ffmpeg PATH]

Reads lesson.json files from courses/ai-agents/videos and <videos>/<module>/<slug>.{mp4,srt}.
MP4 files are hosted outside this repository (see AI_AGENTS_VIDEO_BASE in lib/ai-agents-course.ts).
"""
import argparse, ast, json, re, subprocess
from pathlib import Path

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument("repo", type=Path)
ap.add_argument("videos", type=Path)
ap.add_argument("--ffmpeg", default="ffmpeg")
args = ap.parse_args()
site = Path(__file__).resolve().parents[1]
source = args.repo / "courses/ai-agents/videos"
public = site / "public/teaching/ai-agents"

# Module introductions and spoken-to-written spellings live in the course repo's page exporter.
tables = {}
for node in ast.parse((source / "export_pages.py").read_text("utf-8")).body:
    if isinstance(node, ast.Assign) and getattr(node.targets[0], "id", "") in ("INTRO", "SPOKEN"):
        tables[node.targets[0].id] = ast.literal_eval(node.value)


def written(text, captions=False):
    for spoken, replacement in tables["SPOKEN"].items():
        if captions and "video" in spoken:
            continue
        text = re.sub(rf"(?<![A-Za-z]){re.escape(spoken)}(?![A-Za-z])", replacement, text)
    return text


def sentence_case(text):
    text = re.sub(r"^So, ", "", text)
    return text[:1].upper() + text[1:]


def seconds(path):
    err = subprocess.run([args.ffmpeg, "-hide_banner", "-i", str(path)], capture_output=True, text=True).stderr
    h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err).groups()
    return round(int(h) * 3600 + int(m) * 60 + float(s))


modules = []
for number, folder in enumerate(sorted(p for p in source.glob("m*-*") if p.is_dir()), 1):
    slug = folder.name.split("-", 1)[1]
    videos = []
    for path in sorted(folder.glob("*/lesson.json")):
        lesson = json.loads(path.read_text("utf-8"))
        name = path.parent.name
        scenes = {s["id"]: s for s in lesson["scenes"]}
        quiz = scenes.get("quiz", {}).get("visual")
        video = {
            "id": name.split("-", 1)[1], "file": f"{folder.name}/{name}", "title": written(lesson["title"]), "seconds": None,
            "intro": written(scenes["intro"]["narration"]),
            "sections": [{"title": written(s["title"]), "text": written(s["narration"])}
                         for s in lesson["scenes"] if s["id"] not in ("intro", "wrap", "quiz")],
            "takeaway": sentence_case(written(scenes["wrap"]["narration"])),
            "quiz": {"question": written(quiz["question"]), "answer": written(quiz["answer"])} if quiz else None,
            "sources": lesson["sources"],
        }
        mp4 = args.videos / folder.name / f"{name}.mp4"
        srt = mp4.with_suffix(".srt")
        if mp4.is_file() and srt.is_file():
            video["seconds"] = seconds(mp4)
            out = public / folder.name
            out.mkdir(parents=True, exist_ok=True)
            cues = re.sub(r"(\d\d:\d\d:\d\d),(\d{3})", r"\1.\2", written(srt.read_text("utf-8"), captions=True))
            (out / f"{name}.vtt").write_text("WEBVTT\n\n" + cues, "utf-8")
            poster = out / f"{name}.jpg"
            if not poster.exists() or poster.stat().st_mtime < mp4.stat().st_mtime:
                # Late in the opening scene, when the whole title card is on screen.
                end = re.findall(r"--> 00:00:(\d\d),", srt.read_text("utf-8"))[1]
                subprocess.run([args.ffmpeg, "-y", "-loglevel", "error", "-ss", end, "-i", str(mp4), "-frames:v", "1",
                                "-vf", "scale=960:-2", "-q:v", "5", str(poster)], check=True)
        videos.append(video)
    first = json.loads(next(iter(sorted(folder.glob("*/lesson.json")))).read_text("utf-8"))
    modules.append({"number": number, "slug": slug, "title": first["module"], "intro": written(tables["INTRO"][folder.name]),
                    "credit": first["source_note"], "videos": videos})

(site / "content/ai-agents-course.json").write_text(json.dumps(modules, ensure_ascii=False, indent=1) + "\n", "utf-8")
ready = sum(v["seconds"] is not None for m in modules for v in m["videos"])
print(f"{len(modules)} modules, {sum(len(m['videos']) for m in modules)} lessons, {ready} with finished video")
