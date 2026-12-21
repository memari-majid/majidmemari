# Teaching and research website

Read `README.md` for routes and local configuration. Use Node 24 or a recent Node 22 for the test runners. Run `npm ci` and `npm run dev` from the repository root.

## Where to edit

- Start at `app/page.tsx` for the Next.js home page and `app/teaching/page.tsx` for courses. Project and publication data live in `lib/projects.ts` and `lib/publications.ts`.
- Follow `docs/public-course-format.md`. Register each preview in `lib/teaching-catalog.ts` for the directory and sitemap. Use `app/components/CourseOverview.tsx` and the example in `app/teaching/hci/page.tsx`.
- Publish a short overview and one self-contained demo per course. Omit institutional course numbers, source repository links, full lessons, reading sequences, assessments, downloads and instructor materials.
- For Applied AI, `node scripts/sync-ai-course.mjs <dist>` imports only the Cedar Desk rehearsal into `content/cedar-desk-demo.json`. Preserve the established overview and demo URLs.
- Keep the visitor demo open and participant research and workshop tools gated. Keep credentials and access codes server-side and student records out of public content.

## Local checks

```sh
node --test scripts/test-course-kb.mjs scripts/test-workshop-kb.mjs
npm run build
npm run start
```

With the server running, use a second terminal to run `python3 scripts/check-course-overviews.py http://localhost:3000`. Test the demo signed out on desktop and mobile. Confirm retired lesson and download URLs no longer serve course materials.

## Where files go

- Save every file inside this repo. Never write to ~/Desktop, ~/Downloads, ~/Documents outside GitHub, ~/.codex, /tmp or any other location on this Mac. Use a gitignored folder inside the repo for scratch work.
- Extra git worktrees go in .worktrees/<name> inside the repo, and old snapshots go in .archive/.
- Large files (rendered video, audio, big PDFs) stay local inside the repo and are gitignored. Everything else is committed and pushed.
