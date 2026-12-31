# Public course format

Use descriptive course titles and subject-based URLs across the public site. Keep university course numbers in the relevant institution’s course materials.

The Teaching directory opens a public preview for each course or workshop. Give visitors a sense of the course through a short overview and one self-contained example. Keep authored lessons, full reading sequences, assessments, source links, course packages, and instructor materials in the teaching workspace.

| What a visitor needs | Where it goes |
|---|---|
| Who is this for? | A descriptive title, a short introduction, Audience and Format. Add duration, prerequisites, project or access details when verified. |
| What will I learn? | Three to five observable learning outcomes, in language a prospective learner can use. |
| How does it progress? | Summarize the progression in a few sentences or short phases. Include a representative demo in this section or link to its dedicated public page. |
| Where do I go next? | One primary action near the title opens the demo. The last section can link to a short selection of independent readings or the official workshop page. |

## Add a course

1. Add the overview URL, title and single-sentence description to `lib/teaching-catalog.ts`. The Teaching directory and sitemap use this list.
2. Create a route under `app/teaching` using the shared `CourseOverview` in `app/components/CourseOverview.tsx`. Wrap it in `CoursePageFrame` for site navigation and one main landmark. When a parent layout already supplies navigation, use `showNavBar={false}`. When it supplies both main and navigation, render only `CourseOverview`.
3. Use [Human–Computer Interaction](../app/teaching/hci/page.tsx) as a semester example and Applied AI as an example with a separate public simulation. Keep established overview and demo URLs stable.
4. Give the overview its own canonical URL, descriptive title and summary. Use the common section IDs `outcomes`, `curriculum` and `resources`. Include a verified audience and an accurate access description. Link to free core materials when available. Keep institutional assessment prompts, answer keys, grades and student records in the teaching workspace.
5. From the Teaching directory, open the new entry, try the primary action and section links, and check the overview at a narrow viewport. Check the visitor demo without signing in, and verify that retired lesson and download URLs no longer serve course materials.

Run the directory-wide format check against a running build or the production origin:

```sh
python3 scripts/check-course-overviews.py https://www.majidmemari.com
```

## Exception: Building AI Agents

Majid asked on December 18, 2026 to host the full self-paced Building AI Agents course (renamed from Engineering AI Agents on December 19, 2026) on the site, so `/teaching/ai-agents` publishes every module page with its videos and readings rather than only a preview. The reading text and structure come from `content/ai-agents-course.json`, which the teaching workspace exports (`courses/ai-agents/videos/export_site.py`). YouTube ids and durations go in `content/ai-agents-videos.json` as `{ "<video id>": { "youtube": "<id>", "seconds": 253 } }`. A module page shows a placeholder until its id is added.

Majid asked on December 20, 2026 to publish this course (renamed Evaluating AI Systems on December 21, 2026) the same way at `/teaching/ai-evals`. Its reading text comes from `content/ai-evals-course.json` (exported by `courses/ai-evals/videos/export_site.py` in the teaching workspace), and its YouTube ids and durations go in `content/ai-evals-videos.json` in the same format.

Majid asked on December 24, 2026 to publish Foundations of AI Evaluation the same way at `/teaching/ai-measurement`. `content/ai-measurement-course.json` holds its readings and YouTube ids, and is exported by `courses/ai-measurement/tools/export_site.py` in the teaching workspace. Do not edit it by hand. The Farsi courses stay off the site at his request.

Majid asked on December 31, 2026 to list Using AI to learn, a future course, at `/teaching/using-ai-to-learn`. The page is a one-page guide marked as in development. Its notes and draft live in `courses/using-ai-to-learn` in the teaching workspace. Keep it under its name, with no course code, and do not publish the suggested outline until he approves it.
