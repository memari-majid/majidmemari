# Public course format

Use descriptive course titles and subject-based URLs across the public site. Keep university course numbers in the relevant institution’s course materials.

The Teaching directory opens one overview for each public course, workshop or field reference. The overview helps visitors decide whether the material suits them, understand its progression and find their next step. Each resource keeps its own delivery format and existing deep links.

| What a visitor needs | Where it goes |
|---|---|
| Who is this for? | A descriptive title, a short introduction, Audience and Format. Add duration, prerequisites, project or access details when verified. |
| What will I learn? | Three to five observable learning outcomes, in language a prospective learner can use. |
| How does it progress? | The Course structure section lists the weeks, phases or guided paths in order, with one sentence on the work of each. |
| Where do I go next? | One primary action near the title leads to the first lesson, reference, workshop companion or semester outline. The last section links to core readings and resources. |

## Add a course

1. Add the overview URL, title and single-sentence description to `lib/teaching-catalog.ts`. The Teaching directory and sitemap use this list.
2. Create a route under `app/teaching` using the shared `CourseOverview` in `app/components/CourseOverview.tsx`. Wrap it in `CoursePageFrame` for site navigation and one main landmark. When a parent layout already supplies navigation, use `showNavBar={false}`. When it supplies both main and navigation, render only `CourseOverview`.
3. Use [Human–Computer Interaction](../app/teaching/hci/page.tsx) as a semester example and AI Solution Studio as an example with a separate course portal. Give a resource with an established entry URL a separate overview permalink when appropriate. Keep existing course and lesson URLs working.
4. Give the overview its own canonical URL, descriptive title and summary. Use the common section IDs `outcomes`, `curriculum` and `resources`. Include a verified audience and an accurate access description. Link to free core materials when available. Keep institutional assessment prompts, answer keys, grades and student records in the teaching workspace.
5. From the Teaching directory, open the new entry, try the primary action and section links, and check the overview at a narrow viewport. Verify the existing course can still be reached through its original URL.

Run the directory-wide format check against a running build or the production origin:

```sh
python3 scripts/check-course-overviews.py https://www.majidmemari.com
```
